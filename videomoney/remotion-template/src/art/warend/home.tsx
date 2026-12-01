import React, { useId } from "react";
import { palette } from "../../theme";
import { mix, roundedPath, safeId } from "../shapes";
import { BIG_PHONE } from "../part1/daily";
import { Check, Cross, Plate } from "../part1/primitives";

/**
 * Props of the home front: the city at night, the panel house and its
 * entrance, the flat door, tears, fireworks and the incoming call. Pure SVG;
 * origin at the base centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed) =>
  `translate(${x} ${y}) scale(${scale})`;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Stable 0..1 number per window, so windows light up in a fixed scattered order. */
const scatter = (a: number, b: number) => {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const SKYLINE = [
  { x: -14, width: 236, height: 520, fill: palette.mauveDeep, cols: 4, rows: 7 },
  { x: 250, width: 276, height: 770, fill: palette.glassDeep, cols: 5, rows: 11 },
  { x: 552, width: 214, height: 430, fill: palette.mauveDeep, cols: 3, rows: 6 },
  { x: 790, width: 304, height: 630, fill: palette.glassDeep, cols: 5, rows: 9 },
] as const;

/** City blocks whose windows come on one by one as `lit` goes from 0 to 1. */
export const LitBlocks: React.FC<{ readonly baseY: number; readonly lit?: number }> = ({
  baseY,
  lit = 1,
}) => (
  <g>
    {SKYLINE.map((block, b) => {
      const pad = 26;
      const cellW = (block.width - pad * 2) / block.cols;
      const cellH = Math.min(62, (block.height - pad * 2) / block.rows);
      return (
        <g key={block.x} transform={`translate(${block.x} ${baseY - block.height})`}>
          <rect width={block.width} height={block.height} fill={block.fill} />
          <rect x={block.width - 34} width={34} height={block.height} fill={palette.night} opacity={0.55} />
          <rect width={block.width} height={12} fill={palette.mauve} opacity={0.6} />
          {Array.from({ length: block.cols * block.rows }, (_, i) => {
            const on = clamp01((0.1 + lit * 0.66 - scatter(i + 1, b + 1)) * 9);
            return (
              <g key={i} transform={`translate(${pad + (i % block.cols) * cellW + cellW * 0.16} ${pad + Math.floor(i / block.cols) * cellH + cellH * 0.18})`}>
                <rect width={cellW * 0.68} height={cellH * 0.64} rx={3} fill={palette.night} opacity={0.8} />
                <rect width={cellW * 0.68} height={cellH * 0.64} rx={3} fill={palette.creamWarm} opacity={on} />
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

/** Firework: a ring of dots that opens and fades as `p` goes from 0 to 1. Origin: centre. */
export const Firework: React.FC<
  Placed & { readonly p: number; readonly radius?: number; readonly fill?: string }
> = ({ p, radius = 150, fill = palette.creamWarm, ...at }) => {
  if (p <= 0 || p >= 1) {
    return null;
  }
  const spread = 1 - Math.pow(1 - p, 3);
  const opacity = clamp01(p * 8) * clamp01((1 - p) * 2.2);
  return (
    <g transform={place(at)} opacity={opacity}>
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        return (
          <g key={k} fill={fill}>
            <circle cx={dx * radius * spread} cy={dy * radius * spread + 26 * p * p} r={7} />
            <circle cx={dx * radius * spread * 0.62} cy={dy * radius * spread * 0.62 + 16 * p * p} r={4} opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
};

/** Tear drop. Origin: its centre; about 18 x 26 units. */
export const Tear: React.FC<Placed & { readonly fill?: string; readonly opacity?: number }> = ({
  fill = palette.glassGlow,
  opacity = 1,
  ...at
}) => (
  <path
    transform={place(at)}
    d="M0 -14Q11 2 7 8Q0 16 -7 8Q-11 2 0 -14Z"
    fill={fill}
    opacity={opacity}
  />
);

export const PANEL_HOUSE = {
  width: 780,
  height: 830,
  cols: 6,
  rows: 7,
  pad: 44,
  cellH: 88,
} as const;

/** Centre of a window of the panel house, relative to its origin. */
export const panelWindow = (col: number, row: number): readonly [number, number] => {
  const { width, height, cols, pad, cellH } = PANEL_HOUSE;
  const cellW = (width - pad * 2) / cols;
  return [-width / 2 + pad + (col + 0.5) * cellW, -height + pad + (row + 0.5) * cellH];
};

/**
 * Nine-storey panel house with its entrance. 780 x 830 units.
 * `lit` lights more windows, `door` 0..1 opens the entrance onto a lit stairwell.
 */
export const PanelHouse: React.FC<
  Placed & {
    readonly lit?: number;
    readonly door?: number;
    /** Window (col, row) where the hero stands and looks down. */
    readonly watcher?: readonly [number, number];
  }
> = ({ lit = 0, door = 0, watcher, ...at }) => {
  const { width, height, cols, rows, pad, cellH } = PANEL_HOUSE;
  const cellW = (width - pad * 2) / cols;
  return (
    <g transform={place(at)}>
      <rect x={-width / 2} y={-height} width={width} height={height} fill={palette.glassDeep} />
      <rect x={width / 2 - 40} y={-height} width={40} height={height} fill={palette.night} opacity={0.55} />
      <rect x={-width / 2 - 12} y={-height - 16} width={width + 24} height={22} fill={palette.mauve} />
      {Array.from({ length: rows + 1 }, (_, r) => (
        <rect key={r} x={-width / 2} y={-height + pad - 8 + r * cellH} width={width} height={5} fill={palette.night} opacity={0.28} />
      ))}
      {Array.from({ length: cols * rows }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const [cx, cy] = panelWindow(col, row);
        const mine = watcher !== undefined && watcher[0] === col && watcher[1] === row;
        const on = mine ? 1 : clamp01((0.14 + lit * 0.5 - scatter(i + 3, 7)) * 9);
        const w = cellW * 0.6;
        const h = cellH * 0.6;
        return (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={palette.night} opacity={0.85} />
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={palette.creamWarm} opacity={on} />
            {mine ? (
              <g>
                <path d={`M-17 ${h / 2}L-15 4Q-14 -3 0 -3Q14 -3 15 4L17 ${h / 2}Z`} fill={palette.accent} />
                <circle cy={-11} r={11} fill={palette.ink} />
              </g>
            ) : null}
          </g>
        );
      })}
      {/* ground floor and the entrance */}
      <rect x={-width / 2} y={-170} width={width} height={170} fill={palette.mauveDeep} />
      <rect x={width / 2 - 40} y={-170} width={40} height={170} fill={palette.night} opacity={0.55} />
      <circle cx={0} cy={-196} r={90} fill={palette.creamWarm} opacity={0.12 + 0.1 * door} />
      <rect x={-84} y={-150} width={168} height={150} fill={palette.frameDeep} />
      <rect x={-70} y={-138} width={140} height={138} fill={mix(palette.metal, palette.creamWarm, door)} />
      <rect x={-70} y={-138} width={140 * (1 - door * 0.82)} height={138} fill={palette.frame} />
      <rect x={-70} y={-138} width={Math.max(0, 140 * (1 - door * 0.82) - 12)} height={138} fill={palette.frameShade} />
      <rect x={-128} y={-176} width={256} height={20} rx={4} fill={palette.metal} />
      <rect x={-128} y={-176} width={256} height={6} rx={3} fill={palette.metalLight} />
      <rect x={-16} y={-198} width={32} height={14} rx={6} fill={palette.creamWarm} />
      <polygon
        points="-70,0 70,0 190,150 -150,150"
        fill={palette.creamWarm}
        opacity={0.16 * door}
      />
    </g>
  );
};

/** Door of a flat on a landing. 440 x 880 units. `peep` 0..1 lights the peephole. */
export const FlatDoor: React.FC<
  Placed & { readonly peep?: number; readonly number?: string }
> = ({ peep = 0, number = "47", ...at }) => (
  <g transform={place(at)}>
    <rect x={-228} y={-872} width={440} height={880} fill={palette.inkDeep} opacity={0.6} />
    <rect x={-220} y={-880} width={440} height={880} fill={palette.frameDeep} />
    <rect x={-190} y={-852} width={380} height={852} fill={palette.frame} />
    <rect x={-150} y={-806} width={300} height={300} rx={10} fill={palette.frameShade} />
    <rect x={-150} y={-390} width={300} height={330} rx={10} fill={palette.frameShade} />
    <Plate x={0} y={-656} text={number} size={50} width={150} />
    <circle cx={0} cy={-448} r={24} fill={palette.metal} />
    <circle cx={0} cy={-448} r={11} fill={mix(palette.inkDeep, palette.creamWarm, peep)} />
    <circle cx={0} cy={-448} r={70} fill={palette.creamWarm} opacity={0.14 * peep} />
    <rect x={118} y={-452} width={52} height={18} rx={9} fill={palette.rim} />
    <circle cx={128} cy={-443} r={17} fill={palette.rim} />
    <polygon points="-170,6 170,6 206,54 -206,54" fill={palette.mauveDeep} />
    <polygon points="-170,6 170,6 176,16 -176,16" fill={palette.mauve} />
  </g>
);

/** Incoming call on the hero's phone (inside <PhoneBig>): caller, name and two buttons. */
export const IncomingCall: React.FC<{
  readonly name: string;
  /** Seconds, drives the rings around the picture. */
  readonly time: number;
}> = ({ name, time }) => {
  const id = useId();
  const clip = safeId(id, "caller");
  const cx = BIG_PHONE.x + BIG_PHONE.width / 2;
  const cy = 600;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <circle cx={cx} cy={cy} r={124} />
        </clipPath>
      </defs>
      {[0, 1, 2].map((k) => {
        const phase = (time * 0.9 + k / 3) % 1;
        return (
          <circle
            key={k}
            cx={cx}
            cy={cy}
            r={130 + phase * 150}
            fill={palette.glassLight}
            opacity={0.22 * (1 - phase)}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={124} fill={palette.glass} />
      <g clipPath={`url(#${clip})`}>
        <path
          d={roundedPath([
            [cx - 96, cy + 130],
            [cx - 84, cy + 34, 40],
            [cx + 84, cy + 34, 40],
            [cx + 96, cy + 130],
          ])}
          fill={palette.mauve}
        />
        <circle cx={cx} cy={cy - 26} r={52} fill={palette.ink} />
      </g>
      <Plate x={cx} y={826} text={name} size={56} />
      <g transform={`translate(${cx - 150} 1010)`}>
        <circle cx={-5} cy={6} r={62} fill={palette.inkDeep} />
        <circle r={62} fill={palette.accentDark} />
        <Cross x={0} y={0} size={62} />
      </g>
      <g transform={`translate(${cx + 150} 1010)`}>
        <circle cx={-5} cy={6} r={62} fill={palette.inkDeep} />
        <circle r={62} fill={palette.glassLight} />
        <Check x={0} y={2} size={76} fill={palette.ink} />
      </g>
    </g>
  );
};

/** Message icon «he is alive»: a soldier's head and shoulders. Origin: centre; about 120 x 120 units. */
export const SoldierIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <path
      d={roundedPath([
        [-52, 58],
        [-44, 0, 26],
        [44, 0, 26],
        [52, 58],
      ])}
      fill={palette.stone}
    />
    <circle cy={-22} r={29} fill={palette.ink} />
    <path d="M-33 -26Q-33 -60 0 -60Q33 -60 33 -26Z" fill={palette.stone} />
    <rect x={-38} y={-32} width={76} height={10} rx={5} fill={palette.metalLight} />
  </g>
);

/** Message icon «he is on his way»: a train head-on, on its rails. Origin: centre; about 120 x 130 units. */
export const TrainIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <polygon points="-30,36 -18,36 -44,66 -60,66" fill={palette.ink} />
    <polygon points="30,36 18,36 44,66 60,66" fill={palette.ink} />
    <rect x={-46} y={-60} width={92} height={102} rx={20} fill={palette.glassDeep} />
    <rect x={-34} y={-46} width={68} height={40} rx={9} fill={palette.creamWarm} />
    <rect x={-46} y={4} width={92} height={11} fill={palette.accentDark} />
    <circle cx={-25} cy={27} r={7} fill={palette.cream} />
    <circle cx={25} cy={27} r={7} fill={palette.cream} />
  </g>
);
