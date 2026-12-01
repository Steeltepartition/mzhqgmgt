import { interpolate } from "remotion";

/** Timing helpers for the small, slow motions the style allows. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0..1 eyelid closure for blinks that start at the given seconds. */
export const blinkAt = (
  frame: number,
  fps: number,
  seconds: readonly number[],
): number =>
  seconds.reduce((closed, s) => {
    const local = frame - s * fps;
    const value = interpolate(
      local,
      [0, 0.07 * fps, 0.1 * fps, 0.2 * fps],
      [0, 1, 1, 0],
      clamp,
    );
    return Math.max(closed, value);
  }, 0);

/** 0..1..0 breathing cycle. */
export const breathe = (
  frame: number,
  fps: number,
  periodSeconds = 4,
): number =>
  0.5 - 0.5 * Math.cos((2 * Math.PI * frame) / (fps * periodSeconds));

/** Piecewise value over keyframes given in seconds. */
export const keyframes = (
  frame: number,
  fps: number,
  seconds: readonly number[],
  values: readonly number[],
): number =>
  interpolate(
    frame,
    seconds.map((s) => s * fps),
    values,
    clamp,
  );
