import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { CalendarLeaf } from "../../art/part1/power";
import { Moon } from "../../art/part1/state";
import {
  Bystander,
  CARRIAGE,
  CarriageSide,
  CarriageWindow,
  CellBars,
  Rail,
  Station,
  Train,
} from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Sky, Stage, StageFront } from "../../part1/Stage";
import { palette } from "../../theme";
import { at, CUE } from "../timing";

/**
 * Act 3, 15.3-25.4 s: the third day. The station overflows, trains follow
 * one another, and in the windows are not only the ones who were awaited.
 */

/** Uniform of the returning soldiers: muted, never the hero's orange. */
export const UNIFORM = { base: palette.stone, shade: palette.metalLight } as const;
/** The ones nobody waited for. */
export const CONVICT = { base: palette.mauveDeep, shade: palette.night } as const;

const DAYS = [
  { numeral: "1", x: 296, y: 470, rotate: -5 },
  { numeral: "2", x: 540, y: 624, rotate: 3 },
  { numeral: "3", x: 784, y: 778, rotate: -3 },
] as const;

/** «Но уже на третий день» Three leaves of the calendar; the third arrives on «третий». */
export const DayThreeScene: React.FC = () => {
  const t = useT();
  const shown = [
    ramp(t, at("Но") - 0.14, 0.22),
    ramp(t, at("уже") - CUE, 0.22),
    ramp(t, at("третий") - CUE, 0.24),
  ];

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} />
      {DAYS.map((day, i) => (
        <g key={day.numeral} {...riseIn(shown[i], 24)}>
          <CalendarLeaf
            x={day.x}
            y={day.y}
            scale={1.36}
            rotate={day.rotate}
            numeral={day.numeral}
            label="ДЕНЬ"
            band={i === 2 ? palette.accentDark : palette.glassDeep}
          />
        </g>
      ))}
    </SceneFrame>
  );
};

const CROWD_ROWS = 4;
const CROWD_PER_ROW = 11;

/** «вокзалы перестают справляться.» The square in front of the station fills up row by row. */
export const StationScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const fill = keys(t, [at("вокзалы") - 0.1, at("справляться") + 0.6], [0.2, 1.05], easeInOut);
  const square = ground - 246;

  return (
    <SceneFrame from={{ scale: 1.02 }} to={{ scale: 1.07 }} origin="50% 44%">
      <Sky time="dawn" groundY={ground} />
      <Station x={540} y={square} hour={6} minute={40} />
      <rect y={square} width={FRAME.width} height={ground - square + 40} fill={palette.shadow} />
      {Array.from({ length: CROWD_ROWS * CROWD_PER_ROW }, (_, n) => {
        const row = Math.floor(n / CROWD_PER_ROW);
        const col = n % CROWD_PER_ROW;
        // the square fills from the doors outwards: back rows and the middle first
        const order = row * 0.2 + Math.abs(col - 5) * 0.035 + ((n * 37) % 10) * 0.012;
        const shown = ramp(fill, order, 0.12);
        return (
          <g key={n} {...riseIn(shown, 14)}>
            <Bystander
              x={col * 108 + (row % 2) * 54 - 26 + ((n * 13) % 7) * 3}
              y={square + 8 + row * 60 + ((n * 7) % 5) * 3}
              scale={1 + row * 0.1}
              tone={n * 3 + row}
            />
          </g>
        );
      })}
      {/* the front rows end at the dark foreground, clear of the captions */}
      <StageFront floorY={ground + 26} />
    </SceneFrame>
  );
};

const STARS: readonly (readonly [number, number, number])[] = [
  [110, 300, 4],
  [372, 262, 3],
  [612, 340, 4],
  [948, 286, 3],
  [786, 452, 3],
  [86, 478, 3],
];

