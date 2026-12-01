# Part 1 — final cut, Flat Noir Grain

Vertical film for TikTok, YouTube Shorts and Reels: 1080 × 1920, 30 fps, 58.2 s, Russian karaoke captions, picture keyed word by word to the voiceover.

Narration (the text that is actually in the supplied audio, `script.ru.txt`): «Что будет, если Путин умрёт? Допустим, этой ночью…». The film is a hypothetical: nothing in it states that the event happened.

## What changed against the earlier review cut

The `part1` folder that came in the archive was built for a different script («После смерти Путина цены не обязаны взлететь…») with word timings estimated from text, so neither its captions nor its pictures matched this voiceover. All of it is kept, untouched, in `legacy-old-script/`. Everything else in this folder is new and made from the supplied audio.

The 23 earlier props in `assets/` are still there under their old names. The new drawings are the 53 files that start with `p1-`.

## Files

| Path | What it is |
| --- | --- |
| `output/part1_cover.png`, `.jpg` | vertical cover, 1080 × 1920 |
| `voiceover-part1.mp3` | the supplied narration, untouched |
| `script.ru.txt` | the supplied text |
| `timing/words.json` | 125 words with start/end in seconds, 50 caption chunks with line breaks |
| `timing/part1.ru.srt` | captions by chunk |
| `timing/part1.ru.ass` | the same with the active word coloured, for other editors |
| `timing/edit-decision-list.json` | 20 shots: frames, narration, what the picture does on which word |
| `timing/alignment-report.json` | per-word result of both alignment models |
| `timing/technical-check.json` | measurements taken on the finished MP4 |
| `assets/svg`, `assets/png` | props as SVG and as PNG at 2x on transparent background; `manifest.json` lists them |
| `previews/` | one frame per shot, cut from the finished film |
| `tools/` | alignment, timing, encode and check scripts |
| `../remotion-template/src/part1` | the film itself: scenes, captions, cover |

The finished MP4 is delivered next to the archive and is not duplicated inside it.

## Captions

- 2–4 words at a time, 50 chunks, cut on phrase boundaries; one to three lines.
- Rubik ExtraBold 84 px, cream `#e7d2ab`, 6.5 px ink outline and the style's hard offset shadow.
- The word being spoken turns accent orange `#e2603c` and grows by up to 6 %. Only that word is coloured.
- Sentence-final dots and chunk-final commas are dropped; question marks stay.

Placement, measured on all 125 words with outline, shadow and growth included: x 124–920, y 1172–1404. That leaves 160 px on the right for the button rail, 516 px at the bottom for author, description and sound, and the whole top of the frame. The block is centred on x 520, the middle of the area the rail leaves free. Props and figures that carry meaning stay between y 240 and y 1130; only backdrops (floor, blanket, the lower half of the phone) run under the captions.

Interfaces differ between apps and phone models; check once on the account you publish from.

## Timing: how it was made and checked

1. Transcription of the audio with Whisper large-v3 confirmed that the voiceover speaks `script.ru.txt` word for word.
2. Forced alignment of that text to the audio with two independent acoustic models (wav2vec2 XLSR-53 Russian and MMS-300m). They agree on every word: starts within 40 ms, ends within 60 ms.
3. Words that follow or precede a pause are snapped to the edge of the pause in the energy envelope (27 words).
4. Check on the boundaries: every chunk, cut out of the audio at its own start and end and decoded on its own, gives the words of that chunk (similarity 0.92–1.0, mean 0.99).
5. Check on the finished MP4, `timing/technical-check.json`: the sound track is offset by 0.0 ms against the supplied voiceover; the highlight of all 125 words was read back from the picture and lands on the intended frame, between 30 ms before and 3 ms after the word begins.

Whisper's own word timestamps were not used: on this recording they run 0.19 s early on average, because they attach pauses to the next word.

## Picture

20 shots, all cuts except one dissolve (night into morning). Every shot starts on the frame where the caption of its phrase appears, and every prop arrives on the word it stands for; the full list is in `timing/edit-decision-list.json`.

