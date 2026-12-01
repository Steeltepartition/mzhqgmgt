import React, { useId } from "react";
import { palette } from "../../theme";
import { mix, roundedPath, safeId } from "../shapes";
import { Plate } from "../part1/primitives";

/**
 * Props of the railway: the station, trains, the side of a carriage with its
 * windows, the bars of a cell and the platform lamp. Pure SVG; origin at the
 * base centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed) =>
  `translate(${x} ${y}) scale(${scale})`;

/** Railway station with a clock over the entrance. About 900 x 620 units. */
export const Station: React.FC<
  Placed & {
    /** 0..1, light in the windows and the entrance. */
    readonly lit?: number;
    readonly hour?: number;
    readonly minute?: number;
  }
> = ({ lit = 1, hour = 9, minute = 0, ...at }) => (
  <g transform={place(at)}>
    <rect x={-430} y={-330} width={860} height={330} fill={palette.mauveDeep} />
    <rect x={396} y={-330} width={34} height={330} fill={palette.night} opacity={0.55} />
    <rect x={-446} y={-346} width={892} height={22} fill={palette.mauve} />
    {[-374, -288, -202, 202, 288, 374].map((x) => (
      <path
        key={x}
        d={`M${x - 30} -40L${x - 30} -196Q${x - 30} -226 ${x} -226Q${x + 30} -226 ${x + 30} -196L${x + 30} -40Z`}
        fill={mix(palette.night, palette.creamWarm, 0.25 + 0.75 * lit)}
      />
    ))}
    <polygon points="-150,-524 0,-606 150,-524" fill={palette.frame} />
    <rect x={-130} y={-524} width={260} height={524} fill={palette.glassDeep} />
    <rect x={98} y={-524} width={32} height={524} fill={palette.night} opacity={0.5} />
    <rect x={-146} y={-538} width={292} height={22} fill={palette.glass} />
    <circle cx={-5} cy={-420} r={64} fill={palette.inkDeep} />
    <circle cx={0} cy={-426} r={64} fill={palette.porcelainLight} />
    <g transform="translate(0 -426)" fill={palette.ink}>
      <rect x={-5} y={-36} width={10} height={40} rx={5} transform={`rotate(${hour * 30 + minute / 2})`} />
      <rect x={-4} y={-52} width={8} height={56} rx={4} transform={`rotate(${minute * 6})`} />
      <circle r={8} />
    </g>
    <path
      d="M-78 0L-78 -150Q-78 -228 0 -228Q78 -228 78 -150L78 0Z"
      fill={mix(palette.night, palette.creamWarm, 0.3 + 0.7 * lit)}
    />
    <rect x={-5} y={-228} width={10} height={228} fill={palette.glassDeep} />
    <rect x={-190} y={-16} width={380} height={16} fill={palette.mauve} />
    <Plate x={0} y={-290} text="ВОКЗАЛ" size={38} />
  </g>
);

const CROWD_TONES = [
  palette.mauve,
  palette.stone,
  palette.glass,
  palette.mauveDeep,
  palette.glassDeep,
] as const;

/** One person of a crowd, head and shoulders. Origin: head centre. */
export const Bystander: React.FC<Placed & { readonly tone?: number }> = ({
  tone = 0,
  ...at
}) => (
  <g transform={place(at)}>
    <path
      d={roundedPath([
        [-44, 150],
        [-38, 34, 26],
        [38, 34, 26],
        [44, 150],
      ])}
      fill={CROWD_TONES[tone % CROWD_TONES.length]}
    />
    <rect x={-9} y={18} width={18} height={24} fill={palette.ink} />
    <circle r={27} fill={palette.ink} />
  </g>
);

/** Rail with its bed. Origin: left end of the rail top. */
export const Rail: React.FC<{
  readonly y: number;
  readonly width?: number;
  readonly bed?: number;
}> = ({ y, width = 1080, bed = 26 }) => (
  <g>
    <rect x={0} y={y} width={width} height={bed} fill={palette.shadow} />
    <rect x={0} y={y - 6} width={width} height={8} fill={palette.metal} />
    <rect x={0} y={y - 6} width={width} height={2} fill={palette.metalLight} />
  </g>
);

