import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Camera, type CameraPose } from "../fx/Camera";
import { Grain } from "../fx/Grain";
import { Vignette } from "../fx/Vignette";
import { palette } from "../theme";

export type ImageSceneProps = {
  /** File inside public/, e.g. "stills/scene-01.png". */
  readonly src: string;
  readonly from: CameraPose;
  readonly to: CameraPose;
  /** Transform origin of the move, e.g. "46% 36%" to push in on a face. */
  readonly origin: string;
  /** 0 disables. Stills that already have grain baked in need ~2, clean ones 3.5. */
  readonly grain: number;
  /** 0 disables. Use only when the still has no vignette of its own. */
  readonly vignette: number;
};

/**
 * A finished still (drawn or generated) turned into a shot: slow camera
 * move plus living grain on top.
 */
export const ImageScene: React.FC<ImageSceneProps> = ({
  src,
  from,
  to,
  origin,
  grain,
  vignette,
}) => (
  <AbsoluteFill style={{ backgroundColor: palette.night }}>
    <Camera from={from} to={to} origin={origin}>
      <Img
        src={staticFile(src)}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </Camera>
    {vignette > 0 ? <Vignette strength={vignette} /> : null}
    {grain > 0 ? <Grain strength={grain} /> : null}
  </AbsoluteFill>
);