| # | Shot | Seconds | Narration |
| --- | --- | --- | --- |
| 1 | hook | 0.00–2.63 | Что будет, если Путин умрёт? |
| 2 | night | 2.63–4.37 | Допустим, этой ночью. |
| 3 | morning | 4.37–6.35 | Утром ты откроешь телефон. |
| 4 | channels | 6.35–10.35 | В одном канале сообщение о смерти, в другом — опровержение. |
| 5 | no-statement | 10.35–12.31 | Официального заявления пока нет. |
| 6 | doors | 12.31–15.38 | Но за закрытыми дверями главный вопрос уже другой. |
| 7 | orders | 15.38–17.43 | Кто теперь отдаёт приказы? |
| 8 | constitution | 17.43–22.04 | По Конституции обязанности президента временно исполняет председатель правительства. |
| 9 | elections | 22.04–25.30 | Досрочные выборы должны пройти не позднее трёх месяцев. |
| 10 | order-clear | 25.30–26.96 | Кажется, порядок понятен. |
| 11 | powers | 26.96–30.84 | Но получить полномочия ещё не значит получить бесспорную власть. |
| 12 | decisions | 30.84–33.98 | Нужно, чтобы решения нового руководителя выполняли, |
| 13 | pillars | 33.98–39.17 | чтобы его признали те, кто контролирует силовые структуры, государственный аппарат и регионы. |
| 14 | handover | 39.17–41.29 | Передача власти может пройти спокойно, |
| 15 | groups | 41.29–44.88 | если ключевые группы договорятся. Но если договорённости нет, |
| 16 | scale | 44.88–48.55 | одного официального назначения может оказаться недостаточно. |
| 17 | upstairs | 48.55–51.10 | И пока наверху выясняют, кто руководит, |
| 18 | wake | 51.10–52.10 | ты просыпаешься |
| 19 | work | 52.10–53.62 | и собираешься на работу. |
| 20 | final | 53.62–58.20 | Что изменится для тебя раньше: фамилия президента или сумма на ценнике? |

Style rules followed: no outlines, palette colours only, cold tones dominate, the orange sweater belongs to the hero alone, other figures wear muted colours, hard-edged shadows, one layer of grain over the whole film including captions, slow camera, no springs or flashes. One colour was added to `theme.ts`: `captionActive`, the accent lifted for small screens.

## Master file

H.264 High 4.2, yuv420p, BT.709, 6.6 Mbit/s two-pass with x264 grain tuning, fast start; 49 MB. It keeps about 85 % of the style's grain (σ 2.9–3.0 against 3.5 in the rendered picture, `tools/grain_check.py`). Sound: the supplied voiceover at its own level (−14.3 LUFS integrated, already at the platforms' target), AAC 160 kbit/s, 48 kHz.

The bitrate was chosen to stay under 50 MB. Where size does not matter, `python finish.py … 9200` gives a 68 MB file that keeps about 91 % of the grain.

There is no music and there are no sound effects: none were supplied or asked for.

## Rebuild

Picture and cover, from `remotion-template/` (Node.js 20.19+, `npm ci` once):

```sh
node scripts/render-part1.mjs out/part1_picture.mp4      # picture only, about 6 minutes on 2 cores
npx remotion still Part1Cover out/part1_cover.png
npm run dev                                               # Studio: compositions Part1 and Part1Cover
```

Master and checks, from `part1/tools/` (Python 3.10+, FFmpeg; `pip install -r requirements.txt`):

```sh
python finish.py ../../remotion-template/out/part1_picture.mp4 ../voiceover-part1.mp3 part1_1080x1920.mp4
python verify_master.py part1_1080x1920.mp4 ../voiceover-part1.mp3 ../timing/words.json
```

Timing from a new recording: `tools/README.md`.

Sprites: `npx tsx scripts/export-sprites.tsx`, then `node scripts/export-pngs.mjs p1-` writes `out/svg` and `out/sprites`. The SVG files name the Rubik font instead of embedding it; install `fonts/Rubik` to see the lettering as drawn, or use the PNG.
