"""Step 2. Forced alignment of the script against the voiceover.

    python 02_align.py <script.txt> <vo16k.wav> ru|mms

Two independent CTC acoustic models are aligned to the known text:
  A) jonatasgrosman/wav2vec2-large-xlsr-53-russian (Cyrillic vocabulary)
  B) torchaudio MMS_FA (romanised vocabulary)
Results are written to align_<name>.json as [{w, s, e, score}].
"""
import json
import re
import sys

import soundfile as sf
import torch
import torchaudio.functional as F

SCRIPT, WAV = sys.argv[1], sys.argv[2]
which = sys.argv[3] if len(sys.argv) > 3 else "ru"

raw = open(SCRIPT, encoding="utf-8").read()
raw = re.sub(r"\[[^\]]*\]", " ", raw)  # voice-direction tags like [calm, serious]
tokens = [t for t in raw.split() if re.search(r"[А-Яа-яЁё]", t)]
norm = [re.sub(r"[^а-яё]", "", t.lower()) for t in tokens]
print(len(tokens), "words")

audio, sr = sf.read(WAV, dtype="float32")
assert sr == 16000
wave = torch.from_numpy(audio).unsqueeze(0)

TRANSLIT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "e", "ж": "zh", "з": "z",
    "и": "i", "й": "i", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r",
    "с": "s", "т": "t", "у": "u", "ф": "f", "х": "kh", "ц": "ts", "ч": "ch", "ш": "sh",
    "щ": "shch", "ъ": "", "ы": "y", "ь": "", "э": "e", "ю": "iu", "я": "ia",
}


def align(emission, word_ids, blank, hop_seconds):
    flat = [i for w in word_ids for i in w]
    targets = torch.tensor([flat], dtype=torch.int32)
    aligned, scores = F.forced_align(emission, targets, blank=blank)
    spans = F.merge_tokens(aligned[0], scores[0].exp(), blank=blank)
    out, k = [], 0
    for w, ids in zip(tokens, word_ids):
        chunk = spans[k : k + len(ids)]
        k += len(ids)
        out.append(
            {
                "w": w,
                "s": round(chunk[0].start * hop_seconds, 3),
                "e": round(chunk[-1].end * hop_seconds, 3),
                "score": round(sum(c.score * (c.end - c.start) for c in chunk) / max(1, sum(c.end - c.start for c in chunk)), 3),
            }
        )
    return out


with torch.inference_mode():
    if which == "ru":
        from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor

        name = "jonatasgrosman/wav2vec2-large-xlsr-53-russian"
        proc = Wav2Vec2Processor.from_pretrained(name)
        model = Wav2Vec2ForCTC.from_pretrained(name).eval()
        vocab = proc.tokenizer.get_vocab()
        inputs = proc(audio, sampling_rate=16000, return_tensors="pt")
        logits = model(inputs.input_values).logits
        emission = torch.log_softmax(logits, dim=-1)
        blank = proc.tokenizer.pad_token_id
        missing = sorted({c for w in norm for c in w if c not in vocab})
        print("missing chars:", missing)
        word_ids = [[vocab[c] for c in w if c in vocab] for w in norm]
        hop = audio.shape[0] / 16000 / emission.shape[1]
        print("greedy:", proc.batch_decode(torch.argmax(logits, dim=-1))[0])
    else:
        # MMS forced-alignment model, Hugging Face safetensors port (romanised vocabulary)
        from transformers import AutoModelForCTC, AutoTokenizer

        name = "MahmoudAshraf/mms-300m-1130-forced-aligner"
        tok = AutoTokenizer.from_pretrained(name)
        model = AutoModelForCTC.from_pretrained(name).eval()
        d = tok.get_vocab()
        print("vocab:", d)
        norm_wave = (wave - wave.mean()) / wave.std()
        logits = model(norm_wave).logits
        emission = torch.log_softmax(logits, dim=-1)
        blank = d.get("<blank>", 0)
        roman = ["".join(TRANSLIT[c] for c in w) for w in norm]
        word_ids = [[d[c] for c in w] for w in roman]
        hop = audio.shape[0] / 16000 / emission.shape[1]

    result = align(emission, word_ids, blank, hop)

json.dump(result, open(f"align_{which}.json", "w"), ensure_ascii=False, indent=1)
print("hop", hop, "frames", emission.shape[1])
for r in result[:12]:
    print(r)
