import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { safeId } from "../../art/shapes";
import { CalendarLeaf, Desk, Hourglass, Sheet } from "../../art/part1/power";
import { Bubble, Cross, TextBars } from "../../art/part1/primitives";
import { SuitFront } from "../../art/part1/state";
import { Helmet, SealMark, Smoke, StampTool, Tank } from "../../art/warend/front";
import { breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, Sky, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { at, CUE } from "../timing";

/**
 * Act 1, 0-8.5 s: the front falls silent, then the two ways the war does not
 * end here (a year, long talks) and the one it does: a single decree.
 */

const SUIT = { base: palette.mauveDeep, shade: palette.night } as const;

/** The "no" of the film: a dark-accent disc with a cross that lands on a prop. */
export const CrossBadge: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
  /** 0..1 arrival. */
  readonly p: number;
}> = ({ x, y, r, p }) => (
  <g opacity={p} transform={`translate(${x} ${y}) scale(${(1.35 - 0.35 * p).toFixed(3)})`}>
    <circle cx={-r * 0.08} cy={r * 0.1} r={r} fill={palette.inkDeep} />
    <circle r={r} fill={palette.accentDark} />
    <Cross x={0} y={0} size={r * 1.12} />
  </g>
);

const TRACERS = [0, 1, 2, 3, 4] as const;

/** «Что будет, если война закончится завтра?» The front at night: the fire stops, the gun comes down, tomorrow's leaf appears. */
export const HookScene: React.FC = () => {
  const t = useT();
  const id = useId();
  const sky = safeId(id, "hook-sky");
  const glow = safeId(id, "hook-glow");
  const ground = FLOOR_Y + 4;
  const over = ramp(t, at("закончится") - CUE, 0.8, easeInOut);
  const leaf = ramp(t, at("завтра") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.07 }} origin="46% 46%">
      <Sky time="night" groundY={ground} />
      {/* fires beyond the horizon: the glow stays above the ground line */}
      <defs>
        <clipPath id={sky}>
          <rect width={1080} height={ground} />
        </clipPath>
        <radialGradient id={glow} gradientUnits="userSpaceOnUse" cx={700} cy={ground} r={560} gradientTransform={`translate(0 ${ground * 0.56}) scale(1 0.44)`}>
          <stop offset={0} stopColor={palette.rimWarm} stopOpacity={0.62} />
          <stop offset={0.45} stopColor={palette.accentDeep} stopOpacity={0.4} />
          <stop offset={1} stopColor={palette.accentDeep} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={ground} fill={`url(#${glow})`} clipPath={`url(#${sky})`} opacity={1 - over} />
      {TRACERS.map((i) => {
        const u = (t * 0.85 + i * 0.23) % 1;
        return (
          <circle
            key={i}
            cx={330 + u * 720}
            cy={690 - u * 150 - Math.sin(u * Math.PI) * 190 + i * 34}
            r={6}
            fill={palette.creamWarm}
            opacity={Math.sin(u * Math.PI) * (1 - over)}
          />
        );
      })}
      <Smoke x={930} y={ground} scale={1.1} phase={t * 0.7} fade={0.75 * over} />
      <Smoke x={86} y={ground} scale={0.8} phase={t * 0.6 + 2} fade={0.75 * over} />
      <Tank x={410} y={ground + 8} scale={1.08} barrel={lerp(-15, 5, over)} />
      <Helmet x={846} y={ground + 14} scale={0.95} rotate={-9} />
      <g {...riseIn(leaf, 26)}>
        <CalendarLeaf
          x={806}
          y={500}
          scale={1.5}
          rotate={5}
          numeral="?"
          label="ЗАВТРА"
          band={palette.accentDark}
        />
      </g>
    </SceneFrame>
  );
};

