import React, { useId } from "react";
import { FONT, palette } from "../../theme";
import { mix, polygon, safeId, type Point } from "../shapes";

/**
 * Props of the market: the trading screen with its candles and curve, the
 * exchange kiosk, the pause sign, and the dominoes of an economy with their
 * icons. Pure SVG; origin at the centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export type Candle = {
  /** Open and close, 0..1 of the screen height (0 = bottom). */
  readonly o: number;
  readonly c: number;
};

/** A calm market that falls off a cliff at the end. */
export const CRASH_CANDLES: readonly Candle[] = [
  { o: 0.62, c: 0.68 },
  { o: 0.68, c: 0.64 },
  { o: 0.64, c: 0.72 },
  { o: 0.72, c: 0.7 },
  { o: 0.7, c: 0.78 },
  { o: 0.78, c: 0.74 },
  { o: 0.74, c: 0.8 },
  { o: 0.8, c: 0.58 },
  { o: 0.58, c: 0.36 },
  { o: 0.36, c: 0.12 },
];

export type TradingScreenProps = Placed & {
  readonly width?: number;
  readonly height?: number;
  readonly candles?: readonly Candle[];
  /** How many candles are drawn; fractional values grow the last one. */
  readonly shown?: number;
  /** 0..1, greys the screen out: trading is halted. */
  readonly frozen?: number;
  readonly title?: string;
  /** Drawn over the chart, in the units of the screen. */
  readonly children?: React.ReactNode;
};

