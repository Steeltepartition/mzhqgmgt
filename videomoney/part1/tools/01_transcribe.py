"""Step 1. Independent transcription with word timestamps (Whisper).

    python 01_transcribe.py <vo16k.wav> [model=large-v3]

A check of what the recording says. Its timestamps are not used for the captions.
"""
import json
import sys
import time

import soundfile as sf
from faster_whisper import WhisperModel

wav = sys.argv[1]
name = sys.argv[2] if len(sys.argv) > 2 else "large-v3"
audio, sr = sf.read(wav, dtype="float32")
assert sr == 16000

t0 = time.time()
model = WhisperModel(name, device="cpu", compute_type="int8", cpu_threads=2)
print("loaded", round(time.time() - t0, 1), flush=True)
segments, info = model.transcribe(
    audio,
    language="ru",
    beam_size=5,
    word_timestamps=True,
    vad_filter=False,
    condition_on_previous_text=True,
)
out = []
for s in segments:
    out.append(
        {
            "start": s.start,
            "end": s.end,
            "text": s.text,
            "words": [
                {"w": w.word, "s": round(w.start, 3), "e": round(w.end, 3), "p": round(w.probability, 3)}
                for w in s.words
            ],
        }
    )
    print(f"[{s.start:6.2f} {s.end:6.2f}] {s.text}", flush=True)
json.dump(out, open(f"asr_{name.replace('/', '_')}.json", "w"), ensure_ascii=False, indent=1)
print("done", round(time.time() - t0, 1))