/** «Не через год.» A year on the calendar, an hourglass, and the cross on «год». */
export const NotYearScene: React.FC = () => {
  const t = useT();
  const sand = keys(t, [at("Не") - 0.1, at("год") + 0.5], [0.1, 0.55]);
  const no = ramp(t, at("год") - CUE, 0.2);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="46% 40%">
      <Stage lightX={0.45} dim={0.2 * no} />
      <CalendarLeaf x={374} y={648} scale={2.05} rotate={-9} numeral="" label="" />
      <CalendarLeaf x={422} y={642} scale={2.05} rotate={5} numeral="" label="" />
      <CalendarLeaf x={400} y={640} scale={2.05} rotate={-2} numeral="1" label="ГОД" />
      <Hourglass x={858} y={560} scale={1.9} p={sand} />
      <CrossBadge x={596} y={850} r={112} p={no} />
    </SceneFrame>
  );
};

/** «Не после долгих переговоров.» Two delegates talk across a table; the cross lands on «переговоров». */
export const NotTalksScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const first = ramp(t, at("после") - CUE, 0.24);
  const second = ramp(t, at("долгих") - CUE, 0.24);
  const sand = keys(t, [at("Не", 2), at("переговоров") + 0.6], [0.2, 0.75]);
  const no = ramp(t, at("переговоров") + 0.14, 0.2);
  const seats = [
    { x: 262, y: 590, scale: 0.92 },
    { x: 818, y: 590, scale: 0.92 },
  ] as const;

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.2 * no} />
      {seats.map((seat, i) => (
        <g key={seat.x}>
          <Character
            {...seat}
            view="front"
            expression="neutral"
            look={[i === 0 ? 0.8 : -0.8, 0]}
            faceTurn={i === 0 ? 0.5 : -0.5}
            sweater={SUIT}
            legs={false}
            armLeft={{ shoulder: 6 }}
            armRight={{ shoulder: 6 }}
            breath={breathe(frame + i * 31, fps)}
          />
          <SuitFront {...seat} />
        </g>
      ))}
      <Desk x={540} y={884} width={960} height={250} />
      <Hourglass x={540} y={794} scale={0.95} p={sand} />
      <g {...riseIn(first, 20)}>
        <Bubble x={356} y={342} width={300} height={150} tail={[-70, 128]}>
          <TextBars x={-104} y={-38} widths={[208, 170, 120]} height={14} gap={16} />
        </Bubble>
      </g>
      <g {...riseIn(second, 20)}>
        <Bubble x={738} y={300} width={300} height={150} tail={[70, 128]}>
          <TextBars x={-104} y={-38} widths={[190, 208, 96]} height={14} gap={16} />
        </Bubble>
      </g>
      <CrossBadge x={540} y={560} r={128} p={no} />
    </SceneFrame>
  );
};

const DECREE = { x: 520, y: 650, scale: 2.3 } as const;
/** Where the seal lands: the lower left of the sheet. */
const SEAL = { x: DECREE.x - 118, y: DECREE.y + 216 } as const;

/** «А внезапно. Одним указом.» The decree drops in; the stamp comes down on «указом». */
export const DecreeScene: React.FC = () => {
  const t = useT();
  const drop = ramp(t, at("внезапно") - CUE, 0.2);
  const hit = at("указом") + 0.04;
  const press = keys(t, [at("Одним") - 0.12, hit, hit + 0.16, hit + 0.56], [0, 1, 1, 0], easeInOut);
  const shown = keys(t, [at("Одним") - 0.12, at("Одним") + 0.06], [0, 1]);
  const printed = t >= hit ? 1 : 0;

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="48% 44%">
      <Stage lightX={0.5} />
      <g
        opacity={drop}
        transform={`translate(0 ${((1 - drop) * -70).toFixed(2)}) rotate(${lerp(-9, -3, drop).toFixed(2)} ${DECREE.x} ${DECREE.y})`}
      >
        <Sheet {...DECREE} title="УКАЗ" seal={false} />
        <g opacity={printed}>
          <SealMark {...SEAL} scale={1.18} />
        </g>
      </g>
      <g opacity={shown}>
        <StampTool
          x={lerp(SEAL.x + 150, SEAL.x, press)}
          y={lerp(SEAL.y - 330, SEAL.y + 6, press)}
          scale={1.5}
          rotate={lerp(16, -3, press)}
        />
      </g>
    </SceneFrame>
  );
};
