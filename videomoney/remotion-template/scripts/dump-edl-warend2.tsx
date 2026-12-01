/**
 * Writes the edit decision list of «Что будет, если война закончится завтра?»,
 * part 2, as JSON (see warend-edl.ts).
 *
 *   npx tsx scripts/dump-edl-warend2.tsx > ../warend-part2/timing/edit-decision-list.json
 */
import { CHUNKS, WORDS } from "../src/warend2/timing";
import { SHOTS, WAREND2_FPS, WAREND2_FRAMES } from "../src/warend2/WarEnd2";
import { writeEdl } from "./warend-edl";

writeEdl({
  title: "War ends tomorrow, part 2",
  fps: WAREND2_FPS,
  frames: WAREND2_FRAMES,
  shots: SHOTS,
  words: WORDS,
  chunks: CHUNKS,
});
