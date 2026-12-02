import React from "react";
import { Character, Head, type Expression } from "./art/Character";
import { Mirror } from "./art/Mirror";
import { MIRROR_ROOM, MirrorRoom } from "./art/MirrorRoom";
import { Sink, StoneBox } from "./art/Props";
import { TimerDisplay } from "./art/TimerDisplay";
import { DOLLAR1_SPRITES } from "./dollar1/sprites";
import { PART1_SPRITES } from "./part1/sprites";
import { WAREND1_SPRITES } from "./warend1/sprites";
import { WAREND2_SPRITES } from "./warend2/sprites";
import { WAREND3_SPRITES } from "./warend3/sprites";

/**
 * Stand-alone drawings on a transparent canvas. Used by the Sprite still
 * (PNG export) and by scripts/export-svg.tsx. No Remotion imports here, so
 * the list also renders outside the Remotion runtime.
 */

export type Sprite = {
  readonly width: number;
  readonly height: number;
  readonly node: React.ReactNode;
};

export const EXPRESSIONS: readonly Expression[] = [
  "neutral",
  "scared",
  "surprised",
  "sad",
  "angry",
  "happy",
  "none",
];

const figures = Object.fromEntries(
  EXPRESSIONS.map((expression): [string, Sprite] => [
    `character-front-${expression}`,
    {
      width: 440,
      height: 920,
      node: <Character x={220} y={118} view="front" expression={expression} />,
    },
  ]),
);

const heads = Object.fromEntries(
  EXPRESSIONS.map((expression): [string, Sprite] => [
    `head-${expression}`,
    {
      width: 220,
      height: 220,
      node: (
        <g transform="translate(110 110)">
          <Head expression={expression} />
        </g>
      ),
    },
  ]),
);

export const SPRITES: Record<string, Sprite> = {
  // the whole reference frame, without grain
  "scene-mirror": { ...MIRROR_ROOM, node: <MirrorRoom /> },
  ...figures,
  "character-back": {
    width: 440,
    height: 920,
    node: <Character x={220} y={118} view="back" />,
  },
  "character-back-reaching": {
    width: 520,
    height: 920,
    node: (
      <Character
        x={300}
        y={118}
        view="back"
        bodyShift={13}
        lean={2.3}
        armLeft={{ shoulder: 23, elbow: 39, wrist: 24 }}
        armRight={{ shoulder: 7.5, forearm: false }}
      />
    ),
  },
  ...heads,
  "head-back": {
    width: 220,
    height: 220,
    node: (
      <g transform="translate(110 110)">
        <Head tone="shadow" expression="none" />
      </g>
    ),
  },
  timer: {
    width: 240,
    height: 86,
    node: <TimerDisplay x={122} y={40} value="00:59:59" />,
  },
  sink: { width: 380, height: 244, node: <Sink x={4} y={4} /> },
  box: { width: 100, height: 306, node: <StoneBox x={3} y={3} /> },
  mirror: {
    width: 431,
    height: 862,
    node: (
      <Mirror
        outer={[
          [8, 8],
          [423, 31],
          [423, 824],
          [8, 854],
        ]}
        inner={[
          [33, 31],
          [404, 48],
          [404, 803],
          [33, 831],
        ]}
      />
    ),
  },
  ...PART1_SPRITES,
  ...WAREND1_SPRITES,
  ...WAREND2_SPRITES,
  ...WAREND3_SPRITES,
  ...DOLLAR1_SPRITES,
};
