"""Step 4. Listening proxy for the caption boundaries.

Every caption chunk, cut out of the voiceover at its own start and end, must decode
(an independent greedy CTC pass on the slice alone) to the words of that chunk. A
boundary that is early or late shows up as a missing or a foreign word in the slice.

    python 04_verify_chunks.py <vo16k.wav> <timing/words.json>
"""
import difflib
import json
import re
import sys

import soundfile as sf
import torch
from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor

wav_path, words_path = sys.argv[1], sys.argv[2]
data = json.load(open(words_path, encoding="utf-8"))
words, chunks = data["words"], data["chunks"]
audio, sr = sf.read(wav_path, dtype="float32")
name = "jonatasgrosman/wav2vec2-large-xlsr-53-russian"
proc = Wav2Vec2Processor.from_pretrained(name)
model = Wav2Vec2ForCTC.from_pretrained(name).eval()


def norm(text):
    return re.sub(r"[^а-я ]", "", text.lower().replace("ё", "е")).strip()


def decode(a, b):
    piece = audio[max(0, int(a * sr)) : int(b * sr)]
    with torch.inference_mode():
        logits = model(proc(piece, sampling_rate=16000, return_tensors="pt").input_values).logits
    return norm(proc.batch_decode(torch.argmax(logits, dim=-1))[0])


bad, ratios = [], []
for c in chunks:
    expected = norm(" ".join(words[i]["text"] for i in c["words"]))
    got = decode(c["start"] - 0.02, c["end"] + 0.02)
    ratio = difflib.SequenceMatcher(None, expected.replace(" ", ""), got.replace(" ", "")).ratio()
    ratios.append(ratio)
    if ratio < 0.86:
        bad.append((c["i"], round(ratio, 2), expected, got))
print("chunks", len(chunks), "min similarity", round(min(ratios), 3), "mean", round(sum(ratios) / len(ratios), 3))
for row in bad:
    print("LOW", row)
