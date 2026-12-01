# «Что будет, если война закончится завтра?» — part 1, Flat Noir Grain

Vertical film for TikTok, YouTube Shorts and Reels: 1080 × 1920, 30 fps, 34.8 s, Russian karaoke captions, picture keyed word by word to the voiceover. Built on the same machinery as `../part1` (shots, captions, grain, tools); only the scenes, the drawings and the timing are new.

The film is a hypothetical: nothing in it states that the event happened. The full script of all three parts is `script.all-parts.ru.txt`; part 2 is in `../warend-part2`, part 3 in `../warend-part3`.

## Files

| Path | What it is |
| --- | --- |
| `voiceover-warend-part1.mp3` | the supplied narration, untouched |
| `script.ru.txt` | the text of part 1, one phrase per line |
| `script.all-parts.ru.txt` | the supplied script, all three parts |
| `timing/chunks.json` | caption chunking: words per chunk, in script order |
| `timing/words.json` | 81 words with start/end in seconds, 33 caption chunks with line breaks |
| `timing/warend-part1.ru.srt`, `.ass` | captions by chunk; the `.ass` colours the active word |
| `timing/edit-decision-list.json` | 17 shots: frames, narration, what the picture does on which word |
| `timing/alignment-report.json` | per-word result of both alignment models |
| `timing/technical-check.json` | measurements taken on the finished MP4 |
| `assets/svg`, `assets/png` | the 33 new drawings (`we1-…`) as SVG and as PNG at 2x on transparent background; `manifest.json` lists them |
| `previews/` | one frame per shot, cut from the finished film |
| `../remotion-template/src/warend1` | the film: `WarEnd1.tsx` (shot list), `scenes/Act1…4.tsx`, timing, sprite list |
| `../remotion-template/src/art/warend` | the new drawings as components: `front.tsx`, `rail.tsx`, `home.tsx` |

The finished MP4 is delivered next to the archive and is not duplicated inside it.

## Picture

17 shots, straight cuts. Every shot starts on the frame where the caption of its phrase appears, and every prop arrives on the word it stands for.

| # | Shot | Seconds | Narration | Picture |
| --- | --- | --- | --- | --- |
| 1 | hook | 0.00–3.14 | Что будет, если война закончится завтра? | the front at night; the fire dies down and the gun comes down on «закончится», the leaf «ЗАВТРА ?» on «завтра» |
| 2 | not-year | 3.14–4.25 | Не через год. | a calendar «ГОД», an hourglass, the cross on «год» |
| 3 | not-talks | 4.25–6.19 | Не после долгих переговоров. | two delegates at a table trade speech bubbles; the cross on «переговоров» |
| 4 | decree | 6.19–8.48 | А внезапно. Одним указом. | the sheet «УКАЗ» drops in, the stamp hits on «указом» |
| 5 | euphoria | 8.48–10.58 | Первые часы — эйфория. | the timer counts 00:00 → 03:00, windows come on, fireworks |
| 6 | street | 10.58–12.11 | Люди плачут на улицах. | three people under a lamp, the hero among them, tears |
| 7 | call | 12.11–13.28 | Звонят родным. | the phone: incoming call «МАМА» |
| 8 | alive | 13.28–15.26 | «Он живой. Он едет». | the hero listens; one bubble per sentence (soldier + tick, train) |
| 9 | day-three | 15.26–16.61 | Но уже на третий день | calendar leaves «ДЕНЬ» 1, 2, 3 |
| 10 | station | 16.61–18.41 | вокзалы перестают справляться. | the square in front of the station fills up row by row |
| 11 | trains | 18.41–20.29 | Поезда идут один за другим. | three lines, three trains, each on its word |
| 12 | awaited | 20.29–22.38 | В них — не только те, кого ждали. | two lit carriage windows with soldiers waving, a third one dark |
| 13 | bars | 22.38–25.38 | В них — те, кого ещё вчера держали за решёткой. | the dark window up close; the light goes cold on «вчера», bars come down on «держали за решёткой» |
| 14 | platform | 25.38–27.49 | И пока все обнимаются на перронах… | the hero embraces a soldier by the train, another couple behind |
| 15 | question | 27.49–29.77 | никто не задаёт главный вопрос. | a lone dark figure in the carriage door; the accent «?» on «главный вопрос» |
| 16 | home | 29.77–32.72 | Что будет, когда эти люди окажутся дома? | three figures walk up to a panel house, the hero watches from a window, the entrance opens on «дома» |
| 17 | outro | 32.72–34.77 | Продолжение — во второй части. | the door of a flat, the peephole lights up; plate «ЧАСТЬ 2» |

