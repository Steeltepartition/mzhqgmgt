# «Что будет, если война закончится завтра?» — part 3, Flat Noir Grain

Vertical film for TikTok, YouTube Shorts and Reels: 1080 × 1920, 30 fps, 42.9 s, Russian karaoke captions, picture keyed word by word to the voiceover. Same machinery, captions and look as parts 1 and 2 (`../warend-part1`, `../warend-part2`). This is the last part: it has no «продолжение» plate and ends on the reference frame of the style, the hero at the mirror.

The film is a hypothetical: nothing in it states that the event happened. The full script of all three parts is `../warend-part1/script.all-parts.ru.txt`.

## Files

| Path | What it is |
| --- | --- |
| `voiceover-warend-part3.mp3` | the supplied narration, untouched |
| `script.ru.txt` | the text of part 3, one phrase per line |
| `timing/chunks.json` | caption chunking: words per chunk, in script order |
| `timing/words.json` | 103 words with start/end in seconds, 43 caption chunks with line breaks |
| `timing/warend-part3.ru.srt`, `.ass` | captions by chunk; the `.ass` colours the active word |
| `timing/edit-decision-list.json` | 20 shots: frames, narration, what the picture does on which word |
| `timing/alignment-report.json` | per-word result of both alignment models |
| `timing/technical-check.json` | measurements taken on the finished MP4 |
| `assets/svg`, `assets/png` | the 20 new drawings (`we3-…`) as SVG and as PNG at 2x on transparent background; `manifest.json` lists them |
| `previews/` | one frame per shot, cut from the finished film |
| `../remotion-template/src/warend3` | the film: `WarEnd3.tsx` (shot list), `scenes/Act1…4.tsx`, timing, sprite list |
| `../remotion-template/src/art/warend/aftermath.tsx` | the new drawings as components |

The finished MP4 is delivered separately and is not kept in the project.

## Picture

20 shots, straight cuts. Every shot starts on the frame where the caption of its phrase appears, and every prop arrives on the word it stands for.

| # | Shot | Seconds | Narration | Picture |
| --- | --- | --- | --- | --- |
| 1 | peace | 0.00–1.68 | Война закончилась. | the front of part 1 at dawn, the gun down; a bird lands on the barrel |
| 2 | not-begun | 1.68–3.60 | Но мир ещё не начался. | the hero looks up at a counter named «МИР»: 00:00:00, it does not start |
| 3 | contract | 3.60–6.66 | Бывшие заключённые, которым срок заменили контрактом, | a figure behind bars; the sheet «СРОК» is covered by «КОНТРАКТ», it is stamped, the bars go up |
| 4 | colony | 6.66–8.19 | вчера сидели в колонии. | «ВЧЕРА»: three men behind the fence of a colony, the searchlight sweeps |
| 5 | landing | 8.19–10.52 | Сегодня — стоят в твоём подъезде. | «СЕГОДНЯ»: two of them by the door of flat 47; the peephole lights up |
| 6 | boss | 10.52–13.16 | Завтра — могут решать, кто здесь главный. | «ЗАВТРА»: one on the steps of the entrance, hands on hips; the neighbours step aside |
| 7 | waiting | 13.16–15.13 | Семьи ждут одного человека. | the wife and the child look at a photo of a smiling soldier |
| 8 | another | 15.13–17.08 | А возвращается совсем другой. | the door opens on a dark figure against the light; «≠» between it and the photo |
| 9 | sleepless | 17.08–19.50 | Тот, кто не может спать без звука выстрелов. | a bed from above at 03:17, eyes wide open; bursts flash in a thought bubble |
| 10 | snap | 19.50–22.27 | Тот, кто срывается от любого громкого хлопка. | a door slams in the draught on «громкого»; he flinches, then turns on it |
| 11 | overload | 22.27–23.89 | Полиция уже не успевает. | an officer between piles of reports that keep growing |
| 12 | hospitals | 23.89–25.26 | Больницы — тоже. | a hospital at night, the crowd at its doors |
| 13 | silence | 25.26–26.79 | А государство молчит. | the empty state lectern; the dots in its speech bubble go out |
| 14 | admit | 26.79–29.27 | Потому что признать проблему — значит признать, | a hand with a pen reaches for the unsigned sheet «ПРОБЛЕМА», and draws back |
| 15 | made-it | 29.27–31.11 | что оно само её создало. | the sheet slides aside: under it the «КОНТРАКТ» with the state seal; the stamp on the desk |
| 16 | one-day | 31.11–33.14 | Война закончилась за один день. | the stamped «УКАЗ» of part 1 and one calendar leaf, «ДЕНЬ 1» |
| 17 | after | 33.14–35.03 | А то, что начнётся после неё… | the house of part 1: three dark figures in the yard, its windows go dark |
| 18 | years | 35.03–36.48 | будет длиться годами. | calendar leaves «ГОД» 1, 2, 3… going off into the distance |
| 19 | question | 36.48–39.54 | И главный вопрос теперь не «когда закончится война». | the accent «?»; the first frame of part 1 comes back as a picture and is crossed out |
| 20 | mirror | 39.54–42.93 | А «сможем ли мы пережить то, что придёт вместо неё». | the hero at the mirror, the counter still at 00:00:00; on «придёт» two dark figures stand in the glass behind him |

