# «Что будет, если война закончится завтра?» — part 2, Flat Noir Grain

Vertical film for TikTok, YouTube Shorts and Reels: 1080 × 1920, 30 fps, 39.6 s, Russian karaoke captions, picture keyed word by word to the voiceover. Same machinery, captions and look as part 1 (`../warend-part1`); it picks up where part 1 ends and closes on the plate «ЧАСТЬ 3».

The film is a hypothetical: nothing in it states that the event happened. The full script of all three parts is `../warend-part1/script.all-parts.ru.txt`; part 3 is not built yet.

## Files

| Path | What it is |
| --- | --- |
| `voiceover-warend-part2.mp3` | the supplied narration, untouched |
| `script.ru.txt` | the text of part 2, one phrase per line |
| `timing/chunks.json` | caption chunking: words per chunk, in script order |
| `timing/words.json` | 87 words with start/end in seconds, 34 caption chunks with line breaks |
| `timing/warend-part2.ru.srt`, `.ass` | captions by chunk; the `.ass` colours the active word |
| `timing/edit-decision-list.json` | 18 shots: frames, narration, what the picture does on which word |
| `timing/alignment-report.json` | per-word result of both alignment models |
| `timing/technical-check.json` | measurements taken on the finished MP4 |
| `assets/svg`, `assets/png` | the 22 new drawings (`we2-…`) as SVG and as PNG at 2x on transparent background; `manifest.json` lists them |
| `previews/` | one frame per shot, cut from the finished film |
| `../remotion-template/src/warend2` | the film: `WarEnd2.tsx` (shot list), `scenes/Act1…4.tsx`, timing, sprite list |
| `../remotion-template/src/art/warend/after.tsx` | the new drawings as components |
| `../remotion-template/src/warend/Film.tsx` | the composition both parts share: shots, captions, grain, sound |

The finished MP4 is delivered separately and is not kept in the project.

## Picture

18 shots, straight cuts. Every shot starts on the frame where the caption of its phrase appears, and every prop arrives on the word it stands for.

| # | Shot | Seconds | Narration | Picture |
| --- | --- | --- | --- | --- |
| 1 | return | 0.00–1.59 | Они возвращаются. | three men with kit bags walk towards the city, backs to us; its windows come on |
| 2 | thousands | 1.59–4.20 | Сотни тысяч. Одновременно. | rows of men from the horizon, one after another; the near rows arrive together on «Одновременно» |
| 3 | family | 4.20–6.13 | Кто-то — к жене и детям. | a door opens onto a lit room: the wife on «жене», the child on «детям» |
| 4 | empty-flat | 6.13–8.16 | Кто-то — в пустую квартиру. | a bare bulb comes on: pale squares where pictures hung, nobody |
| 5 | entrance | 8.16–11.72 | А кто-то — в тот же подъезд, из которого уходил под конвоем. | he stands at the entrance; the day he was led out of it shows as a memory, two policemen on «под конвоем» |
| 6 | pay | 11.72–14.34 | На фронте платили в три-четыре раза больше. | two stacks, «ДОМА» and «ФРОНТ»; the front one grows to ×3, then ×4 |
| 7 | no-pay | 14.34–16.00 | Дома такой зарплаты нет. | the soldier and the small stack; the tall one is a thought, crossed out on «нет» |
| 8 | jobs | 16.00–17.29 | Работа уже занята. | every place at the counter is taken; plate «МЕСТ НЕТ» |
| 9 | fist | 17.29–19.98 | А привычка решать всё силой — осталась. | an open hand closes into a fist on «силой» and stays |
| 10 | fight | 19.98–22.57 | Первые драки появляются уже через неделю. | a shove under a yard lamp on «драки»; the leaf «НЕДЕЛЯ 1» on «через» |
| 11 | knife | 22.57–24.14 | Потом — поножовщина. | a fist with a knife comes in; the light runs along the blade |
| 12 | shots | 24.14–26.06 | Потом — выстрелы во дворах. | three flashes between the houses; the windows go dark one after another |
| 13 | police | 26.06–28.98 | Полиция говорит, что «ситуация под контролем». | an officer at a lectern, a tick in his speech bubble, the plate «ПОД КОНТРОЛЕМ» |
| 14 | news | 28.98–31.85 | Но каждый вечер новости становятся жёстче. | the hero in front of the television: three evenings, a fight, a knife, a pistol; the screen turns dark red |
| 15 | bags | 31.85–34.16 | И самое страшное — никто не знает, | three kit bags on the platform, one per word; the accent «?» on «никто» |
| 16 | weapons | 34.16–36.69 | сколько оружия приехало вместе с ними. | one bag up close turns see-through on «оружия»; the bags next to it on «вместе с ними» |
| 17 | souvenir | 36.69–37.70 | «На память». | a shelf at home: a helmet, a pistol, the tag «НА ПАМЯТЬ» |
| 18 | outro | 37.70–39.63 | Продолжение — в третьей части. | the entrance at night, a man waiting by the door; plate «ЧАСТЬ 3» |

