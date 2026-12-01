import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Wall } from "../art/Backdrop";
import { Character } from "../art/Character";
import { Camera } from "../fx/Camera";
import { Grain } from "../fx/Grain";
import { Vignette } from "../fx/Vignette";
import { breathe } from "../motion";
import { Label } from "../text/Caption";
import { FONT, palette, SAFE } from "../theme";

export type TitleSceneProps = {
  readonly title: string;
  readonly kicker: string;
  readonly grain: boolean;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Opening card: the figure seen from behind under the pool of light, title above. */
export const TitleScene: React.FC<TitleSceneProps> = ({
  title,
  kicker,
  grain,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (delaySeconds: number) =>
    interpolate(
      frame,
      [delaySeconds * fps, (delaySeconds + 0.5) * fps],
      [0, 1],
      {
        ...clamp,
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      },
    );

  return (
    <AbsoluteFill style={{ backgroundColor: palette.night }}>
      <Camera to={{ scale: 1.05 }} origin="50% 60%">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <Wall width={1080} height={1920} />
          <Character
            x={540}
            y={1440}
            scale={2.1}
            view="back"
            breath={breathe(frame, fps)}
            armRight={{ forearm: false }}
            armLeft={{ forearm: false }}
          />
        </svg>
      </Camera>
      <AbsoluteFill
        style={{
          alignItems: "center",
          padding: `${SAFE.top + 120}px ${SAFE.side}px 0`,
          gap: 56,
        }}
      >
        <div
          style={{
            opacity: appear(0.1),
            translate: `0px ${(1 - appear(0.1)) * 24}px`,
          }}
        >
          <Label>{kicker}</Label>
        </div>
        <div
          style={{
            fontFamily: FONT.display,
            fontWeight: 900,
            fontSize: 132,
            lineHeight: 1.02,
            textAlign: "center",
            textTransform: "uppercase",
            color: palette.cream,
            textShadow: `-6px 7px 0 ${palette.ink}`,
            opacity: appear(0.35),
            translate: `0px ${(1 - appear(0.35)) * 30}px`,
          }}
        >
          {title}
        </div>
      </AbsoluteFill>
      <Vignette strength={0.5} />
      {grain ? <Grain /> : null}
    </AbsoluteFill>
  );
};
