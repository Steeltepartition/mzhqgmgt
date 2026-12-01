import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { Bulb, Doorway, DuffelBag, Entrance, HouseWall, PoliceCap } from "../../art/warend/after";
import { LitBlocks } from "../../art/warend/home";
import { Bystander } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { CastShadow, FLOOR_Y, FRAME, Sky, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CROWD } from "../../warend1/scenes/Act2";
import { CONVICT, UNIFORM } from "../../warend1/scenes/Act3";
import { at, CUE } from "../timing";

/**
 * Act 1, 0-15 s: they come back, all at once, and to three different homes:
 * a family, an empty flat, and the entrance one of them left under guard.
 */

/** Dark uniform of the police; the cap carries the only colour. */
export const POLICE = { base: palette.inkShade, shade: palette.inkDeep } as const;

/** Where the hand of a back-view figure is, in its own units (arm hanging down). */
const HAND = { x: 132, y: 470 } as const;
/** The handle of the kit bag is this far above its base. */
const BAG_HANDLE = 168;

const WALKERS = [
  { x: 250, y: 708, scale: 0.58, sweater: UNIFORM },
  { x: 540, y: 690, scale: 0.62, sweater: CONVICT },
  { x: 832, y: 712, scale: 0.57, sweater: UNIFORM },
] as const;

/** «Они возвращаются.» Three men with kit bags walk towards the city; its windows come on. */
export const ReturnScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const lit = keys(t, [at("возвращаются") - 0.1, at("возвращаются") + 1.3], [0.08, 0.5], easeInOut);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 46%">
      <Sky time="dawn" groundY={ground} />
      <LitBlocks baseY={ground} lit={lit} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.26} />
      {WALKERS.map((walker, i) => {
        const step = Math.sin(t * 5.2 + i * 2.1) * 5;
        const bag = walker.scale * 1.08;
        return (
          <g key={walker.x} transform={`translate(0 ${step.toFixed(2)})`}>
            <Character
              x={walker.x}
              y={walker.y}
              scale={walker.scale}
              view="back"
              edge={i === 0 ? "right" : "left"}
              sweater={walker.sweater}
              breath={breathe(frame + i * 17, fps, 3)}
              armLeft={{ shoulder: 9 }}
              armRight={{ shoulder: 12 }}
            />
            <DuffelBag
              x={walker.x + walker.scale * HAND.x}
              y={walker.y + walker.scale * HAND.y + BAG_HANDLE * bag}
              scale={bag}
            />
          </g>
        );
      })}
    </SceneFrame>
  );
};

const ROWS = 7;
const ROW_TONES = [1, 3, 1, 4, 1, 3, 0] as const;

/** «Сотни тысяч. Одновременно.» Rows of men to the horizon; the near rows arrive all at once. */
export const ThousandsScene: React.FC = () => {
  const t = useT();
  const horizon = 452;

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.06 }} origin="50% 40%">
      <Sky time="dawn" groundY={horizon} />
      {Array.from({ length: ROWS }, (_, row) => {
        const scale = 0.6 + row * 0.165;
        const spacing = 106 * scale;
        const count = Math.ceil(FRAME.width / spacing) + 1;
        // the far rows come one after another, the near ones together
        const shown =
          row < 3
            ? ramp(t, at("Сотни") - 0.12 + row * 0.24, 0.26)
            : ramp(t, at("Одновременно") - CUE, 0.24);
        return (
          <g key={row} {...riseIn(shown, 16 + row * 4)}>
            {Array.from({ length: count }, (_, k) => (
              <Bystander
                key={k}
                x={k * spacing + (row % 2) * (spacing / 2) - 18}
                y={horizon + 36 + row * 96 + ((k * 7 + row * 3) % 5) * 2}
                scale={scale}
                tone={ROW_TONES[(k + row * 2) % ROW_TONES.length]}
              />
            ))}
          </g>
        );
      })}
    </SceneFrame>
  );
};

const HOME_DOOR = { x: 668, y: FLOOR_Y + 6, scale: 1 } as const;