/** Trading screen: dark panel, grid, ticker bar and candles. Rising candles are cold, falling ones dark accent. */
export const TradingScreen: React.FC<TradingScreenProps> = ({
  width = 820,
  height = 620,
  candles = CRASH_CANDLES,
  shown = candles.length,
  frozen = 0,
  title = "БИРЖА",
  children,
  ...at
}) => {
  const w = width;
  const h = height;
  const padX = 46;
  const top = -h / 2 + 96;
  const chartH = h - 96 - 48;
  const step = (w - padX * 2) / candles.length;
  const y = (v: number) => top + chartH * (1 - v);
  return (
    <g transform={place(at)}>
      <rect x={-w / 2 - 10} y={-h / 2 + 10} width={w} height={h} rx={28} fill={palette.creamWarm} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={palette.panel} />
      {/* ticker bar */}
      <text
        x={-w / 2 + padX}
        y={-h / 2 + 50}
        fontFamily={FONT.display}
        fontWeight={800}
        fontSize={38}
        letterSpacing={4}
        dominantBaseline="central"
        fill={palette.cream}
      >
        {title}
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${w / 2 - padX - 300 + i * 104} ${-h / 2 + 50})`}>
          <polygon
            points={i === 1 ? "0,-10 22,-10 11,10" : "0,10 22,10 11,-10"}
            fill={i === 1 ? palette.accentDark : palette.glassGlow}
          />
          <rect x={30} y={-7} width={52} height={14} rx={7} fill={palette.metalLight} />
        </g>
      ))}
      <rect x={-w / 2 + padX} y={-h / 2 + 84} width={w - padX * 2} height={3} fill={palette.metalLight} />
      {/* grid */}
      {[0.25, 0.5, 0.75].map((v) => (
        <rect key={v} x={-w / 2 + padX} y={y(v)} width={w - padX * 2} height={2} fill={palette.metalLight} opacity={0.6} />
      ))}
      {/* candles */}
      {candles.map((candle, i) => {
        const part = clamp01(shown - i);
        if (part <= 0) {
          return null;
        }
        const close = candle.o + (candle.c - candle.o) * part;
        const up = close >= candle.o;
        const hi = Math.max(candle.o, close) + 0.035;
        const lo = Math.min(candle.o, close) - 0.035;
        const cx = -w / 2 + padX + step * (i + 0.5);
        const fill = mix(up ? palette.glassGlow : palette.accentDark, palette.mauve, frozen * 0.75);
        return (
          <g key={i} fill={fill}>
            <rect x={cx - 3} y={y(hi)} width={6} height={y(lo) - y(hi)} />
            <rect
              x={cx - step * 0.3}
              y={y(Math.max(candle.o, close))}
              width={step * 0.6}
              height={Math.max(8, Math.abs(y(candle.o) - y(close)))}
              rx={4}
            />
          </g>
        );
      })}
      {children}
    </g>
  );
};

/** Two bars on a dark-accent disc: trading is paused. Radius 110 units. */
export const PauseBadge: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <circle cx={-9} cy={11} r={110} fill={palette.inkDeep} />
    <circle r={110} fill={palette.accentDark} />
    <rect x={-48} y={-54} width={34} height={108} rx={8} fill={palette.cream} />
    <rect x={14} y={-54} width={34} height={108} rx={8} fill={palette.cream} />
  </g>
);

export type CurveProps = {
  /** Points of the curve in parent units, left to right. */
  readonly points: readonly Point[];
  /** 0..1, how much of the curve is drawn. */
  readonly p?: number;
  readonly thickness?: number;
  readonly fill?: string;
  /** Y of the bottom edge when the area under the curve is filled. */
  readonly baseline?: number;
  readonly area?: string;
};

/** Curve of a chart as a filled band (the style has no strokes), optionally with the area under it. */
export const Curve: React.FC<CurveProps> = ({
  points,
  p = 1,
  thickness = 12,
  fill = palette.cream,
  baseline,
  area = palette.glassDeep,
}) => {
  const id = useId();
  const clip = safeId(id, "curve");
  const first = points[0][0];
  const last = points[points.length - 1][0];
  // the band is offset along the normals, so a steep stretch is as thick as a flat one
  const half = thickness / 2;
  const normals = points.map((_, i): Point => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
  });
  const side = (sign: 1 | -1) =>
    points.map(([x, y], i): Point => [x + normals[i][0] * half * sign, y + normals[i][1] * half * sign]);
  const band: Point[] = [...side(-1), ...side(1).reverse()];
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={first - thickness} y={-4000} width={(last - first + thickness * 2) * clamp01(p)} height={8000} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {baseline === undefined ? null : (
          <polygon
            points={polygon([...points, [last, baseline], [first, baseline]])}
            fill={area}
            opacity={0.55}
          />
        )}
        <polygon points={polygon(band)} fill={fill} />
      </g>
    </g>
  );
};

/**
 * Exchange kiosk. Origin: base centre; 620 x 900 units. Children are the
 * rate board, drawn with their origin at the centre of the board area (0, -610).
 */
export const ExchangeKiosk: React.FC<
  Placed & {
    /** 0..1, light in the teller's window. */
    readonly lit?: number;
    readonly children?: React.ReactNode;
  }
> = ({ lit = 1, children, ...at }) => (
  <g transform={place(at)}>
    <rect x={-322} y={-888} width={620} height={900} fill={palette.inkDeep} opacity={0.5} />
    <rect x={-310} y={-900} width={620} height={900} fill={palette.mauveDeep} />
    <rect x={262} y={-900} width={48} height={900} fill={palette.night} opacity={0.55} />
    <rect x={-326} y={-916} width={652} height={22} fill={palette.mauve} />
    <g transform="translate(0 -610)">{children}</g>
    {/* teller's window */}
    <rect x={-236} y={-404} width={420} height={270} rx={10} fill={palette.metal} />
    <rect x={-222} y={-390} width={392} height={242} rx={6} fill={mix(palette.night, palette.creamWarm, 0.25 + 0.75 * lit)} />
    <rect x={-102} y={-250} width={150} height={104} rx={44} fill={palette.inkShade} />
    <circle cx={-26} cy={-284} r={46} fill={palette.ink} />
    <polygon points="20,-390 96,-390 -30,-148 -106,-148" fill={palette.cream} opacity={0.1} />
    <rect x={-70} y={-170} width={92} height={22} rx={8} fill={palette.metal} />
    <rect x={-258} y={-140} width={464} height={24} rx={6} fill={palette.metalLight} />
    <rect x={-258} y={-140} width={464} height={8} rx={4} fill={palette.mauve} />
    <rect x={-310} y={-22} width={620} height={22} fill={palette.night} opacity={0.5} />
  </g>
);

const FALL = 68;

/**
 * Domino seen from the side, falling to the right, with a round sign that
 * says what it stands for. Origin: its base centre; the slab is 52 x 270
 * units. `fall` 0 = upright, 1 = lying on the next one (`flat` lays it on the
 * ground). Children are the icon on the sign.
 */
export const Domino: React.FC<
  Placed & { readonly fall?: number; readonly flat?: boolean; readonly children?: React.ReactNode }
> = ({ fall = 0, flat = false, children, ...at }) => (
  <g transform={place(at)}>
    <g transform={`rotate(${(fall * (flat ? 90 : FALL)).toFixed(2)} 26 0)`}>
      <rect x={-32} y={-262} width={52} height={270} rx={10} fill={palette.inkDeep} opacity={0.6} />
      <rect x={-26} y={-270} width={52} height={270} rx={10} fill={palette.porcelainDeep} />
      <rect x={-26} y={-270} width={34} height={270} rx={10} fill={palette.porcelainLight} />
      <rect x={-26} y={-270} width={52} height={14} rx={7} fill={palette.cream} opacity={0.6} />
      <circle cx={-6} cy={-176} r={58} fill={palette.inkDeep} />
      <circle cx={0} cy={-182} r={58} fill={palette.porcelainLight} />
      <g transform="translate(0 -182)">{children}</g>
    </g>
  </g>
);

/** Icons of the dominoes: flat ink glyphs about 80 units wide. Origin: centre. */
export const BankIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)} fill={palette.ink}>
    <polygon points="-40,-14 0,-44 40,-14" />
    {[-34, -15, 5, 24].map((x) => (
      <rect key={x} x={x} y={-8} width={10} height={36} />
    ))}
    <rect x={-40} y={32} width={80} height={10} />
  </g>
);

export const FactoryIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)} fill={palette.ink}>
    <rect x={-40} y={-44} width={16} height={86} />
    <polygon points="-24,42 -24,-6 4,10 4,-6 32,10 32,-6 42,0 42,42" />
    <circle cx={-22} cy={-58} r={9} opacity={0.6} />
    <circle cx={-6} cy={-68} r={7} opacity={0.4} />
  </g>
);

export const ShopIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)} fill={palette.ink}>
    <polygon points="-44,-18 -34,-44 34,-44 44,-18" />
    <rect x={-36} y={-12} width={72} height={54} />
    <rect x={-22} y={0} width={20} height={42} fill={palette.porcelainLight} />
    <rect x={6} y={0} width={22} height={20} fill={palette.porcelainLight} />
  </g>
);

export const HouseIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)} fill={palette.ink}>
    <polygon points="-46,-4 0,-46 46,-4" />
    <rect x={-34} y={-4} width={68} height={46} />
    <rect x={-10} y={10} width={20} height={32} fill={palette.porcelainLight} />
  </g>
);

export const WorkerIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)} fill={palette.ink}>
    <circle cy={-24} r={20} />
    <path d="M-36 42L-32 14Q-30 2 -14 2L14 2Q30 2 32 14L36 42Z" />
  </g>
);

/** Exclamation mark on a dark-accent disc: alarm over a crowd. Radius 44 units. */
export const AlarmBadge: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <circle cx={-4} cy={5} r={44} fill={palette.inkDeep} />
    <circle r={44} fill={palette.accentDark} />
    <rect x={-7} y={-26} width={14} height={32} rx={6} fill={palette.cream} />
    <circle cy={20} r={8} fill={palette.cream} />
  </g>
);
