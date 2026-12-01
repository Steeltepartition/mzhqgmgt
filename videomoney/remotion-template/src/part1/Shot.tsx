import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { clamp } from "./anim";

const ShotStart = createContext(0);

/**
 * First frame whose time is not before `seconds`. Captions switch on the same
 * rule (t >= start), so a cut and its caption always share a frame.
 */
export const frameAt = (seconds: number, fps: number): number =>
  Math.ceil(seconds * fps - 1e-6);

export type ShotProps = {
  /** Seconds on the voiceover clock. */
  readonly from: number;
  readonly to: number;
  /** Seconds of dissolve from the previous shot; 0 is a straight cut. */
  readonly fade?: number;
  readonly children: React.ReactNode;
};

const FadeIn: React.FC<{
  readonly seconds: number;
  readonly children: React.ReactNode;
}> = ({ seconds, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity =
    seconds > 0 ? interpolate(frame, [0, seconds * fps], [0, 1], clamp) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

/**
 * One shot of the film. Inside it the kit's <Camera> spans exactly this shot,
 * while useT() keeps returning the absolute narration time for word sync.
 */
export const Shot: React.FC<ShotProps> = ({ from, to, fade = 0, children }) => {
  const { fps } = useVideoConfig();
  const first = frameAt(from, fps);
  const last = frameAt(to, fps);
  return (
    <Sequence from={first} durationInFrames={Math.max(1, last - first)}>
      <ShotStart.Provider value={first}>
        <FadeIn seconds={fade}>{children}</FadeIn>
      </ShotStart.Provider>
    </Sequence>
  );
};

/** Absolute narration time in seconds, valid inside and outside a <Shot>. */
export const useT = (): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (frame + useContext(ShotStart)) / fps;
};