/** «Поезда идут один за другим.» Three lines, three trains, each entering on its word. */
export const TrainsScene: React.FC = () => {
  const t = useT();
  const start = at("Поезда") - 0.1;
  const far = 420 + (t - start) * 250;
  const middle = 1180 - (t - (at("идут") - 0.2)) * 560;
  const near = -140 + (t - (at("один") - 0.1)) * 1050;

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 46%">
      <Sky time="night" groundY={604} />
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={palette.cream} opacity={0.55 + 0.3 * Math.sin(t * 1.7 + i * 1.9)} />
      ))}
      <Moon x={836} y={330} scale={1.05} />
      <Rail y={600} bed={20} />
      <Train x={far} y={596} scale={0.62} cars={4} />
      <rect y={620} width={FRAME.width} height={FRAME.height - 620} fill={palette.shadow} />
      <rect y={620} width={FRAME.width} height={FRAME.height - 620} fill={palette.night} opacity={0.45} />
      <Rail y={836} bed={30} />
      <Train x={middle} y={830} scale={0.94} cars={4} flip />
      <rect y={866} width={FRAME.width} height={FRAME.height - 866} fill={palette.night} opacity={0.5} />
      <Rail y={1116} bed={40} />
      <Train x={near} y={1108} scale={1.32} cars={4} />
    </SceneFrame>
  );
};

const [WINDOW_A, WINDOW_B, WINDOW_C] = CARRIAGE.windows;

const centre = (w: { readonly x: number; readonly y: number; readonly width: number; readonly height: number }) => ({
  x: w.x + w.width / 2,
  y: w.y + w.height * 0.5,
});

/** «В них — не только те, кого ждали.» Two lit windows with soldiers waving home; the third window stays dark. */
export const AwaitedScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const other = ramp(t, at("не") - CUE, 0.5, easeInOut);
  const wave = ramp(t, at("кого") - CUE, 0.3, easeInOut);
  const swing = Math.sin((t - at("кого")) * 9) * 12 * wave;

  return (
    <SceneFrame from={{ scale: 1.02, x: 16 }} to={{ scale: 1.06, x: -22 }} origin="56% 44%">
      <Stage lightX={0.5} dim={0.3} />
      <CarriageSide floorY={FLOOR_Y} />
      {[WINDOW_A, WINDOW_B].map((w, i) => (
        <CarriageWindow key={w.x} {...w} light={1}>
          <Character
            x={centre(w).x}
            y={centre(w).y + 6}
            scale={0.66}
            view="front"
            expression="happy"
            sweater={UNIFORM}
            legs={false}
            look={[i === 0 ? 0.3 : -0.2, 0.2]}
            breath={breathe(frame + i * 17, fps, 3)}
            armLeft={i === 0 ? { shoulder: 8 } : { shoulder: 8 + 140 * wave + swing, elbow: 12 }}
            armRight={i === 0 ? { shoulder: 8 + 140 * wave - swing, elbow: 12 } : { shoulder: 8 }}
          />
        </CarriageWindow>
      ))}
      <CarriageWindow {...WINDOW_C} light={0.06}>
        <g opacity={0.25 + 0.75 * other}>
          <Character
            x={centre(WINDOW_C).x}
            y={centre(WINDOW_C).y + 6}
            scale={0.66}
            view="front"
            tone="shadow"
            edge="left"
            sweater={CONVICT}
            legs={false}
          />
        </g>
      </CarriageWindow>
      <StageFront floorY={FLOOR_Y + 40} />
    </SceneFrame>
  );
};

/** Places the third window of the carriage in the middle of the frame, enlarged. */
const CLOSE = 2.05;
const closeUp = `translate(540 650) scale(${CLOSE}) translate(${-centre(WINDOW_C).x} ${-centre(WINDOW_C).y})`;

/** «В них — те, кого ещё вчера держали за решёткой.» The dark window up close; its light goes cold and the bars come down. */
export const BarsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cold = ramp(t, at("вчера") - CUE, 0.5, easeInOut);
  const drop = ramp(t, at("держали") + 0.08, 0.5, easeInOut);
  const figure = { x: centre(WINDOW_C).x, y: centre(WINDOW_C).y + 4, scale: 0.7 };

  return (
    <SceneFrame from={{ scale: 1 }} to={{ scale: 1.07 }} origin="50% 36%">
      <Stage lightX={0.5} dim={0.3} />
      <g transform={closeUp}>
        <CarriageSide floorY={FLOOR_Y} />
        <CarriageWindow {...WINDOW_C} light={lerp(0.46, 0.05, cold)}>
          <Character
            {...figure}
            view="front"
            tone="shadow"
            edge="left"
            sweater={CONVICT}
            legs={false}
            breath={breathe(frame, fps, 4)}
          />
          <CellBars {...WINDOW_C} drop={drop} />
        </CarriageWindow>
      </g>
    </SceneFrame>
  );
};
