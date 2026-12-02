/**
 * Writes the edit decision list of «Что будет, если доллар станет стоить один
 * рубль?», part 1, as JSON (see warend-edl.ts).
 *
 *   npx tsx scripts/dump-edl-dollar1.tsx > ../dollar-part1/timing/edit-decision-list.json
 */
import { SHOTS, DOLLAR1_FPS, DOLLAR1_FRAMES } from "../src/dollar1/Dollar1";
import { CHUNKS, WORDS } from "../src/dollar1/timing";
import { writeEdl } from "./warend-edl";

writeEdl({
  title: "Dollar for one rouble, part 1",
  fps: DOLLAR1_FPS,
  frames: DOLLAR1_FRAMES,
  shots: SHOTS,
  words: WORDS,
  chunks: CHUNKS,
});
