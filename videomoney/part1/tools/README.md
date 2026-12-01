# Part 1 tools

Scripts that turn a voiceover and its text into word timing, and a rendered picture into the checked master. They are plain Python; nothing here is needed to open or render the Remotion project.

```sh
pip install -r requirements.txt     # CPU is enough; the models download on first run (about 5 GB)
```

## Timing from a recording

Run from an empty working folder. Steps 2 and 3 read and write their files there.

```sh
ffmpeg -i ../../voiceover-part1.mp3 -ac 1 -ar 16000 vo16k.wav

python ../01_transcribe.py vo16k.wav                      # what is actually said (Whisper large-v3)
python ../02_align.py ../../script.ru.txt vo16k.wav ru    # align_ru.json
python ../02_align.py ../../script.ru.txt vo16k.wav mms   # align_mms.json, the second opinion
python ../03_build_timing.py ../../script.ru.txt "../../../fonts/Rubik/Rubik[wght].ttf" ../../timing
python ../04_verify_chunks.py vo16k.wav ../../timing/words.json
python ../05_gen_timing_ts.py ../../timing/words.json ../../../remotion-template/src/part1/timing.data.ts
```

- `01_transcribe.py` is a check, not a source of timing: compare its text with the script before aligning.
- `03_build_timing.py` holds the caption chunking (`CHUNKS`, words per chunk in script order) and the caption width. Change them there; it stops if a chunk is not 2–4 words or the counts do not add up to the script.
- A new script needs a new `CHUNKS` list and new scenes; the scenes look words up by text (`at("Конституции")`), so a missing word fails loudly instead of drifting.

## Master and checks

```sh
python finish.py <picture.mp4> <voiceover.mp3> <out.mp4> [video_kbps]   # two-pass H.264 + AAC
python verify_master.py <out.mp4> <voiceover.mp3> <words.json> [report.json]
python measure_captions.py <remotion-template dir> <words.json> <out.json>
python grain_check.py <picture.mp4> <out.mp4>
python make_previews.py <out.mp4> <edit-decision-list.json> <dir>
python cover_jpg.py <cover.png> <cover.jpg>
```

- `verify_master.py` works on the finished file only: sound offset against the supplied voiceover, and the frame on which each word's highlight appears, read from the picture.
- `measure_captions.py` renders captions alone on black for every word and reports their outer bounds in the frame.
- `grain_check.py` compares the grain of the master with the rendered picture.
