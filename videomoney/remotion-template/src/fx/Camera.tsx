import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Slow camera move over the whole length of the scene it sits in.
 * The style moves the camera, not the drawing: a 4-8% push-in or a short
 * drift per shot, never a fast zoom.
 */

export type CameraPose = {
  readonly scale?: number;
  /** Offset in px. */
  readonly x?: number;
  readonly y?: number;
};

export type CameraProps = {
  readonly from?: CameraPose;
  readonly to?: CameraPose;
  /** Point the zoom is anchored to, as a CSS transform-origin. */
  readonly origin?: string;
  /** Linear by default so the drift never visibly stops on a cut. */
  readonly ease?: boolean;
  readonly children: React.ReactNode;
};

export const Camera: React.FC<CameraProps> = ({
  from = {},
  to = {},
  origin = "50% 50%",
  ease = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const range = [0, Math.max(1, durationInFrames - 1)];
  const options = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease ? Easing.inOut(Easing.sin) : Easing.linear,
  } as const;
  const tween = (a = 0, b = 0) => interpolate(frame, range, [a, b], options);

  return (
    <AbsoluteFill
      style={{
        transformOrigin: origin,
        scale: interpolate(
          frame,
          range,
          [from.scale ?? 1, to.scale ?? 1],
          options,
        ),
        translate: `${tween(from.x, to.x)}px ${tween(from.y, to.y)}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