Style rules followed: no outlines, palette colours only (no colour was added to `theme.ts`), cold tones dominate, the orange sweater belongs to the hero alone, soldiers wear the muted `stone`, the returning convicts `mauveDeep` as dark silhouettes with a rim of light, hard-edged shadows, one layer of grain over the whole film including captions, slow camera, no springs or flashes. Captions use the Part 1 component and placement unchanged.

## Timing: how it was made and checked

Same procedure as Part 1 (`../part1/tools/README.md`):

1. Whisper large-v3 confirmed that the voiceover speaks `script.ru.txt` word for word.
2. Forced alignment of the text with two acoustic models (wav2vec2 XLSR-53 Russian and MMS-300m); 21 words that follow or precede a pause are snapped to the edge of the pause.
3. Chunk check: every caption chunk, cut out of the audio on its own, decodes to its own words (similarity 0.80–1.0, mean 0.97; the three lowest are two-word chunks misheard by the greedy decoder: «не после», «на улицах», «в них — те»).
4. Check on the finished MP4, `timing/technical-check.json`: the sound track is offset by 0.0 ms against the supplied voiceover; the highlight of all 81 words was read back from the picture and lands on the intended frame, between 30 ms before and 2 ms after the word begins.

## Rebuilding

```sh
# timing (run in an empty working folder, as in ../part1/tools/README.md)
ffmpeg -i ../voiceover-warend-part1.mp3 -ac 1 -ar 16000 vo16k.wav
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav ru
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav mms
python ../../part1/tools/03_build_timing.py ../script.ru.txt "../../fonts/Rubik/Rubik[wght].ttf" ../timing ../timing/chunks.json warend-part1 voiceover-warend-part1.mp3
python ../../part1/tools/05_gen_timing_ts.py ../timing/words.json ../../remotion-template/src/warend1/timing.data.ts

# picture and master
cd ../../remotion-template
npm ci
npm run warend1:render                      # out/warend1_picture.mp4, picture only
npm run -s warend1:edl > ../warend-part1/timing/edit-decision-list.json
python ../part1/tools/finish.py out/warend1_picture.mp4 ../warend-part1/voiceover-warend-part1.mp3 warend_part1.mp4 6600 slower "Что будет, если война закончится завтра? Часть 1"
python ../part1/tools/verify_master.py warend_part1.mp4 ../warend-part1/voiceover-warend-part1.mp3 ../warend-part1/timing/words.json

# drawings
npm run export:svg && node scripts/export-pngs.mjs we1-
python ../part1/tools/sprite_manifest.py ../warend-part1/assets we1-
```

Preview in the browser: `npm run dev`, composition `WarEnd1` in the folder `WarEnd`.

## Master file

H.264 High 4.2, yuv420p, BT.709, 6.6 Mbit/s two-pass with x264 grain tuning, fast start; 29 MB. Sound: the supplied voiceover at its own level and timing, AAC 160 kbit/s.

## Changes to the shared project

- `src/part1/timing.ts`: the word lookup is now a factory, `makeTiming(data, film)`; Part 1 uses it exactly as before.
- `src/part1/KaraokeCaption.tsx`: optional `words` / `chunks` props for another film's timing.
- `src/part1/Part1.tsx`: `CaptionShade` is exported.
- `scripts/render-part1.mjs`: optional fourth argument, the composition id.
- `part1/tools`: `03_build_timing.py` takes a chunk list, a base name and an audio name; `finish.py` takes a title; `05_gen_timing_ts.py` names its source in the header; new `sprite_manifest.py`.
