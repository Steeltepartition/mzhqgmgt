# Part 1 — Flat Noir Grain review cut

## Delivery status — important
This is a visual/editing review cut, NOT a certified frame-perfect caption master. The sandbox has no ASR or forced-alignment engine and outbound model downloads are blocked. Word timings were estimated from the supplied script using syllabic duration and waveform low-energy boundaries; they have NOT been verified by listening. Scene cut points follow these provisional word timings. Complete a listening/forced-alignment pass before publishing or adopting this as the final synchronization benchmark.

## Files
- `output/part1_review_1080x1920.mp4`: 1080 × 1920, 9:16, 30 fps, H.264 High / AAC; 58.2 seconds.
- `output/part1_cover.png`: 1080 × 1920 vertical cover, based on the source kit's character, palette, and fonts. Hypothetical framing, not a claim that a death occurred.
- `assets/svg/`: 23 new editable transparent vector props.
- `assets/png/`: corresponding high-resolution transparent PNG props.
- `timing/words.json`: provisional per-word timings and 42 caption chunks of 2–4 tokens.
- `timing/part1.ru.srt`: editable phrase captions.
- `timing/part1.ru.ass`: editable active-word-only highlighting, cream inactive / burnt-orange current word.
- `timing/transcript.ru.txt`: the supplied Russian narration, unchanged.
- `timing/edit-decision-list.json`: 23 scene beats and conservative UI-safe margins.
- `render.py`: offline reproducible Pillow/FFmpeg renderer. No browser or web libraries.
- `previews/`: representative scene frames for visual review.
- `voiceover-part1.mp3`: original supplied narration, without time stretching.

The original kit is retained alongside this new `part1` folder; its original fonts, licenses, sprites, Remotion template, textures, and documentation are unchanged.

## Design and editorial treatment
- Original cold blue-grey / cream / burnt-orange Flat Noir Grain palette.
- Bold Rubik captions; current word switches to orange while all other displayed words stay cream.
- Financial props for money/risk; metro, shop, and office for routines; schematic messenger cards for rumors; empty chair and military machinery for the final question.
- Currency graph is explicitly labeled schematic, not a market forecast.
- No invented real messages, financial rates, official statements, news footage, or statistics.
- Gentle object drift, camera-scale motion, breathing, train arrival, chart reveal, and messenger-card arrivals; no flash cuts, strobing, or shaky-camera effects.
- Voice-first mix: original narration normalized toward −14 LUFS / −1 dBTP; no distracting music or unlicensed audio.
- Main video text region: x≈96–882, y≈239–1510. Bottom 400 px and right interaction rail reserved. Platform interfaces vary; verify on the intended account/app layout.

## Re-render
From the `part1` folder, with Python 3, Pillow, NumPy, and FFmpeg installed:

```sh
python3 render.py --previews --render
```

No npm install, model download, or internet access is required. Original Rubik font files and original character sprites must remain in the parent kit folder.

## Timing handoff
1. Correct every word's `start` / `end` in `timing/words.json` against the actual narration.
2. Keep neighboring word boundaries monotonic, and refresh each chunk's start/end from its first/last word.
3. Adjust the corresponding scene beat times in `BEATS` inside `render.py`; regenerate the scene list and captions.
4. Check 2–4-word chunking, mobile safe zones, and the final question; render again.

The source archive excludes the MP4 to avoid duplicating the separate video download.
