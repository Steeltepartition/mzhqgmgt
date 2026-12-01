import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, type CameraPose } from "../fx/Camera";
import { palette } from "../theme";
import { FRAME } from "./Stage";

export type SceneFrameProps = {
  readonly from?: CameraPose;
  readonly to?: CameraPose;
  readonly origin?: string;
  readonly children: React.ReactNode;
};

/** Canvas of one shot: slow camera over a 1080 x 1920 SVG drawing. */
export const SceneFrame: React.FC<SceneFrameProps> = ({
  from,
  to = { scale: 1.05 },
  origin = "50% 40%",
  children,
}) => (
  <AbsoluteFill style={{ backgroundColor: palette.night }}>
    <Camera from={from} to={to} origin={origin}>
      <svg
        viewBox={`0 0 ${FRAME.width} ${FRAME.height}`}
        width="100%"
        height="100%"
      >
        {children}
      </svg>
    </Camera>
  </AbsoluteFill>
);