const wheels = (xs: readonly number[]) =>
  xs.map((x) => <circle key={x} cx={x} cy={-4} r={15} fill={palette.ink} />);

/**
 * Train in profile, running to the right. Origin: the nose at rail level; the
 * carriages trail off to the left. Locomotive 300 units, each carriage 294.
 */
export const Train: React.FC<Placed & { readonly cars?: number; readonly flip?: boolean }> = ({
  cars = 3,
  flip = false,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
    {Array.from({ length: cars }, (_, i) => {
      const left = -594 - i * 294;
      return (
        <g key={i} transform={`translate(${left} 0)`}>
          <rect x={0} y={-146} width={280} height={130} rx={8} fill={palette.mauveDeep} />
          <rect x={0} y={-146} width={280} height={10} rx={5} fill={palette.mauve} />
          <rect x={0} y={-70} width={280} height={10} fill={palette.accentDark} />
          {Array.from({ length: 5 }, (_, k) => (
            <rect
              key={k}
              x={20 + k * 50}
              y={-122}
              width={36}
              height={40}
              rx={5}
              fill={(i * 5 + k) % 4 === 1 ? palette.night : palette.creamWarm}
              opacity={0.9}
            />
          ))}
          <rect x={10} y={-18} width={260} height={12} fill={palette.inkDeep} />
          {wheels([44, 84, 196, 236])}
        </g>
      );
    })}
    <path
      d={roundedPath([
        [-300, -16],
        [-300, -150, 10],
        [-78, -150, 16],
        [0, -62, 20],
        [0, -16],
      ])}
      fill={palette.glassDeep}
    />
    <rect x={-296} y={-150} width={214} height={9} rx={4} fill={palette.glass} />
    <rect x={-300} y={-70} width={292} height={12} fill={palette.accentDark} />
    <polygon points="-104,-134 -72,-134 -36,-88 -104,-88" fill={palette.creamWarm} />
    <circle cx={-10} cy={-44} r={8} fill={palette.cream} />
    <rect x={-290} y={-18} width={278} height={12} fill={palette.inkDeep} />
    {wheels([-252, -212, -92, -52])}
  </g>
);

/** Geometry of the carriage seen from the platform, in frame coordinates. */
export const CARRIAGE = {
  top: 300,
  bottom: 1040,
  /** Windows of the wide shot: three across the frame. */
  windows: [
    { x: 84, y: 420, width: 256, height: 310 },
    { x: 412, y: 420, width: 256, height: 310 },
    { x: 740, y: 420, width: 256, height: 310 },
  ],
} as const;

/** Side of a carriage filling the frame: roof, body, stripe and underframe. */
export const CarriageSide: React.FC<{ readonly floorY: number }> = ({ floorY }) => (
  <g>
    <rect x={-40} y={CARRIAGE.top - 36} width={1160} height={40} rx={14} fill={palette.mauveDeep} />
    <rect x={-40} y={CARRIAGE.top - 36} width={1160} height={9} fill={palette.glass} />
    <rect x={-40} y={CARRIAGE.top} width={1160} height={CARRIAGE.bottom - CARRIAGE.top} fill={palette.glassDeep} />
    <rect x={-40} y={CARRIAGE.top} width={1160} height={70} fill={palette.glass} opacity={0.35} />
    {[376, 704].map((x) => (
      <rect key={x} x={x - 3} y={CARRIAGE.top} width={6} height={CARRIAGE.bottom - CARRIAGE.top} fill={palette.night} opacity={0.3} />
    ))}
    <rect x={-40} y={772} width={1160} height={32} fill={palette.accentDark} />
    <rect x={-40} y={CARRIAGE.bottom} width={1160} height={floorY - CARRIAGE.bottom + 20} fill={palette.inkDeep} />
    <rect x={-40} y={CARRIAGE.bottom} width={1160} height={14} fill={palette.night} />
  </g>
);

export type CarriageWindowProps = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** 0 = dark compartment, 1 = warm light inside. */
  readonly light?: number;
  /** Drawn behind the glass frame, clipped to the opening. */
  readonly children?: React.ReactNode;
};

