import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MIRROR_ROOM, MirrorRoom } from "../art/MirrorRoom";
import { formatTimer } from "../art/TimerDisplay";
import { Camera } from "../fx/Camera";
import { Grain } from "../fx/Grain";
import { Vignette } from "../fx/Vignette";
import { blinkAt, breathe, keyframes } from "../motion";
import { palette } from "../theme";

export type MirrorSceneProps = {
  /** Value of the countdown on the first frame, in seconds. */
  readonly startSeconds: number;
  /** Turn off when a parent already adds one grain layer over the whole film. */
  readonly grain: boolean;
};

/**
 * The reference frame brought to life. Nothing in the drawing moves fast:
 * the timer ticks, the reflection glances up and blinks, both figures
 * breathe, the light drifts and the camera pushes in by 7%.
 */
export const MirrorScene: React.FC<MirrorSceneProps> = ({
  startSeconds,
  grain,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // the reflection looks up at the timer, then back at itself
  const glance = [0, 1, 1.25, 3.2, 3.45, 6, 6.25];
  const lookX = keyframes(
    frame,
    fps,
    glance,
    [0.25, 0.25, 0.1, 0.1, 0.25, 0.25, 0.1],
  );
  const lookY = keyframes(frame, fps, glance, [0, 0, -0.8, -0.8, 0, 0, -0.8]);

  return (
    <AbsoluteFill style={{ backgroundColor: palette.night }}>
      <Camera to={{ scale: 1.07 }} origin="46% 36%">
        <svg
          viewBox={`0 0 ${MIRROR_ROOM.width} ${MIRROR_ROOM.height}`}
          width="100%"
          height="100%"
        >
          <MirrorRoom
            timer={formatTimer(startSeconds - Math.floor(frame / fps))}
            colon={frame % fps < fps / 2}
            look={[lookX, lookY]}
            blink={blinkAt(frame, fps, [2.3, 5.4])}
            breath={breathe(frame, fps)}
            beamShift={interpolate(frame, [0, durationInFrames], [-12, 12])}
          />
        </svg>
      </Camera>
      <Vignette strength={0.2} />
      {grain ? <Grain /> : null}
    </AbsoluteFill>
  );
};