Callbacks to the earlier parts are deliberate: the tank, the decree and the leaf «ЗАВТРА ?» from the opening of part 1, the panel house and the door of flat 47 from its ending, the crowd of the station, the entrance and the policeman of part 2. The counter of shot 2 returns in the last shot. The last shot is the kit's own reference frame (`MirrorRoom`).

Continuity of colour: the former prisoners keep `mauveDeep` as dark figures with a rim of light, soldiers the muted `stone`, the police the dark uniform with the accent band on the cap, the hero his orange sweater (shots 2, 17 and 20). Style rules followed as before: no outlines, palette colours only (no colour was added to `theme.ts`), hard-edged shadows, one layer of grain over everything, slow camera.

## Timing: how it was made and checked

Same procedure as parts 1 and 2 (`../part1/tools/README.md`):

1. Whisper large-v3 confirmed that the voiceover speaks `script.ru.txt` word for word.
2. Forced alignment of the text with two acoustic models (wav2vec2 XLSR-53 Russian and MMS-300m); 23 words that follow or precede a pause are snapped to the edge of the pause.
3. Chunk check: every caption chunk, cut out of the audio on its own, decodes to its own words (similarity 0.82–1.0, mean 0.98; the two lowest are «будет длиться годами» and «теперь не», misheard by the greedy decoder).
4. Check on the finished MP4, `timing/technical-check.json`: the sound track is offset by 0.0 ms against the supplied voiceover; the highlight of all 103 words was read back from the picture and lands on the intended frame, between 30 ms before and 3 ms after the word begins.

## Rebuilding

```sh
# timing (run in an empty working folder, as in ../part1/tools/README.md)
ffmpeg -i ../voiceover-warend-part3.mp3 -ac 1 -ar 16000 vo16k.wav
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav ru
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav mms
python ../../part1/tools/03_build_timing.py ../script.ru.txt "../../fonts/Rubik/Rubik[wght].ttf" ../timing ../timing/chunks.json warend-part3 voiceover-warend-part3.mp3
python ../../part1/tools/05_gen_timing_ts.py ../timing/words.json ../../remotion-template/src/warend3/timing.data.ts

# picture and master
cd ../../remotion-template
npm ci
npm run warend3:render                      # out/warend3_picture.mp4, picture only
npm run -s warend3:edl > ../warend-part3/timing/edit-decision-list.json
python ../part1/tools/finish.py out/warend3_picture.mp4 ../warend-part3/voiceover-warend-part3.mp3 warend_part3.mp4 6600 slower "Что будет, если война закончится завтра? Часть 3"
python ../part1/tools/verify_master.py warend_part3.mp4 ../warend-part3/voiceover-warend-part3.mp3 ../warend-part3/timing/words.json

# drawings
npm run export:svg && node scripts/export-pngs.mjs we3-
python ../part1/tools/sprite_manifest.py ../warend-part3/assets we3-
```

Preview in the browser: `npm run dev`, composition `WarEnd3` in the folder `WarEnd`.

## Master file

H.264 High 4.2, yuv420p, BT.709, 6.6 Mbit/s two-pass with x264 grain tuning, fast start; 36 MB. Sound: the supplied voiceover at its own level and timing, AAC 160 kbit/s.

## Changes to the shared project

- `src/art/MirrorRoom.tsx`: optional `reflections` prop, drawn in the mirror behind the timer and the reflection. Without it the reference frame is unchanged.
- `src/part1/KaraokeCaption.tsx`: word and chunk starts are compared with the same 1e-6 tolerance as the cuts (`frameAt`). One word of this part («могут») starts exactly on a frame and was highlighted a frame late without it; no word of the other three films is affected.
