/**
 * Writes the edit decision list of «Что будет, если война закончится завтра?»,
 * part 1, as JSON (see warend-edl.ts).
 *
 *   npx tsx scripts/dump-edl-warend1.tsx > ../warend-part1/timing/edit-decision-list.json
 */
import { CHUNKS, WORDS } from "../src/warend1/timing";
import { SHOTS, WAREND1_FPS, WAREND1_FRAMES } from "../src/warend1/WarEnd1";
import { writeEdl } from "./warend-edl";

writeEdl({
  title: "War ends tomorrow, part 1",
  fps: WAREND1_FPS,
  frames: WAREND1_FRAMES,
  shots: SHOTS,
  words: WORDS,
  chunks: CHUNKS,
});
