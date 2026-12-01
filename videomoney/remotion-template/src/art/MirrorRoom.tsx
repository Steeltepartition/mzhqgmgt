import React from "react";
import { Bathroom } from "./Backdrop";
import { Character } from "./Character";
import { Mirror } from "./Mirror";
import { Sink, StoneBox } from "./Props";
import { TimerDisplay } from "./TimerDisplay";

/**
 * The reference frame rebuilt from vector parts. Coordinates are the
 * 720 x 1280 pixels of the reference, so every number can be checked
 * against it. Pure drawing: the scene passes in whatever moves.
 */

export type MirrorRoomProps = {
  /** Text on the display, e.g. "00:59:59". */
  readonly timer?: string;
  readonly colon?: boolean;
  /** Pupils of the reflection, each axis -1..1. */
  readonly look?: readonly [number, number];
  readonly blink?: number;
  readonly breath?: number;
  /** Slides the light patches along the glass, in px. */
  readonly beamShift?: number;
  /** Drawn in the mirror behind the timer and the reflection: whoever stands behind the hero. */
  readonly reflections?: React.ReactNode;
};

export const MIRROR_ROOM = { width: 720, height: 1280 } as const;

export const MirrorRoom: React.FC<MirrorRoomProps> = ({
  timer = "00:59:59",
  colon = true,
  look = [0.25, 0],
  blink = 0,
  breath = 0,
  beamShift = 0,
  reflections,
}) => (
  <>
    <Bathroom />

    <Mirror
      outer={[
        [125, 73],
        [540, 96],
        [540, 889],
        [125, 919],
      ]}
      inner={[
        [150, 96],
        [521, 113],
        [521, 868],
        [150, 896],
      ]}
      beamShift={beamShift}
    >
      {reflections}
      <TimerDisplay x={336.5} y={412.5} value={timer} colon={colon} />
      <Character
        x={304.5}
        y={643 - breath}
        scale={0.775}
        view="front"
        expression="scared"
        faceTurn={1}
        bodyShift={-5}
        look={look}
        blink={blink}
        breath={breath}
      />
    </Mirror>

    <StoneBox x={0} y={984} width={93} height={300} />
    <StoneBox x={-12} y={1252} width={137} height={60} />
    <Sink x={176} y={923} />

    <Character
      x={560}
      y={681 - breath}
      view="back"
      bodyShift={13}
      lean={2.3}
      breath={breath}
      armLeft={{ shoulder: 23, elbow: 39, wrist: 24 }}
      armRight={{ shoulder: 7.5, forearm: false }}
    />
  </>
);
