"""Step 3. Builds the final word and caption timing.

    python 03_build_timing.py <script.txt> <Rubik[wght].ttf> <out dir> [chunks.json] [name=part1] [audio=voiceover-part1.mp3]

Another film passes its own caption chunking (a JSON list of words per chunk), the
base name of its subtitle files and the name of its voiceover.

Run in the folder that holds align_ru.json, align_mms.json and vo16k.wav.

Sources (all computed from the supplied voiceover, nothing is estimated from text):
  * align_ru.json   CTC forced alignment, wav2vec2-large-xlsr-53-russian
  * align_mms.json  CTC forced alignment, MMS-300m forced aligner
  * vo16k.wav       energy envelope, used to snap words that follow or precede a pause
Outputs: timing/words.json, timing/part1.ru.srt, timing/part1.ru.ass, timing/alignment-report.json
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from PIL import ImageFont

SCRIPT, FONT_PATH, OUT = sys.argv[1], sys.argv[2], Path(sys.argv[3])
OUT.mkdir(parents=True, exist_ok=True)

# words per caption chunk, in script order (2-4 words each, cut on phrase boundaries)
CHUNKS = [
    2, 3,           # Что будет, | если Путин умрёт?
    3,              # Допустим, этой ночью.
    2, 2,           # Утром ты | откроешь телефон.
    3, 3, 3,        # В одном канале | сообщение о смерти, | в другом — опровержение.
    2, 2,           # Официального заявления | пока нет.
    4, 2, 2,        # Но за закрытыми дверями | главный вопрос | уже другой.
    2, 2,           # Кто теперь | отдаёт приказы?
    2, 2, 2, 2,     # По Конституции | обязанности президента | временно исполняет | председатель правительства.
    2, 2, 4,        # Досрочные выборы | должны пройти | не позднее трёх месяцев.
    3,              # Кажется, порядок понятен.
    3, 4, 2,        # Но получить полномочия | ещё не значит получить | бесспорную власть.
    2, 2, 2,        # Нужно, чтобы | решения нового | руководителя выполняли,
    4, 2, 2, 2, 2,  # чтобы его признали те, | кто контролирует | силовые структуры, | государственный аппарат | и регионы.
    2, 3, 2, 2,     # Передача власти | может пройти спокойно, | если ключевые | группы договорятся.
    2, 2, 3, 3,     # Но если | договорённости нет, | одного официального назначения | может оказаться недостаточно.
    3, 3, 2, 4,     # И пока наверху | выясняют, кто руководит, | ты просыпаешься | и собираешься на работу.
    2, 3, 2, 4,     # Что изменится | для тебя раньше: | фамилия президента | или сумма на ценнике?
]

if len(sys.argv) > 4:
    CHUNKS = json.loads(Path(sys.argv[4]).read_text(encoding="utf-8"))
NAME = sys.argv[5] if len(sys.argv) > 5 else "part1"
AUDIO = sys.argv[6] if len(sys.argv) > 6 else "voiceover-part1.mp3"

FONT_SIZE = 84
MAX_LINE = 760
MIN_SCALE = 0.95  # a line may shrink this much before another line is added  # px, caption safe width at 1080 px
SILENCE_DB = -38.0
MIN_SILENCE = 0.07

raw = re.sub(r"\[[^\]]*\]", " ", Path(SCRIPT).read_text(encoding="utf-8"))
tokens = []
for tok in raw.split():
    if re.search(r"[А-Яа-яЁё]", tok):
        tokens.append(tok)
    elif tokens:  # a lone dash belongs to the word before it
        tokens[-1] += " " + tok
assert sum(CHUNKS) == len(tokens), (sum(CHUNKS), len(tokens))
assert all(2 <= n <= 4 for n in CHUNKS)

ru = json.load(open("align_ru.json"))
mms = json.load(open("align_mms.json"))
assert len(ru) == len(mms) == len(tokens)

audio, sr = sf.read("vo16k.wav", dtype="float32")
duration = len(audio) / sr
hop, win = int(0.005 * sr), int(0.010 * sr)
n = 1 + (len(audio) - win) // hop
rms = np.sqrt(np.array([np.mean(audio[i * hop : i * hop + win] ** 2) for i in range(n)]) + 1e-12)
db = 20 * np.log10(rms)
quiet = db < SILENCE_DB
silences = []  # (start, end) in seconds
i = 0
while i < n:
    if quiet[i]:
        j = i
        while j < n and quiet[j]:
            j += 1
        if (j - i) * 0.005 >= MIN_SILENCE:
            silences.append((round(i * 0.005, 3), round(j * 0.005 + 0.005, 3)))
        i = j
    else:
        i += 1
if not silences or silences[-1][1] < duration - 0.02:
    pass

words = []
report = []
for k, tok in enumerate(tokens):
    s0, e0 = min(ru[k]["s"], mms[k]["s"]), max(ru[k]["e"], mms[k]["e"])
    # a pause belongs to the first word after it: the previous word must end before the pause does
    prev_end = min(ru[k - 1]["e"], mms[k - 1]["e"]) if k else -1.0
    onset = next((b for a, b in silences if s0 - 0.16 <= b <= s0 + 0.045 and prev_end <= a + 0.06), None)
    start = onset if onset is not None else s0 - 0.01
    words.append({"i": k, "text": tok, "start": round(max(0.0, start), 3), "ctc_end": e0, "snapped": onset is not None})
    report.append({"i": k, "word": tok, "ru": [ru[k]["s"], ru[k]["e"]], "mms": [mms[k]["s"], mms[k]["e"]], "onset": onset, "start": round(max(0.0, start), 3)})

for k, w in enumerate(words):
    nxt = words[k + 1]["start"] if k + 1 < len(words) else duration
    offset = next((a for a, b in silences if w["ctc_end"] - 0.06 <= a <= w["ctc_end"] + 0.4 and a <= nxt + 0.005), None)
    w["end"] = round(min(nxt, offset) if offset is not None else nxt, 3)
    w["pause_after"] = round(nxt - w["end"], 3)
    del w["ctc_end"]
    report[k]["end"] = w["end"]
    assert w["end"] > w["start"], w

for a, b in zip(words, words[1:]):
    assert a["start"] < b["start"], (a, b)

font = ImageFont.truetype(FONT_PATH, FONT_SIZE)
font.set_variation_by_axes([800])


def width(text):
    return font.getlength(text)


def clean(text, last):
    """Display form: the caption drops sentence-final dots and chunk-final commas/colons."""
    text = text.replace(".", "")
    if last:
        text = text.rstrip(",:")
    return text


chunks, pos = [], 0
for ci, count in enumerate(CHUNKS):
    group = words[pos : pos + count]
    pos += count
    shown = [clean(w["text"], idx == count - 1) for idx, w in enumerate(group)]
    for w, text in zip(group, shown):
        w["chunk"] = ci
        w["display"] = text
    full = " ".join(shown)
    # fewest lines (up to 3) whose widest line fits; ties go to the most even split
    lines = None
    for n_lines in (1, 2, 3):
        options = []
        if n_lines == 1:
            options = [[list(range(count))]]
        elif n_lines == 2:
            options = [[list(range(a)), list(range(a, count))] for a in range(1, count)]
        else:
            options = [[list(range(a)), list(range(a, b)), list(range(b, count))] for a in range(1, count) for b in range(a + 1, count)]
        if not options:
            continue
        best = min(options, key=lambda o: max(width(" ".join(shown[i] for i in line)) for line in o))
        if max(width(" ".join(shown[i] for i in line)) for line in best) * MIN_SCALE <= MAX_LINE:
            lines = best
            break
    assert lines is not None, full
    widest = max(width(" ".join(shown[i] for i in line)) for line in lines)
    chunks.append(
        {
            "i": ci,
            "start": group[0]["start"],
            "end": group[-1]["end"],
            "words": [w["i"] for w in group],
            "lines": [[group[i]["i"] for i in line] for line in lines],
            "text": full,
            "scale": round(min(1.0, MAX_LINE / widest), 3),
        }
    )

json.dump(
    {"audio": AUDIO, "duration": round(duration, 3), "fps": 30, "status": "FORCED_ALIGNED",
     "method": "CTC forced alignment (wav2vec2-xlsr-53-russian, cross-checked with MMS-300m), pause boundaries snapped to the energy envelope",
     "words": words, "chunks": chunks, "silences": silences},
    open(OUT / "words.json", "w"), ensure_ascii=False, indent=1,
)
json.dump(report, open(OUT / "alignment-report.json", "w"), ensure_ascii=False, indent=1)


def stamp(t, sep):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}{sep}{ms % 1000:03d}"


def ass_time(t):
    cs = int(round(t * 100))
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


shown_until = []
for ci, c in enumerate(chunks):
    nxt = chunks[ci + 1]["start"] if ci + 1 < len(chunks) else duration
    shown_until.append(min(nxt, c["end"] + 0.45))

with open(OUT / f"{NAME}.ru.srt", "w", encoding="utf-8") as f:
    for ci, c in enumerate(chunks):
        f.write(f"{ci + 1}\n{stamp(c['start'], ',')} --> {stamp(shown_until[ci], ',')}\n{c['text']}\n\n")

with open(OUT / f"{NAME}.ru.ass", "w", encoding="utf-8") as f:
    f.write(
        "[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n"
        "[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
        "Style: Karaoke,Rubik ExtraBold,84,&H00ABD2E7,&H00ABD2E7,&H00231412,&H00231412,-1,0,0,0,100,100,0,0,1,6,4,5,160,160,0,1\n\n"
        "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
    )
    for ci, c in enumerate(chunks):
        group = [words[i] for i in c["words"]]
        for wi, w in enumerate(group):
            t0 = w["start"]
            t1 = group[wi + 1]["start"] if wi + 1 < len(group) else shown_until[ci]
            parts = []
            for line in c["lines"]:
                parts.append(" ".join(("{\\c&H3C60E2&}" + words[i]["display"] + "{\\c&HABD2E7&}") if i == w["i"] else words[i]["display"] for i in line))
            f.write(f"Dialogue: 0,{ass_time(t0)},{ass_time(t1)},Karaoke,,0,0,0,,{{\\an5\\pos(520,1282)}}" + "\\N".join(parts) + "\n")

snapped = sum(w["snapped"] for w in words)
print("words", len(words), "chunks", len(chunks), "duration", duration, "silences", len(silences), "snapped", snapped)
print("first silence:", silences[:2], "last:", silences[-1])
two = [c for c in chunks if len(c["lines"]) == 2]
print("lines per chunk:", {n: sum(len(c["lines"]) == n for c in chunks) for n in (1, 2, 3)}, "| scaled:", [(c["text"], c["scale"]) for c in chunks if c["scale"] < 1])
for c in chunks:
    print(f"{c['i']:2d} {c['start']:6.2f}-{c['end']:6.2f} " + " / ".join(" ".join(words[i]["display"] for i in line) for line in c["lines"]))
