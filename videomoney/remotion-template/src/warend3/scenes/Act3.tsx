import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { Desk, Sheet } from "../../art/part1/power";
import { Bubble } from "../../art/part1/primitives";
import { FlagPole, Lectern } from "../../art/part1/state";
import { Arm, PoliceCap } from "../../art/warend/after";
import { Hospital, PaperPile, Pen } from "../../art/warend/aftermath";
import { SealMark, StampTool } from "../../art/warend/front";
import { Bystander } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { CastShadow, FLOOR_Y, FRAME, Sky, Stage, StageFront } from "../../part1/Stage";
import { palette } from "../../theme";
import { POLICE } from "../../warend2/scenes/Act1";
import { at, CUE } from "../timing";

/**
 * Act 3, 22.3-31.1 s: the police and the hospitals fall behind, the state
 * says nothing, and why: the paper it would have to sign is its own.
 */

const DESK = { x: 540, y: 884, width: 960, height: 250 } as const;
const FLAG = { x: 134, y: FLOOR_Y + 6, scale: 1.06 } as const;

/** «Полиция уже не успевает.» An officer behind a desk; the piles of reports grow faster than he can look at them. */
export const OverloadScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const load = keys(t, [at("Полиция") - 0.1, at("успевает") + 0.6], [0, 1], easeInOut);
  const officer = { x: 540, y: 546, scale: 1.05 };

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 40%">
      <Stage lightX={0.5} dim={0.1} />
      <Character
        {...officer}
        view="front"
        expression={load > 0.5 ? "scared" : "neutral"}
        sweater={POLICE}
        legs={false}
        look={[Math.sin(t * 7) * 0.9, 0.5]}
        breath={breathe(frame, fps, 2)}
        armLeft={{ shoulder: 6 }}
        armRight={{ shoulder: 6 }}
      />
      <PoliceCap {...officer} />
      <PaperPile x={236} y={DESK.y} scale={1.3} sheets={3 + 8 * load} />
      <PaperPile x={846} y={DESK.y} scale={1.3} sheets={2 + 10 * load} />
      <PaperPile x={540} y={DESK.y} scale={1.3} sheets={1 + 3 * load} />
      <Desk {...DESK} />
    </SceneFrame>
  );
};

const CROWD_ROWS = 4;
const CROWD_PER_ROW = 11;

/** «Больницы — тоже.» The same crowd as at the station of part 1, now at the doors of a hospital. */
export const HospitalScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const square = ground - 246;
  const fill = keys(t, [at("Больницы") - 0.1, at("тоже") + 0.3], [0.5, 1.05], easeInOut);

  return (
    <SceneFrame from={{ scale: 1.02 }} to={{ scale: 1.06 }} origin="50% 44%">
      <Sky time="night" groundY={ground} />
      <Hospital x={540} y={square} />
      <rect y={square} width={FRAME.width} height={ground - square + 40} fill={palette.shadow} />
      {Array.from({ length: CROWD_ROWS * CROWD_PER_ROW }, (_, n) => {
        const row = Math.floor(n / CROWD_PER_ROW);
        const col = n % CROWD_PER_ROW;
        const order = row * 0.2 + Math.abs(col - 5) * 0.035 + ((n * 37) % 10) * 0.012;
        return (
          <g key={n} {...riseIn(ramp(fill, order, 0.12), 14)}>
            <Bystander
              x={col * 108 + (row % 2) * 54 - 26 + ((n * 13) % 7) * 3}
              y={square + 8 + row * 60 + ((n * 7) % 5) * 3}
              scale={1 + row * 0.1}
              tone={n * 3 + row}
            />
          </g>
        );
      })}
      <StageFront floorY={ground + 26} />
    </SceneFrame>
  );
};

/** «А государство молчит.» The empty state lectern; the dots in its speech bubble go out one by one. */
export const SilenceScene: React.FC = () => {
  const t = useT();
  const appear = ramp(t, at("государство") - 0.1, 0.24);

  return (
    <SceneFrame from={{ scale: 1.06 }} to={{ scale: 1 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.12} />
      <FlagPole {...FLAG} />
      <CastShadow
        points={[
          [410, FLOOR_Y],
          [720, FLOOR_Y - 6],
          [960, FLOOR_Y + 250],
          [560, FLOOR_Y + 270],
        ]}
      />
      <Lectern x={540} y={FLOOR_Y + 2} scale={1.24} />
      <g {...riseIn(appear, 18)}>
        <Bubble x={588} y={352} width={440} height={214} tail={[-48, 172]}>
          {[-100, 0, 100].map((dx, i) => (
            <circle
              key={dx}
              cx={dx}
              cy={0}
              r={23}
              fill={palette.stone}
              opacity={0.9 * (1 - ramp(t, at("молчит") - CUE + i * 0.15, 0.16))}
            />
          ))}
        </Bubble>
      </g>
    </SceneFrame>
  );
};

const FILE = { x: 600, y: 600, scale: 1.7 } as const;
/** Sleeve of the official's suit. */
const SLEEVE = palette.mauveDeep;

/** «Потому что признать проблему — значит признать,» A hand with a pen reaches for the unsigned sheet «ПРОБЛЕМА», and draws back. */
export const AdmitScene: React.FC = () => {
  const t = useT();
  const reach = ramp(t, at("признать") - CUE, 0.45, easeInOut);
  const back = ramp(t, at("значит") - CUE, 0.6, easeInOut);
  const wrist = {
    x: lerp(lerp(110, 470, reach), 280, back),
    y: lerp(lerp(790, 716, reach), 780, back),
    scale: 1.5,
  };

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="54% 40%">
      <Stage lightX={0.56} dim={0.2} />
      <FlagPole {...FLAG} />
      <Sheet {...FILE} rotate={-3} title="ПРОБЛЕМА" seal={false} unsigned />
      <Desk {...DESK} />
      <g transform={`rotate(-4 ${wrist.x.toFixed(2)} ${wrist.y.toFixed(2)})`}>
        <Pen {...wrist} />
        <Arm {...wrist} sleeve={SLEEVE} fist />
      </g>
    </SceneFrame>
  );
};

/** «что оно само её создало.» The sheet slides aside: under it lies the contract with the state's own seal. */
export const MadeItScene: React.FC = () => {
  const t = useT();
  const reveal = ramp(t, at("оно") - CUE, 0.5, easeInOut);
  const own = ramp(t, at("само") - CUE, 0.4, easeInOut);
  const stamp = ramp(t, at("создало") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.07 }} origin="48% 44%">
      <Stage lightX={0.56} dim={0.2 + 0.14 * own} />
      <FlagPole {...FLAG} />
      <g transform={`rotate(2 ${FILE.x} ${FILE.y})`}>
        <Sheet {...FILE} title="КОНТРАКТ" seal={false} />
        <SealMark x={FILE.x - 90} y={FILE.y + 168} scale={0.9 + 0.16 * own} />
      </g>
      <g
        transform={`translate(${(reveal * 330).toFixed(2)} ${(reveal * -30).toFixed(2)}) rotate(${(-3 + 11 * reveal).toFixed(2)} ${FILE.x} ${FILE.y})`}
      >
        <Sheet {...FILE} title="ПРОБЛЕМА" seal={false} unsigned />
      </g>
      <g {...riseIn(stamp, 20)}>
        <StampTool x={252} y={DESK.y + 4} scale={1.2} />
      </g>
      <Desk {...DESK} />
    </SceneFrame>
  );
};
