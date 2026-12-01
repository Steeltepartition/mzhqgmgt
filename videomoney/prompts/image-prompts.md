# Промпты для генерации кадров

Для случаев, когда кадр проще сгенерировать картинкой, чем собирать из компонентов. Готовую картинку оживляет сцена `ImageScene` в шаблоне (наезд камеры и живое зерно).

Промпты составлены по разбору референса (`STYLE_GUIDE.md`). На конкретных генераторах в рамках этой работы они не проверялись: первые результаты сверяйте с чек-листом из раздела 13 гайда и подправляйте формулировки под свою модель.

Промпты на английском: так их лучше понимают генераторы. Пояснения на русском.

---

## 1. Блок стиля

Вставляется в каждый промпт без изменений. Одинаковая формулировка от кадра к кадру важнее её красоты: так стиль меньше «плывёт».

```
Flat vector illustration, lineless, no outlines, simple geometric shapes with slightly rounded corners. Muted cold palette: desaturated blue-grey and grey-teal walls (#354555, #556773, #7e8b92), dark indigo shadows (#2e3347), cream highlights (#e7d2ab). Exactly one warm accent colour: burnt orange-red (#cd5538). No pure black, no pure white. Soft pool of light in the centre, dark top corners and dark bottom of the frame, large smooth gradients on walls, hard-edged geometric cast shadows. Thin warm golden rim light on the edge of dark silhouettes. Fine monochrome film grain over the whole image, matte paper print look. Minimal interior, three to five large simple objects, a lot of empty wall. Quiet, tense, lonely mood. Vertical 9:16 composition.
```

## 2. Блок персонажа

```
The character is a minimalist figure with a perfectly round, smooth, featureless head in very dark navy (#121423), a short thin neck, a plain burnt orange-red crew-neck sweater, dark navy trousers and simple dark mitten-like hands. No hair, no ears, no nose. The head is large: the whole figure is about four and a half heads tall.
```

Варианты, которые добавляются к блоку персонажа:

- **Со спины, силуэт** (основной ракурс стиля):
  ```
  Seen from behind in the foreground, as a dark silhouette against the light, cropped at the knees, with a thin golden rim light along the left edge of the head and shoulder. The sweater is in shadow: dark rust red (#993b28 to #58211a).
  ```
- **Лицом к свету, с эмоцией:**
  ```
  Facing the light. The head is dark plum (#3a303b) with a thin darker crescent on its left edge. The face is only two large round cream eyes with small dark pupils, two short raised cream eyebrows and a small cream mouth. Expression: frightened.
  ```
  Вместо `frightened`: `calm` (без бровей, рот короткой чертой), `surprised` (рот овалом), `sad` (брови домиком), `angry` (брови сведены вниз), `happy` (рот улыбкой).
- **Без лица:** `The head is completely blank, no face.`

## 3. Шаблон сцены

```
[БЛОК СТИЛЯ]

Scene: [где происходит действие, одной фразой].
[БЛОК ПЕРСОНАЖА + вариант ракурса]. [Что делает герой, один жест].
Objects: [3–5 предметов, каждый в двух-трёх словах].
Focus of the image: [что зритель видит первым].
Lighting: [откуда пятно света, куда падает жёсткая тень].
No text, no letters, no numbers, no logos.
```

Текст, цифры и таймеры не генерируйте: добавьте их в шаблоне компонентами `TimerDisplay`, `Caption`, `Label`. Так они останутся чёткими и их можно будет анимировать.

## 4. Примеры

**Кадр референса (зеркало):**

