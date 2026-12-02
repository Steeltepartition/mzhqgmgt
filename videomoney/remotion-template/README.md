# Remotion-шаблон стиля Flat Noir Grain

Рабочий проект [Remotion](https://www.remotion.dev) 4.0.542: палитра, зерно, камера, риг персонажа, предметы, титры и сцена, воссоздающая референс. Создан командой `npx create-video@latest --blank`, поэтому совместим с официальным скиллом `remotion-best-practices`.

## Запуск

Нужен Node.js 20.19+, 22.13+ или 24+.

```bash
npm install
npm run dev            # Remotion Studio: предпросмотр и правка в браузере
npm run render         # out/demo.mp4, демо-ролик 10 с
npm run still          # out/mirror-scene.png, один кадр
npm run lint           # eslint + tsc
```

При первом рендере Remotion сам скачает свой Chrome Headless Shell.

Любую композицию можно отрендерить напрямую:

```bash
npx remotion render MirrorScene out/mirror.mp4 --crf=16
npx remotion still StyleBoard out/style-board.png
```

Зерно дорого для кодека: при CRF выше 20 оно заметно сглаживается. Для финального файла ставьте `--crf=16` или `--crf=18`.

## Композиции

| ID | Что это | Размер |
| --- | --- | --- |
| `DemoVideo` | пример сборки ролика: титульная карточка → сцена с зеркалом, титры, растворение | 1080 × 1920, 10,1 с |
| `MirrorScene` | референс, собранный из компонентов и оживлённый | 1080 × 1920, 8 с |
| `TitleScene` | титульная карточка | 1080 × 1920, 3 с |
| `ImageScene` | готовая картинка + наезд камеры + живое зерно | 1080 × 1920, 5 с |
| `Part1` | ролик «Часть 1» с караоке-титрами | 1080 × 1920, 58,2 с |
| `Part1Cover` | обложка «Части 1» (кадр) | 1080 × 1920 |
| `WarEnd1` | ролик «Что будет, если война закончится завтра?», часть 1, с караоке-титрами (`src/warend1`, рисунки в `src/art/warend`) | 1080 × 1920, 34,8 с |
| `WarEnd2` | то же, часть 2 (`src/warend2`; общая сборка обеих частей в `src/warend/Film.tsx`) | 1080 × 1920, 39,6 с |
| `WarEnd3` | то же, часть 3, последняя (`src/warend3`) | 1080 × 1920, 42,9 с |
| `Dollar1` | ролик «Что будет, если завтра один доллар станет стоить ровно один рубль?», часть 1 (`src/dollar1`, рисунки в `src/art/dollar`) | 1080 × 1920, 61 с |
| `StyleBoard` | шпаргалка по стилю (кадр) | 2400 × 1500 |
| `Sprite` | один рисунок на прозрачном фоне (кадр) | по рисунку |
| `GrainPlate` | серая плашка с зерном для других монтажных программ | 1080 × 1920, 4 с |

## Структура

```
src/
  theme.ts            палитра, размеры кадра, безопасные поля, шрифты, параметры зерна
  fonts.ts            загрузка шрифтов из public/fonts
  motion.ts           blinkAt, breathe, keyframes
  art/                чистые SVG-рисунки, без привязки к таймлайну
    Character.tsx     Character (риг), Head
    Mirror.tsx        Mirror: рама в перспективе, стекло, световые пятна
    TimerDisplay.tsx  TimerDisplay, formatTimer
    Props.tsx         Sink, StoneBox
    Backdrop.tsx      Wall (стена с пятном света), Bathroom (комната референса)
    MirrorRoom.tsx    весь кадр референса одним рисунком
    shapes.ts         roundedPath, polygon, mix
  fx/
    Grain.tsx         зерно, последним слоем
    Vignette.tsx      виньетка
    Camera.tsx        медленный наезд или сдвиг
  text/Caption.tsx    Caption (титры), Label (плашка)
  scenes/             MirrorScene, TitleScene, ImageScene
  DemoVideo.tsx       сборка сцен в ролик
  StyleBoard.tsx      шпаргалка
  sprites.tsx         список отдельных рисунков для экспорта
  Export.tsx          Sprite, GrainPlate
  Root.tsx            регистрация композиций
scripts/export-sprites.tsx   экспорт рисунков в SVG и PNG
public/fonts/         Rubik, Nunito, DSEG7 Classic (лицензии OFL рядом)
public/reference/     референс
```

Рисунки в `src/art` не знают о кадре: это функции от пропсов. Сцена в `src/scenes` читает номер кадра и передаёт рисункам то, что меняется. Поэтому любой рисунок можно выгрузить в SVG и переиспользовать.

## Основные компоненты

### `Character`: персонаж

Единицы: радиус головы 100, точка `(x, y)` это центр головы. Рисуется внутри `<svg>`.

```tsx
<Character
  x={540} y={700} scale={1.5}
  view="front"                 // "front" | "back"
  expression="scared"          // none | neutral | scared | surprised | sad | angry | happy
  look={[0.2, -0.5]}           // зрачки, каждая ось от -1 до 1
  blink={0}                    // 0 открыты, 1 закрыты
  faceTurn={1}                 // -1..1, сдвиг лица: поворот в три четверти
  breath={0.5}                 // 0..1, фаза дыхания
  lean={2}                     // наклон корпуса в градусах
  armLeft={{ shoulder: 23, elbow: 39, wrist: 24 }}   // рука слева на экране
  armRight={{ forearm: false }}                      // предплечье спрятано за корпусом
/>
```

- `tone`: `"lit"` (на свету, с лицом) или `"shadow"` (силуэт с контровым светом). По умолчанию анфас освещён, со спины силуэт.
- `edge`: `"left" | "right" | "none"`, с какой стороны кромка света или теневой серп.
- `sweater={{ base, shade }}`: другие цвета одежды для второго персонажа.
- `legs={false}`: без ног, когда низ всё равно за кадром.
- Углы рук: 0 это рука вниз, плюс это от тела. Локоть и запястье считаются от предыдущего сегмента.

`Head` рисует только голову (для крупных планов).

### `Grain`, `Vignette`, `Camera`

```tsx
<AbsoluteFill style={{ backgroundColor: palette.night }}>
  <Camera to={{ scale: 1.06 }} origin="50% 40%">
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">…</svg>
  </Camera>
  <Vignette strength={0.5} />
  <Grain />   {/* всегда последним */}
</AbsoluteFill>
```

- `Grain`: `strength` 3.5 (σ в уровнях яркости, как в референсе), `size` 1.5 px, `fps` 15. Зерно процедурное, файлов текстур не требует, для одного и того же кадра всегда одинаковое.
- `Camera`: движение растянуто на всю длину сцены или `<Sequence>`, в которой стоит. По умолчанию линейное.
- `Vignette`: `strength` 1 для плоского фона; 0,2–0,5, если фон уже темнеет к краям (`Wall` темнеет сам).

### `Wall`, `Mirror`, `TimerDisplay`, `Sink`, `StoneBox`

```tsx
<Wall width={1080} height={1920} lightX={0.5} />
<TimerDisplay x={540} y={500} scale={2} value={formatTimer(3599)} colon />
<Mirror outer={[[…],[…],[…],[…]]} inner={[[…],[…],[…],[…]]}>{/* отражение */}</Mirror>
<Sink x={200} y={1300} scale={1.5} />
<StoneBox x={0} y={1400} width={140} height={520} />
```

`Mirror` принимает углы рамы и стекла (TL, TR, BR, BL). Всё, что передано детьми, обрезается стеклом.

### `Caption`, `Label`

```tsx
<Sequence from={0.8 * fps} durationInFrames={2.8 * fps}>
  <Caption text="В зеркале появился таймер" highlight={["таймер"]} position="bottom" />
</Sequence>
```

Титр проявляется сам от начала своего `<Sequence>`. `highlight` ставит слова на оранжевую плашку.

### `ImageScene`: оживить готовую картинку

Положите файл в `public/stills/` и зарегистрируйте композицию в `Root.tsx` или вставьте сцену в ролик:

```tsx
<ImageScene
  src="stills/scene-01.png"
  from={{ scale: 1 }} to={{ scale: 1.08 }} origin="46% 36%"
  grain={2}        // у картинки уже есть своё зерно: достаточно 2; у чистой 3.5
  vignette={0}     // включайте, только если у картинки нет своей виньетки
/>
```

## Новая сцена

1. Создайте `src/scenes/MyScene.tsx` по образцу `TitleScene.tsx`: `AbsoluteFill` → `Camera` → `svg` с `Wall`, предметами и `Character` → `Vignette` → `Grain`.
2. Цвета берите только из `palette` в `theme.ts`.
3. Зарегистрируйте сцену в `Root.tsx` в папке `Scenes`.
4. Вставьте её в `DemoVideo.tsx` (или свой ролик) как `<TransitionSeries.Sequence>`; сценам внутри ролика передавайте `grain={false}`, а один `<Grain />` держите поверх всего ролика.
5. Проверьте кадр: `npx remotion still MyScene out/my-scene.png --frame=30`.

Правила стиля: `../STYLE_GUIDE.md`.

## Ролик «Часть 1»

Композиции `Part1` (1080 × 1920, 58,2 с) и `Part1Cover` (кадр-обложка) в папке `Part1` студии.

```bash
npm run part1:render     # out/part1_picture.mp4, только картинка; звук подмешивает part1/tools/finish.py
npm run part1:cover      # out/part1_cover.png
npm run part1:edl        # монтажный лист в JSON
npm run export:pngs      # PNG всех рисунков одним браузером (после export:svg)
node scripts/stills.mjs Part1 out/check 0.5 1.5s 12s 45.6s   # кадры для проверки, время в секундах или кадрах
```

Как устроен ролик:

```
src/part1/
  timing.data.ts      тайминг слов и титров, генерируется из part1/timing/words.json
  timing.ts           at("слово", n): секунда, на которой звучит n-е вхождение слова; CUE
  Part1.tsx           монтажный лист SHOTS, слои: планы → затемнение низа → виньетка → титры → зерно
  Shot.tsx            Shot (план), useT() (время озвучки внутри плана), frameAt()
  KaraokeCaption.tsx  титры: 2–4 слова, звучащее слово цветом captionActive; CAPTION задаёт место и размер
  Stage.tsx           Stage (стена и тёмный пол), Sky, StageFront, CastShadow
  SafeGuides.tsx      зоны интерфейса TikTok / Shorts / Reels поверх кадра (проп guides)
  Cover.tsx           обложка
  scenes/Act1…Act4    20 планов
  sprites.tsx         новые рисунки для экспорта
src/art/part1/        рисунки: state (трибуна, флаг, Кремль), power (двери, кресло, бумаги, весы, значки), daily (телефон, мессенджер, окно, метро, ценник), primitives
```

Правило синхронизации: каждое появление в кадре привязано к слову через `at()`, а не к номеру кадра. План начинается на кадре, где появляется титр его фразы; предмет начинает появляться за `CUE` (0,07 с) до своего слова. Если слова нет в озвучке, `at()` падает с ошибкой.

Пропсы `Part1`: `captions`, `grain`, `guides` (зоны интерфейса), `audio` (звук в студии), `picture` (false оставляет одни титры на чёрном, для замера полей).

Следующая часть: новый тайминг (`part1/tools/README.md`), свой список `SHOTS`, сцены по образцу `scenes/Act*.tsx`, рисунки из `src/art/part1`.

## Экспорт рисунков

```bash
npm run export:svg       # out/svg/*.svg
npm run export:sprites   # то же + out/sprites/*.png (2x, прозрачный фон)
npm run export:grain     # out/grain-loop.mp4, плашка с зерном
```

Список рисунков задаётся в `src/sprites.tsx`.

## Лицензия Remotion

Remotion бесплатен для частных лиц и компаний до трёх сотрудников; компаниям крупнее нужна платная лицензия: <https://www.remotion.dev/docs/license>.
