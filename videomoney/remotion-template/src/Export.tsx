import React from "react";
import { AbsoluteFill, type CalculateMetadataFunction } from "remotion";
import { Grain } from "./fx/Grain";
import { SPRITES } from "./sprites";

export type SpriteProps = {
  /** Key of SPRITES, e.g. "character-front-scared". */
  readonly name: string;
};

/** One drawing from src/sprites.tsx on a transparent background, for PNG export. */
export const SpriteStill: React.FC<SpriteProps> = ({ name }) => {
  const sprite = SPRITES[name];
  return (
    <AbsoluteFill>
      <svg
        viewBox={`0 0 ${sprite.width} ${sprite.height}`}
        width="100%"
        height="100%"
      >
        {sprite.node}
      </svg>
    </AbsoluteFill>
  );
};

export const spriteMetadata: CalculateMetadataFunction<SpriteProps> = ({
  props,
}) => {
  const sprite = SPRITES[props.name];
  if (!sprite) {
    throw new Error(
      `Unknown sprite "${props.name}". Known: ${Object.keys(SPRITES).join(", ")}`,
    );
  }
  return { width: sprite.width, height: sprite.height };
};

export type GrainPlateProps = {
  readonly strength: number;
};

/**
 * Mid-grey plate with grain only. Render it to a video and lay it over
 * footage in any editor with the Overlay blend mode.
 */
export const GrainPlate: React.FC<GrainPlateProps> = ({ strength }) => (
  <AbsoluteFill style={{ backgroundColor: "#808080" }}>
    <Grain strength={strength} />
  </AbsoluteFill>
);
