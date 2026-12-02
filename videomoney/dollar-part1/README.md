# «Что будет, если завтра один доллар станет стоить ровно один рубль?» — part 1, Flat Noir Grain

Vertical film for TikTok, YouTube Shorts and Reels: 1080 × 1920, 30 fps, 61 s, Russian karaoke captions, picture keyed word by word to the voiceover. A new film on the same machinery, captions and look as the «War ends» series (`../warend-part1` … `../warend-part3`); it closes on the plate «ЧАСТЬ 2».

The film is a hypothetical: nothing in it states that the event happened. The script of all three parts is `script.all-parts.ru.txt`; parts 2 and 3 are not built yet.

## Files

| Path | What it is |
| --- | --- |
| `voiceover-dollar-part1.mp3` | the supplied narration, untouched |
| `script.ru.txt` | the text of part 1, one phrase per line |
| `script.all-parts.ru.txt` | the supplied script, all three parts |
| `timing/chunks.json` | caption chunking: words per chunk, in script order |
| `timing/words.json` | 136 words with start/end in seconds, 55 caption chunks with line breaks |
| `timing/dollar-part1.ru.srt`, `.ass` | captions by chunk; the `.ass` colours the active word |
| `timing/edit-decision-list.json` | 26 shots: frames, narration, what the picture does on which word |
| `timing/alignment-report.json` | per-word result of both alignment models |
| `timing/technical-check.json` | measurements taken on the finished MP4 |
| `assets/svg`, `assets/png` | the 39 new drawings (`d1-…`) as SVG and as PNG at 2x on transparent background; `manifest.json` lists them |
| `previews/` | one frame per shot, cut from the finished film |
| `../remotion-template/src/dollar1` | the film: `Dollar1.tsx` (shot list), `scenes/Act1…4.tsx`, timing, sprite list |
| `../remotion-template/src/art/dollar` | the new drawings as components: `money.tsx`, `market.tsx`, `shop.tsx` |

The finished MP4 is delivered separately and is not kept in the project.

## More detail than the earlier films

This film was asked to be more detailed. What that means here:

- 26 shots in 61 s; longer phrases are split into two shots (the hook, the bank app, the salary, the goods, the exchanges, the shop).
- Props carry readable content instead of placeholder bars: a rate board with seven-segment digits that waver and roll over, a bank app with header, card, rate line and operations, a trading screen with candles, a cash machine with keypad and screen, a shop front with goods in the window, price tags with numbers.
- Several things happen inside a shot, each on its own word (see `timing/edit-decision-list.json`): for example the scales get a dollar, level out, lose the stack of roubles, wobble and balance again.
- Small secondary motion: digits that flicker, banknotes falling, coins popping, a crowd that jostles, lights that blink.

The style rules still hold: no outlines, palette colours only (no colour was added to `theme.ts`), hard-edged shadows, one layer of grain, slow camera. The dollar is drawn in the warm metals of the palette (`rim`, `creamWarm`), the rouble in the cold ones (`porcelainLight`, `glassGlow`). Charts are filled bands and candles, not stroked lines.

## Numbers shown on screen

The script gives two numbers: a salary of 80 000 and the rate of 1. Everything else on screen is illustrative and easy to change:

| What | Where | Value |
| --- | --- | --- |
| rate before the night | `OLD_RATE` in `src/dollar1/timing.ts` | wavers around 92.40 ₽ (chosen to fit «почти в сто раз» of part 2) |
| euro and yuan rows | `timing.ts`, `scenes/Act1.tsx` | 99.70 → 1.08; 12.70 |
| prices of the phone, the car, the flight | `GOODS` in `scenes/Act2.tsx` | $ 1 000, $ 40 000, $ 500 → the same in ₽, sticker «−99%» |
| the holiday | `scenes/Act4.tsx` | 1 500 ₽ |
| clocks | scenes | 23:59 → 00:00, hours 00–03, 00:41 |

## Picture

26 shots, straight cuts. Every shot starts on the frame where the caption of its phrase appears, and every prop arrives on the word it stands for.

