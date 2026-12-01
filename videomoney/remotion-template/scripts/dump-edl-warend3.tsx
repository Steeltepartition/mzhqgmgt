/**
 * Writes the edit decision list of «Что будет, если война закончится завтра?»,
 * part 3, as JSON (see warend-edl.ts).
 *
 *   npx tsx scripts/dump-edl-warend3.tsx > ../warend-part3/timing/edit-decision-list.json
 */
import { CHUNKS, WORDS } from "../src/warend3/timing";
import { SHOTS, WAREND3_FPS, WAREND3_FRAMES } from "../src/warend3/WarEnd3";
import { writeEdl } from "./warend-edl";

writeEdl({
  title: "War ends tomorrow, part 3",
  fps: WAREND3_FPS,
  frames: WAREND3_FRAMES,
  shots: SHOTS,
  words: WORDS,
  chunks: CHUNKS,
});
