import { makeTiming } from "../part1/timing";
import { TIMING_DATA } from "./timing.data";

/**
 * Word and caption timing of «Что будет, если доллар станет стоить один
 * рубль?», part 1. Scenes key every picture event to a spoken word through at().
 */
export const { WORDS, CHUNKS, DURATION, at, endOf } = makeTiming(
  TIMING_DATA,
  "Dollar, part 1",
);

export { CUE } from "../part1/timing";

/** Stable 0..1 number for an integer: digits that jitter or spin the same way on every render. */
export const noise = (n: number, seed = 0): number => {
  const v = Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** The rate before the night of the film: it wavers around 92 roubles. */
export const OLD_RATE = 92.4;

/** A rate that changes in the last digits five times a second. */
export const wavering = (base: number, t: number, seed = 0): string =>
  (base + Math.round((noise(Math.floor(t * 5), seed) - 0.5) * 16) / 100).toFixed(2);

/** Digits of a board that is rolling over to a new value. */
export const rolling = (t: number, seed = 0): string =>
  (10 + noise(Math.floor(t * 30), seed) * 89).toFixed(2);

/**
 * What the dollar row of a board shows: the old rate, a short roll, then 1.00.
 * `flipAt` is the second the roll starts.
 */
export const usdRate = (t: number, flipAt: number, roll = 0.22): string =>
  t < flipAt ? wavering(OLD_RATE, t) : t < flipAt + roll ? rolling(t) : "1.00";

/** The euro row of the same board. */
export const eurRate = (t: number, flipAt: number, roll = 0.22): string =>
  t < flipAt ? wavering(99.7, t, 3) : t < flipAt + roll ? rolling(t, 5) : "1.08";
