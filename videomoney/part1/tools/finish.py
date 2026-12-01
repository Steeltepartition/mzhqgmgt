"""Final master of Part 1: two-pass H.264 from the rendered picture plus the voiceover.

    python finish.py <picture.mp4> <voiceover.mp3> <out.mp4> [video_kbps=6600] [preset=slower] [title]

Picture: 1080 x 1920, 30 fps, H.264 High 4.2, yuv420p, BT.709, x264 "grain" tuning so
the style's film grain survives (see STYLE_GUIDE section 6).
Sound: the supplied voiceover, untouched in level and timing, AAC 160 kbit/s 48 kHz.
The default bitrate keeps a 58 s film under 50 MB; raise it when size does not matter.
"""
import json
import subprocess
import sys
from pathlib import Path

picture, voice, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
kbps = int(sys.argv[4]) if len(sys.argv) > 4 else 6600
preset = sys.argv[5] if len(sys.argv) > 5 else "slower"
title = sys.argv[6] if len(sys.argv) > 6 else "Что будет, если Путин умрёт? Часть 1"
log = out.with_suffix(".x264pass")

video = [
    "-c:v", "libx264", "-preset", preset, "-tune", "grain",
    "-b:v", f"{kbps}k", "-maxrate", f"{int(kbps * 1.5)}k", "-bufsize", f"{kbps * 3}k",
    "-profile:v", "high", "-level:v", "4.2", "-pix_fmt", "yuv420p", "-g", "120",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-passlogfile", str(log),
]


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


ffmpeg("-i", str(picture), "-an", *video, "-pass", "1", "-f", "null", "/dev/null")
ffmpeg(
    "-i", str(picture), "-i", str(voice),
    "-map", "0:v:0", "-map", "1:a:0",
    *video, "-pass", "2",
    "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2",
    "-movflags", "+faststart",
    "-metadata", f"title={title}",
    "-metadata:s:a:0", "language=rus",
    str(out),
)
for leftover in out.parent.glob(log.name + "*"):
    leftover.unlink()

probe = json.loads(
    subprocess.run(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(out)],
        capture_output=True, text=True, check=True,
    ).stdout
)
v = next(s for s in probe["streams"] if s["codec_type"] == "video")
a = next(s for s in probe["streams"] if s["codec_type"] == "audio")
summary = {
    "file": out.name,
    "bytes": out.stat().st_size,
    "megabytes": round(out.stat().st_size / 1e6, 1),
    "duration": round(float(probe["format"]["duration"]), 3),
    "video": {
        "codec": v["codec_name"], "profile": v.get("profile"), "level": v.get("level"),
        "width": v["width"], "height": v["height"], "fps": v["r_frame_rate"], "frames": int(v["nb_frames"]),
        "pix_fmt": v["pix_fmt"], "color_space": v.get("color_space"), "kbps": round(int(v["bit_rate"]) / 1000),
    },
    "audio": {"codec": a["codec_name"], "sample_rate": a["sample_rate"], "channels": a["channels"],
              "kbps": round(int(a["bit_rate"]) / 1000), "duration": round(float(a["duration"]), 3)},
}
print(json.dumps(summary, ensure_ascii=False, indent=1))