```
[БЛОК СТИЛЯ]

Scene: a small bathroom, a tall mirror in a dark wooden frame on the wall above a cream wall-mounted sink.
[БЛОК ПЕРСОНАЖА]. Seen from behind in the foreground on the right, as a dark silhouette, cropped at the knees, thin golden rim light along the left edge of the head and shoulder, one hand resting on the edge of the sink. In the mirror we see the reflection facing us: dark plum head with two large round cream eyes with small pupils, raised eyebrows and a small open mouth, frightened, bright orange-red sweater.
Objects: mirror with a dark frame, cream sink with a small dark tap, a plain grey cabinet in the bottom left corner, an empty dark rounded rectangle display floating on the mirror glass above the reflection.
Focus of the image: the frightened reflection and the dark display above it.
Lighting: soft light from above, diagonal bands of light on the mirror glass, hard-edged shadow of the sink falling down the wall.
No text, no letters, no numbers, no logos.
```

**Коридор, дверь в конце:**

```
[БЛОК СТИЛЯ]

Scene: a long empty corridor with a single door at the far end, light coming from under the door.
[БЛОК ПЕРСОНАЖА]. Seen from behind in the foreground, as a dark silhouette, cropped at the knees, thin golden rim light along the left edge of the head and shoulder, standing still, arms down.
Objects: the door, a ceiling lamp, a flat rectangular panel on the left wall.
Focus of the image: the strip of warm light under the door.
Lighting: one soft pool of light on the floor in the middle of the corridor, dark corners, hard-edged shadow of the figure stretching towards the viewer.
No text, no letters, no numbers, no logos.
```

**Телефон на столе (крупный план без героя):**

```
[БЛОК СТИЛЯ]

Scene: close view of a bedside table at night.
Objects: a dark phone lying on the table with a blank cream-glowing screen, a simple cream mug, the edge of a dark blanket.
Focus of the image: the glowing phone screen, the only bright spot.
Lighting: the screen is the light source, a soft cold glow on the wall behind, hard-edged shadow of the mug on the table.
One small burnt orange-red detail: the sleeve of a sweater at the bottom edge of the frame.
No text, no letters, no numbers, no logos.
```

## 5. Чего не должно быть

Добавляйте в отрицательный промпт или отдельной строкой `Avoid: …`, если модель его не поддерживает:

```
outlines, line art, sketch lines, hatching, 3D render, glossy, shiny reflections, realistic face, nose, ears, hair, detailed fingers, photorealism, texture of fabric or wood, pattern, clutter, many small objects, neon, purple-pink gradient, saturated colours, second accent colour, lens flare, glow, soft drop shadows, colour noise, chromatic aberration, VHS effect, text, letters, numbers, watermark, logo
```

## 6. Как удержать стиль от кадра к кадру

- Давайте генератору `reference/reference.png` как образец стиля, если модель принимает картинку-референс. Словесный блок стиля при этом оставляйте.
- Блоки стиля и персонажа не переписывайте между кадрами, меняйте только сцену.
- Формат сразу 9:16. Обрезка квадрата ломает компоновку.
- Одну серию кадров делайте одной моделью и за один подход.
- Проверяйте каждый кадр: контуров нет, оранжевый один, голова круглая, нет букв и лишних предметов. Частые промахи генераторов: появляются нос и уши, вторая яркая краска, блики, мелкий мусор в интерьере.
- Оттенки сверяйте пипеткой с `palette/palette.png`. Небольшой сдвиг исправляется цветокоррекцией, чужой цвет проще перегенерировать.
- Зерно в картинке может получиться крупнее или цветным. Тогда просите `no grain, clean flat colours` и добавляйте зерно в шаблоне: `grain={3.5}`.

## 7. После генерации

1. Сохраните кадр в `remotion-template/public/stills/scene-01.png` (не меньше 1080 × 1920).
2. Добавьте сцену:
   ```tsx
   <ImageScene
     src="stills/scene-01.png"
     from={{ scale: 1 }}
     to={{ scale: 1.08 }}
     origin="50% 40%"   // точка, к которой едет камера
     grain={2}          // 2, если зерно уже есть в картинке; 3.5 для чистой
     vignette={0}       // 0.5–1, если у картинки нет затемнения по краям
   />
   ```
3. Таймеры, титры и плашки кладите поверх компонентами шаблона.