| # | Shot | Seconds | Narration | Picture |
| --- | --- | --- | --- | --- |
| 1 | hook-board | 0.00–1.94 | Что будет, если завтра | the rate board of an exchange office, digits wavering; the leaf «ЗАВТРА ?» |
| 2 | hook-scales | 1.94–5.38 | один доллар станет стоить ровно один рубль? | scales: one dollar against a stack of roubles («92 ₽»); the stack shrinks to one coin and they still balance; the board rolls over to 1.00 |
| 3 | not-years | 5.38–6.84 | Не через двадцать лет. | a pile of calendars «20 ЛЕТ», an hourglass, the cross |
| 4 | not-reforms | 6.84–8.85 | Не после десятилетий реформ. | three papers «РЕФОРМА» over a desk with growing piles, the cross |
| 5 | overnight | 8.85–11.16 | А внезапно. За одну ночь. | a kiosk at night; at 00:00 its board rolls over: USD 1.00, EUR 1.08 |
| 6 | first-hours | 11.16–13.98 | Первые часы — шок и эйфория. | three people with phones: surprise on «шок», arms up and falling dollars on «эйфория» |
| 7 | app-open | 13.98–15.99 | Люди открывают банковские приложения | the home screen, the bank's icon, the app opens, a notice «USD = 1.00 ₽» |
| 8 | eyes | 15.99–17.80 | и не верят своим глазам. | the hero's face in the light of the phone; he blinks twice |
| 9 | salary | 17.80–19.67 | Зарплата в восемьдесят тысяч рублей | the card «ЗАРПЛАТА»: 80 000 ₽ |
| 10 | turns | 19.67–23.49 | на экране вдруг превращается в восемьдесят тысяч долларов. | closer: the sign turns from ₽ into $, «1 $ = 1 ₽», the card warms up, coins pop |
| 11 | goods | 23.49–26.93 | Смартфоны, зарубежные машины, билеты на самолёт — | a phone, a car, a plane with a ticket, one per word, with prices in dollars |
| 12 | almost-free | 26.93–29.13 | всё кажется почти бесплатным. | the prices turn into roubles; «−99%» on each |
| 13 | exchanges | 29.13–30.53 | На биржах и в обменниках | a trading screen: candles fall off a cliff; the board 1.00 under it |
| 14 | panic | 30.53–32.71 | в тот же час начинается паника. | a crowd closes in on the kiosk; alarm signs |
| 15 | halt | 32.71–34.13 | Торги останавливают. | the pause sign on the screen, grey candles, «ТОРГИ ОСТАНОВЛЕНЫ» |
| 16 | limits | 34.13–37.15 | Банки вводят жёсткие лимиты на снятие наличных, | the hero at a cash machine: «ЛИМИТ», one note, the gauge runs empty |
| 17 | shops-close | 37.15–39.79 | а магазины экстренно закрываются на переоценку, | a shop front: the light blinks, the shutters come down, «ПЕРЕОЦЕНКА» |
| 18 | nobody-knows | 39.79–41.36 | потому что никто не понимает, | the seller shrugs, the till shows dashes, a question mark |
| 19 | what-price | 41.36–43.74 | по какой цене теперь продавать товар. | three boxes on a shelf; their tags spin and stop on «? ₽» |
| 20 | buy-currency | 43.74–46.28 | И пока одни пытаются срочно скупить валюту, | hands with roubles at the kiosk window; the stack of dollars melts away |
| 21 | vacation | 46.28–49.79 | а другие считают, сколько теперь стоит отпуск за границей… | the hero with a calculator; an island with a palm in his thoughts, «1 500 ₽» |
| 22 | economists | 49.79–52.14 | экономисты хватаются за голову. | an economist in front of a falling curve; hands to his head |
| 23 | third-day | 52.14–54.56 | Ведь уже на третьи сутки выясняется: | leaves «СУТКИ» 1, 2, 3 and what each day was: joy, alarm, the fall |
| 24 | dominoes | 54.56–56.88 | такой курс способен обрушить экономику | the board «USD 1.00» knocks over dominoes: bank, factory, shop, jobs, home |
| 25 | faster | 56.88–58.90 | быстрее любого кризиса. | a chart: three earlier crises slide down slowly, this one drops straight; «КУРС 1:1» |
| 26 | outro | 58.90–61.00 | Продолжение — во второй части. | the kiosk at night, the hero in front of it; plate «ЧАСТЬ 2» |

