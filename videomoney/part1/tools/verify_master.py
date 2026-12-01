"""End-to-end checks on the finished MP4 (not on the project): sound offset and karaoke timing.

    python verify_master.py <final.mp4> <voiceover.mp3> <words.json> [report.json]

1. Sound: decodes the film's audio track and cross-correlates it with the supplied
   voiceover. The offset must be within a millisecond: the edit never shifted the voice.
2. Karaoke: reads every frame of the film, finds the accent-coloured (active) word in the
   caption area and records the frame where the highlight jumps to a new word. Those
   frames are compared with the word onsets measured in the voiceover.
"""
import json
import subprocess
import sys

import numpy as np

film, voice, words_path = sys.argv[1], sys.argv[2], sys.argv[3]
report_path = sys.argv[4] if len(sys.argv) > 4 else None
FPS = 30
LEAD = 0.03  # CAPTION.lead in KaraokeCaption.tsx


def pcm(path, rate=8000):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(rate), "-f", "f32le", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32)


# ---- 1. sound offset
RATE = 8000
a, b = pcm(film, RATE), pcm(voice, RATE)
n = min(len(a), len(b))
a, b = a[:n] - a[:n].mean(), b[:n] - b[:n].mean()
size = 1 << int(np.ceil(np.log2(2 * n)))
corr = np.fft.irfft(np.fft.rfft(a, size) * np.conj(np.fft.rfft(b, size)), size)
lag = int(np.argmax(corr))
lag = lag - size if lag > size // 2 else lag
peak = float(corr[lag] / (np.linalg.norm(a) * np.linalg.norm(b)))
sound = {"offset_ms": round(1000 * lag / RATE, 2), "correlation": round(peak, 4)}
print("sound:", sound)

# ---- 2. karaoke highlight transitions, read from the picture
data = json.load(open(words_path, encoding="utf-8"))
words, chunks = data["words"], data["chunks"]
W, H = 270, 480  # quarter-size frames are enough to locate a word
X0, X1, Y0, Y1 = 20, 240, 284, 357  # caption area: x 80-960, y 1136-1428 in full size
proc = subprocess.Popen(
    ["ffmpeg", "-v", "error", "-i", film, "-an", "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"],
    stdout=subprocess.PIPE,
)
signatures = []
while True:
    buf = proc.stdout.read(W * H * 3)
    if len(buf) < W * H * 3:
        break
    rgb = np.frombuffer(buf, dtype=np.uint8).reshape(H, W, 3)[Y0:Y1, X0:X1].astype(np.int16)
    r, g, bl = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mask = (r > 170) & (g > 60) & (g < 135) & (bl < 100) & (r - g > 80)
    count = int(mask.sum())
    if count < 12:
        signatures.append(None)
    else:
        ys, xs = np.nonzero(mask)
        signatures.append((float(xs.mean()), float(ys.mean()), count))
proc.wait()

# a new word = the accent blob jumps (or appears)
jumps = []
for f in range(len(signatures)):
    cur, prev = signatures[f], signatures[f - 1] if f else None
    if cur is None:
        continue
    if prev is None or abs(cur[0] - prev[0]) > 5 or abs(cur[1] - prev[1]) > 5:
        jumps.append(f)

expected = [int(np.ceil((w["start"] - LEAD) * FPS - 1e-6)) for w in words]
rows, missing = [], []
for w, frame in zip(words, expected):
    near = [j for j in jumps if abs(j - frame) <= 3]
    if not near:
        missing.append(w["text"])
        continue
    seen = min(near, key=lambda j: abs(j - frame))
    rows.append({"word": w["text"], "onset": w["start"], "frame_expected": frame, "frame_seen": seen,
                 "picture_minus_sound_ms": round(1000 * (seen / FPS - w["start"]), 1)})
errors = np.array([r["picture_minus_sound_ms"] for r in rows])
karaoke = {
    "frames_read": len(signatures),
    "words": len(words),
    "words_located": len(rows),
    "not_located": missing,
    "frame_exact": int(sum(r["frame_seen"] == r["frame_expected"] for r in rows)),
    "picture_minus_sound_ms": {"mean": round(float(errors.mean()), 1), "min": float(errors.min()), "max": float(errors.max())},
    "note": "negative = the highlight appears before the sound; one frame is 33.3 ms",
}
print("karaoke:", json.dumps(karaoke, ensure_ascii=False))
if report_path:
    json.dump({"sound": sound, "karaoke": karaoke, "per_word": rows}, open(report_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
