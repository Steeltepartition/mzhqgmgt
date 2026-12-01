import { makeTiming } from "../part1/timing";
import { TIMING_DATA } from "./timing.data";

/**
 * Word and caption timing of «Что будет, если война закончится завтра?»,
 * part 1. Scenes key every picture event to a spoken word through at().
 */
export const { WORDS, CHUNKS, DURATION, at, endOf } = makeTiming(
  TIMING_DATA,
  "War ends, part 1",
);

export { CUE } from "../part1/timing";