/** «Кто-то — к жене и детям.» A door opens onto a lit room: the wife on «жене», the child on «детям». */
export const FamilyScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = ramp(t, at("к") - 0.3, 0.5, easeInOut);
  const wife = ramp(t, at("жене") - CUE, 0.3);
  const child = ramp(t, at("детям") - CUE, 0.3);
  const greet = ramp(t, at("детям") + 0.04, 0.4, easeInOut);
  const soldier = { x: 262, y: 662, scale: 0.64 };
  const bag = soldier.scale * 1.08;

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="56% 42%">
      <Stage lightX={0.6} dim={0.3 - 0.12 * open} />
      <Doorway {...HOME_DOOR} open={open}>
        <g {...riseIn(wife, 18)}>
          <Character
            x={-72}
            y={-496}
            scale={0.62}
            view="front"
            expression="happy"
            sweater={CROWD[0]}
            look={[-0.7, 0.1]}
            faceTurn={-0.3}
            breath={breathe(frame, fps, 3)}
            armLeft={{ shoulder: 12 + 56 * greet, elbow: 10 }}
            armRight={{ shoulder: 12 + 40 * greet, elbow: 10 }}
          />
        </g>
        <g {...riseIn(child, 18)}>
          <Character
            x={72}
            y={-296}
            scale={0.37}
            view="front"
            expression="happy"
            sweater={CROWD[1]}
            look={[-0.8, -0.3]}
            faceTurn={-0.3}
            breath={breathe(frame + 11, fps, 2.4)}
            armLeft={{ shoulder: 14 + 138 * greet, elbow: 12 }}
            armRight={{ shoulder: 14 + 132 * greet, elbow: 12 }}
          />
        </g>
      </Doorway>
      <Character
        {...soldier}
        view="back"
        edge="right"
        sweater={UNIFORM}
        lean={-2 * greet}
        breath={breathe(frame + 5, fps, 3.2)}
        armLeft={{ shoulder: 9 }}
        armRight={{ shoulder: 12 }}
      />
      <DuffelBag
        x={soldier.x + soldier.scale * HAND.x}
        y={soldier.y + soldier.scale * HAND.y + BAG_HANDLE * bag}
        scale={bag}
      />
    </SceneFrame>
  );
};

/** «Кто-то — в пустую квартиру.» He switches on a bare bulb: pale squares on the wall where pictures hung, nobody. */
export const EmptyFlatScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const on = ramp(t, at("в") - CUE, 0.14);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 44%">
      <Stage lightX={0.5} dim={0.6 - 0.3 * on} />
      {/* where the pictures used to hang */}
      <g opacity={0.1 + 0.16 * on} fill={palette.wallGlow}>
        <rect x={150} y={420} width={196} height={254} />
        <rect x={772} y={376} width={150} height={190} />
      </g>
      <Bulb x={540} y={0} length={300} on={on} reach={830} spread={470} />
      <CastShadow
        opacity={0.5 * on}
        points={[
          [470, FLOOR_Y + 8],
          [610, FLOOR_Y + 8],
          [700, FLOOR_Y + 330],
          [380, FLOOR_Y + 330],
        ]}
      />
      <Character
        x={540}
        y={648}
        scale={0.63}
        view="back"
        edge="right"
        sweater={UNIFORM}
        head={[0, 10]}
        breath={breathe(frame, fps, 4)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
      <DuffelBag x={812} y={FLOOR_Y + 14} scale={1.05} rotate={-3} />
    </SceneFrame>
  );
};

const ENTRANCE = { x: 610, y: FLOOR_Y + 4, scale: 1.12 } as const;
const ESCORT = { x: ENTRANCE.x, y: 734, scale: 0.5 } as const;

/** «А кто-то — в тот же подъезд, из которого уходил под конвоем.» He stands at the entrance; the day he was led out of it shows as a memory. */
export const EntranceScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const arrive = ramp(t, at("А") - 0.1, 0.4, easeInOut);
  const lamp = keys(t, [at("подъезд") - CUE, at("подъезд") + 0.3], [0.2, 1], easeInOut);
  const past = ramp(t, at("из") - CUE, 0.6, easeInOut);
  const guards = ramp(t, at("под") - CUE, 0.35);
  const sides = [-1, 1] as const;

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="54% 46%">
      <HouseWall floorY={FLOOR_Y + 4} lit={0.5} />
      <Entrance {...ENTRANCE} lamp={lamp} />
      {/* then: the same door, the same man, two policemen */}
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.3 * past} />
      <g opacity={0.72 * past}>
        <Character
          {...ESCORT}
          view="front"
          tone="shadow"
          edge="left"
          sweater={CONVICT}
          head={[0, 8]}
          armLeft={{ shoulder: 4, forearm: false }}
          armRight={{ shoulder: 4, forearm: false }}
        />
      </g>
      {sides.map((side) => {
        const guard = { x: ESCORT.x + side * 128, y: ESCORT.y - 12, scale: 0.52 };
        return (
          <g key={side} opacity={0.72 * guards}>
            <Character
              {...guard}
              view="front"
              expression="none"
              sweater={POLICE}
              armLeft={{ shoulder: side === 1 ? 26 : 6 }}
              armRight={{ shoulder: side === -1 ? 26 : 6 }}
            />
            <PoliceCap {...guard} />
          </g>
        );
      })}
      <g {...riseIn(arrive, 30)}>
        <Character
          x={236}
          y={684}
          scale={0.66}
          view="back"
          edge="right"
          sweater={CONVICT}
          breath={breathe(frame, fps, 4)}
          armLeft={{ shoulder: 8 }}
          armRight={{ shoulder: 8 }}
        />
      </g>
    </SceneFrame>
  );
};
