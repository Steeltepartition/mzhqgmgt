import { Easing, interpolate } from "remotion";

/** Motion helpers of the film. All times are seconds on the voiceover clock. */

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** Soft landing without overshoot: the style has no springs. */
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.inOut(Easing.cubic);

/** 0..1 progress that starts at `start` and takes `dur` seconds. */
export const ramp = (
  t: number,
  start: number,
  dur = 0.3,
  easing: (n: number) => number = easeOut,
): number => interpolate(t, [start, start + dur], [0, 1], { ...clamp, easing });

/** Piecewise value over keyframes in seconds. */
export const keys = (
  t: number,
  times: readonly number[],
  values: readonly number[],
  easing: (n: number) => number = Easing.linear,
): number => interpolate(t, times, values, { ...clamp, easing });

/** Entrance of the style: fade plus a short rise. Spread onto an SVG <g>. */
export const riseIn = (p: number, dy = 18) => ({
  opacity: p,
  transform: `translate(0 ${((1 - p) * dy).toFixed(2)})`,
});

/** Linear blend. */
export const lerp = (a: number, b: number, p: number): number =>
  a + (b - a) * p;