The hero in the orange sweater appears in shots 6, 8, 16, 21 and 26. Everyone else wears muted colours; the economist has the suit of the officials of the earlier films.

## Timing: how it was made and checked

Same procedure as the earlier films (`../part1/tools/README.md`):

1. Whisper large-v3 confirmed that the voiceover follows `script.ru.txt`. It wrote two words differently («до одну ночь», «Дарплата»); the Russian acoustic model hears «за одну ночь» and «зарплата» there with full confidence, so these are slips of the transcription, not of the recording.
2. Forced alignment of the text with two acoustic models (wav2vec2 XLSR-53 Russian and MMS-300m); they agree on every word within 80 ms. 31 words that follow or precede a pause are snapped to the edge of the pause.
3. Chunk check: every caption chunk, cut out of the audio on its own, decodes to its own words (similarity 0.78–1.0, mean 0.97; the four lowest are short chunks misheard by the greedy decoder, e.g. «зарплата в», «по какой цене»).
4. Check on the finished MP4, `timing/technical-check.json`: the sound track is offset by 0.0 ms against the supplied voiceover; the highlight of all 136 words was read back from the picture and lands on the intended frame, between 30 ms before and 3 ms after the word begins.

## Rebuilding

```sh
# timing (run in an empty working folder, as in ../part1/tools/README.md)
ffmpeg -i ../voiceover-dollar-part1.mp3 -ac 1 -ar 16000 vo16k.wav
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav ru
python ../../part1/tools/02_align.py ../script.ru.txt vo16k.wav mms
python ../../part1/tools/03_build_timing.py ../script.ru.txt "../../fonts/Rubik/Rubik[wght].ttf" ../timing ../timing/chunks.json dollar-part1 voiceover-dollar-part1.mp3
python ../../part1/tools/05_gen_timing_ts.py ../timing/words.json ../../remotion-template/src/dollar1/timing.data.ts

# picture and master
cd ../../remotion-template
npm ci
npm run dollar1:render                      # out/dollar1_picture.mp4, picture only
npm run -s dollar1:edl > ../dollar-part1/timing/edit-decision-list.json
python ../part1/tools/finish.py out/dollar1_picture.mp4 ../dollar-part1/voiceover-dollar-part1.mp3 dollar_part1.mp4 6200 slower "Что будет, если доллар станет стоить один рубль? Часть 1"
python ../part1/tools/verify_master.py dollar_part1.mp4 ../dollar-part1/voiceover-dollar-part1.mp3 ../dollar-part1/timing/words.json

# drawings
npm run export:svg && node scripts/export-pngs.mjs d1-
python ../part1/tools/sprite_manifest.py ../dollar-part1/assets d1-
```

Preview in the browser: `npm run dev`, composition `Dollar1` in the folder `Dollar`.

## Master file

H.264 High 4.2, yuv420p, BT.709, 6.2 Mbit/s two-pass with x264 grain tuning, fast start; 49 MB. The bitrate is a little lower than for the shorter films so that a 61 s file stays under 50 MB; the grain check gives 81 % of the rendered grain on the floor and 99 % on the wall. Sound: the supplied voiceover at its own level and timing, AAC 160 kbit/s.

## Changes to the shared project

None to existing code. The film reuses `src/warend/Film.tsx` (the composition shared by the «War ends» parts), `scripts/warend-edl.ts`, and drawings of the earlier films (calendar leaves, scales, desk, phone, crowd, city, lamp, paper piles, cash bundles). Parts 2 and 3 need `dollar-part2/`, `src/dollar2` and one more `<Composition>` each in `src/Root.tsx`.