Violence is shown the way the style allows: silhouettes, a shove, a blade, flashes in the distance; no wounds and no blood.

Continuity with part 1: soldiers keep the muted `stone`, the former prisoners `mauveDeep`, the hero his orange sweater (he appears once, in front of the news). The kit bag, the yard lamp, the train, the city and the helmet are the part 1 drawings. Style rules followed as before: no outlines, palette colours only (no colour was added to `theme.ts`), hard-edged shadows, one layer of grain over everything, slow camera.

## Timing: how it was made and checked

Same procedure as part 1 (`../part1/tools/README.md`):

1. Whisper large-v3 confirmed that the voiceover speaks `script.ru.txt` word for word (it writes «в 3-4 раза»; the recording says «три-четыре»).
2. Forced alignment of the text with two acoustic models (wav2vec2 XLSR-53 Russian and MMS-300m); 24 words that follow or precede a pause are snapped to the edge of the pause.
3. Chunk check: every caption chunk, cut out of the audio on its own, decodes to its own words (similarity 0.74–1.0, mean 0.97; the three lowest are short chunks misheard by the greedy decoder: «а привычка», «решать всё», «новости становятся жёстче»).
4. Check on the finished MP4, `timing/technical-check.json`: the sound track is offset by 0.0 ms against the supplied voiceover; the highlight of all 87 words was read back from the picture and lands on the intended frame, between 30 ms before and 3 ms after the word begins.

## Rebuilding

```sh
# timing (run in an empty working folder, as in ../part1/tools/README.md)
ffmpeg -i ../voiceover-warend-part2.mp3 -ac 1 -ar 16000 vo16k.wav
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav ru
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav mms
python ../../part1/tools/03_build_timing.py ../script.ru.txt "../../fonts/Rubik/Rubik[wght].ttf" ../timing ../timing/chunks.json warend-part2 voiceover-warend-part2.mp3
python ../../part1/tools/05_gen_timing_ts.py ../timing/words.json ../../remotion-template/src/warend2/timing.data.ts

# picture and master
cd ../../remotion-template
npm ci
npm run warend2:render                      # out/warend2_picture.mp4, picture only
npm run -s warend2:edl > ../warend-part2/timing/edit-decision-list.json
python ../part1/tools/finish.py out/warend2_picture.mp4 ../warend-part2/voiceover-warend-part2.mp3 warend_part2.mp4 6600 slower "Что будет, если война закончится завтра? Часть 2"
python ../part1/tools/verify_master.py warend_part2.mp4 ../warend-part2/voiceover-warend-part2.mp3 ../warend-part2/timing/words.json

# drawings
npm run export:svg && node scripts/export-pngs.mjs we2-
python ../part1/tools/sprite_manifest.py ../warend-part2/assets we2-
```

Preview in the browser: `npm run dev`, composition `WarEnd2` in the folder `WarEnd`.

## Master file

H.264 High 4.2, yuv420p, BT.709, 6.6 Mbit/s two-pass with x264 grain tuning, fast start; 34 MB. Sound: the supplied voiceover at its own level and timing, AAC 160 kbit/s.

## Changes to the shared project

- `src/warend/Film.tsx` is new: the composition body that part 1 had inline. `WarEnd1` now uses it too; its shots, timing and edit decision list are unchanged.
- `scripts/warend-edl.ts` is new and shared by `dump-edl-warend1.tsx` and `dump-edl-warend2.tsx`.
- Part 3 needs a `warend-part3/` folder like this one, `src/warend3` with its scenes and a third `<Composition>` in `src/Root.tsx`.