/** Carriage window: lit or dark opening in a dark frame, anything inside is clipped. */
export const CarriageWindow: React.FC<CarriageWindowProps> = ({
  x,
  y,
  width,
  height,
  light = 1,
  children,
}) => {
  const id = useId();
  const clip = safeId(id, "carriage-window");
  const rx = Math.min(34, width * 0.12);
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={x} y={y} width={width} height={height} rx={rx} />
        </clipPath>
      </defs>
      <rect x={x - 20} y={y - 10} width={width + 28} height={height + 30} rx={rx + 10} fill={palette.inkDeep} />
      <rect x={x - 14} y={y - 14} width={width + 28} height={height + 28} rx={rx + 10} fill={palette.metalLight} />
      <rect x={x} y={y} width={width} height={height} rx={rx} fill={mix(palette.night, palette.creamWarm, light)} />
      <g clipPath={`url(#${clip})`}>
        {children}
        {/* the reflection of the platform light on the glass */}
        <polygon
          points={`${x + width * 0.56},${y} ${x + width * 0.8},${y} ${x + width * 0.34},${y + height} ${x + width * 0.1},${y + height}`}
          fill={palette.cream}
          opacity={0.07 + 0.05 * light}
        />
      </g>
    </g>
  );
};

/** Bars of a cell window that come down over an opening. `drop` 0 = raised, 1 = in place. */
export const CellBars: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly drop?: number;
  readonly count?: number;
}> = ({ x, y, width, height, drop = 1, count = 5 }) => {
  const id = useId();
  const clip = safeId(id, "cell-bars");
  const bar = width * 0.055;
  const step = width / count;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={x} y={y} width={width} height={height} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <g transform={`translate(0 ${(-(1 - drop) * (height + 20)).toFixed(2)})`}>
          {Array.from({ length: count }, (_, i) => {
            const bx = x + step * (i + 0.5) - bar / 2;
            return (
              <g key={i}>
                <rect x={bx} y={y - 10} width={bar} height={height + 20} fill={palette.inkDeep} />
                <rect x={bx} y={y - 10} width={bar * 0.3} height={height + 20} fill={palette.metalLight} />
              </g>
            );
          })}
          <rect x={x} y={y + height * 0.3} width={width} height={bar * 0.9} fill={palette.inkDeep} />
          <rect x={x} y={y + height * 0.3} width={width} height={bar * 0.25} fill={palette.metalLight} />
          <rect x={x} y={y + height * 0.68} width={width} height={bar * 0.9} fill={palette.inkDeep} />
          <rect x={x} y={y + height * 0.68} width={width} height={bar * 0.25} fill={palette.metalLight} />
        </g>
      </g>
    </g>
  );
};

/** Platform lamp on a pole. Origin: foot of the pole. About 240 x 660 units. */
export const PlatformLamp: React.FC<Placed & { readonly glow?: number }> = ({
  glow = 1,
  ...at
}) => (
  <g transform={place(at)}>
    <polygon points="20,-604 150,-604 330,0 -130,0" fill={palette.cream} opacity={0.07 * glow} />
    <circle cx={86} cy={-606} r={120} fill={palette.creamWarm} opacity={0.14 * glow} />
    <rect x={-8} y={-640} width={16} height={640} fill={palette.metal} />
    <rect x={-8} y={-640} width={6} height={640} fill={palette.metalLight} />
    <rect x={-8} y={-648} width={150} height={14} rx={7} fill={palette.metal} />
    <rect x={34} y={-634} width={104} height={26} rx={8} fill={palette.frameDeep} />
    <rect x={42} y={-612} width={88} height={10} rx={5} fill={palette.creamWarm} opacity={0.35 + 0.65 * glow} />
    <rect x={-26} y={-12} width={52} height={12} rx={4} fill={palette.metal} />
  </g>
);

/** Open carriage door with the light of the vestibule behind it. Origin: threshold centre. 300 x 560 units. */
export const CarriageDoor: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <rect x={-166} y={-578} width={328} height={588} rx={26} fill={palette.inkDeep} />
    <rect x={-160} y={-584} width={328} height={588} rx={26} fill={palette.metalLight} />
    <rect x={-140} y={-564} width={288} height={564} rx={16} fill={palette.creamWarm} />
    <polygon points="-140,-564 -40,-564 -90,0 -140,0" fill={palette.rim} opacity={0.35} />
    <rect x={-190} y={0} width={388} height={18} rx={6} fill={palette.metal} />
  </g>
);
