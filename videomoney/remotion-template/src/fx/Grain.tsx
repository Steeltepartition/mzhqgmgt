import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { GRAIN } from "../theme";

/**
 * Film grain of the style: fine, monochrome, equally visible in darks and
 * lights. Drawn procedurally, so it needs no texture files and is identical
 * on every machine for a given frame.
 *
 * Put it last in a scene, above everything else.
 */

export type GrainProps = {
  /** Noise sigma in 8-bit levels on a mid-grey area. The reference measures ~3.5. */
  readonly strength?: number;
  /** Grain blob size in output pixels. 1.5 matches the reference at 1080px width. */
  readonly size?: number;
  /** How many times per second the pattern changes. Lower = calmer, more hand-made. */
  readonly fps?: number;
  readonly seed?: number;
};

// Bilinear upscaling of the noise canvas averages neighbours; this restores the measured sigma.
const UPSCALE_LOSS = 1.42;

export const Grain: React.FC<GrainProps> = ({
  strength = GRAIN.strength,
  size = GRAIN.size,
  fps = GRAIN.fps,
  seed = 1,
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { width, height, fps: videoFps } = useVideoConfig();

  const step = Math.floor(frame / Math.max(1, videoFps / fps));
  const w = Math.ceil(width / size);
  const h = Math.ceil(height / size);

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) {
      return;
    }

    const image = ctx.createImageData(w, h);
    const pixels = new Uint32Array(image.data.buffer);
    // Light specks are white, dark specks are black; alpha carries the amplitude.
    // On screen a speck moves a mid-grey by alpha / 2, hence the factor 2.
    const gain = (strength * 2 * UPSCALE_LOSS) / 147.8;

    let state =
      (Math.imul(step + 1, 0x9e3779b1) ^ Math.imul(seed, 0x85ebca6b)) | 0 || 1;
    for (let i = 0; i < pixels.length; i++) {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      // Sum of four bytes is close to a normal distribution (mean 510, sigma 147.8).
      const n =
        (state & 255) +
        ((state >>> 8) & 255) +
        ((state >>> 16) & 255) +
        (state >>> 24) -
        510;
      const alpha = Math.min(255, Math.round(Math.abs(n) * gain));
      pixels[i] = n > 0 ? (alpha << 24) | 0xffffff : alpha << 24;
    }

    ctx.putImageData(image, 0, 0);
  }, [step, w, h, strength, seed]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <canvas
        ref={ref}
        width={w}
        height={h}
        style={{ width: "100%", height: "100%" }}
      />
    </AbsoluteFill>
  );
};
