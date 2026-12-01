import React, { useId } from "react";
import { palette } from "../../theme";
import { mix, safeId } from "../shapes";
import { Plate } from "../part1/primitives";
import { CellBars } from "./rail";

/**
 * Props of the aftermath: the colony the contract men came from, the photo
 * the family waits by, the sleepless bed, the paperwork and the hospital.
 * Pure SVG; origin at the base centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Small bird, facing left. Origin: its feet; about 90 x 50 units. `wing` -1..1 flaps, 0 is folded. */
export const Bird: React.FC<Placed & { readonly wing?: number }> = ({ wing = 0, ...at }) => (
  <g transform={place(at)} fill={palette.ink}>
    <rect x={-3} y={-8} width={3} height={9} />
    <rect x={8} y={-8} width={3} height={9} />
    <polygon points="20,-26 52,-36 48,-16" />
    <ellipse cx={4} cy={-20} rx={25} ry={14} />
    <circle cx={-18} cy={-32} r={11} />
    <polygon points="-27,-35 -43,-30 -27,-27" fill={palette.rim} />
    {wing === 0 ? (
      <polygon points="-8,-26 26,-24 6,-12" fill={palette.inkShade} />
    ) : (
      <polygon
        points={`-10,-24 24,-24 ${16},${(-24 - wing * 46).toFixed(2)}`}
        fill={palette.inkShade}
      />
    )}
  </g>
);

/**
 * Window of a cell in a wall: frame, dark opening, bars. Frame coordinates.
 * Children stand inside and are clipped by the opening; `bars` 1 = in place, 0 = raised.
 */
export const CellWindow: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly bars?: number;
  readonly children?: React.ReactNode;
}> = ({ x, y, width, height, bars = 1, children }) => {
  const id = useId();
  const clip = safeId(id, "cell");
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={x} y={y} width={width} height={height} />
        </clipPath>
      </defs>
      <rect x={x - 32} y={y - 12} width={width + 44} height={height + 46} fill={palette.inkDeep} opacity={0.6} />
      <rect x={x - 22} y={y - 22} width={width + 44} height={height + 44} fill={palette.metal} />
      <rect x={x - 22} y={y - 22} width={width + 44} height={10} fill={palette.metalLight} />
      <rect x={x} y={y} width={width} height={height} fill={mix(palette.night, palette.glassDeep, 0.5)} />
      <g clipPath={`url(#${clip})`}>{children}</g>
      <CellBars x={x} y={y} width={width} height={height} drop={bars} />
      <rect x={x - 36} y={y + height + 22} width={width + 72} height={16} fill={palette.metalLight} />
    </g>
  );
};

/** Guard tower of a colony, searchlight to the left. About 240 x 580 units. `beam` -1..1 swings the light. */
export const Watchtower: React.FC<Placed & { readonly beam?: number }> = ({ beam = 0, ...at }) => (
  <g transform={place(at)}>
    <polygon
      points={`-104,-468 -104,-432 -820,${(-10 + beam * 150).toFixed(2)} -820,${(-250 + beam * 150).toFixed(2)}`}
      fill={palette.cream}
      opacity={0.1}
    />
    <polygon points="-78,0 -58,0 -40,-384 -56,-384" fill={palette.metal} />
    <polygon points="78,0 58,0 40,-384 56,-384" fill={palette.metal} />
    <polygon points="-66,-40 -56,-40 50,-344 40,-344" fill={palette.metalLight} opacity={0.8} />
    <polygon points="66,-40 56,-40 -50,-344 -40,-344" fill={palette.metal} />
    <rect x={-108} y={-394} width={216} height={16} fill={palette.frameDeep} />
    <rect x={-90} y={-520} width={180} height={128} fill={palette.frame} />
    <rect x={54} y={-520} width={36} height={128} fill={palette.frameDeep} />
    <rect x={-70} y={-500} width={112} height={58} fill={palette.night} />
    <rect x={-70} y={-500} width={112} height={58} fill={palette.creamWarm} opacity={0.14} />
    <circle cx={-12} cy={-472} r={15} fill={palette.ink} />
    <rect x={-34} y={-458} width={44} height={16} rx={7} fill={palette.ink} />
    <polygon points="-118,-520 118,-520 88,-574 -88,-574" fill={palette.metal} />
    <polygon points="-118,-520 118,-520 114,-531 -114,-531" fill={palette.metalLight} />
    <rect x={-112} y={-472} width={24} height={42} rx={6} fill={palette.inkDeep} />
    <rect x={-116} y={-466} width={8} height={30} rx={3} fill={palette.creamWarm} />
  </g>
);

const ring = (cx: number, cy: number, outer: number, inner: number): string =>
  [outer, inner]
    .map((r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`)
    .join("");

/** Fence of a colony across the frame: posts, wires and a coil of wire on top. `y` is its foot. */
export const PrisonFence: React.FC<{
  readonly y: number;
  readonly height?: number;
  readonly width?: number;
}> = ({ y, height = 340, width = 1080 }) => (
  <g>
    {[0.22, 0.44, 0.66, 0.97].map((k) => (
      <rect key={k} x={0} y={y - height * k} width={width} height={4} fill={palette.metalLight} />
    ))}
    {Array.from({ length: Math.ceil(width / 46) + 1 }, (_, i) => (
      <path
        key={i}
        fillRule="evenodd"
        d={ring(i * 46 - 10, y - height - 16, 24, 20)}
        fill={palette.metalLight}
      />
    ))}
    {Array.from({ length: Math.ceil(width / 190) + 1 }, (_, i) => (
      <g key={i} transform={`translate(${i * 190 + 28} ${y})`}>
        <rect x={-7} y={-height} width={14} height={height} fill={palette.metal} />
        <rect x={-7} y={-height} width={5} height={height} fill={palette.metalLight} />
      </g>
    ))}
  </g>
);

/** Barrack of a colony: a long low building with barred windows. About 640 x 250 units. */
export const Barrack: React.FC<Placed & { readonly lit?: number }> = ({ lit = 0.3, ...at }) => (
  <g transform={place(at)}>
    <rect x={-300} y={-190} width={600} height={190} fill={palette.mauveDeep} />
    <rect x={262} y={-190} width={38} height={190} fill={palette.night} opacity={0.55} />
    <polygon points="-322,-190 322,-190 290,-250 -290,-250" fill={palette.metal} />
    <polygon points="-322,-190 322,-190 318,-201 -318,-201" fill={palette.metalLight} />
    {Array.from({ length: 5 }, (_, i) => (
      <g key={i} transform={`translate(${-250 + i * 108} -146)`}>
        <rect width={62} height={54} fill={mix(palette.night, palette.creamWarm, i % 2 === 0 ? lit : lit * 0.3)} />
        <rect x={17} width={6} height={54} fill={palette.inkDeep} />
        <rect x={39} width={6} height={54} fill={palette.inkDeep} />
      </g>
    ))}
  </g>
);

/**
 * Framed photo on a wall. Origin: centre; 260 x 320 units, the picture is 180 x 240.
 * Children are the picture, clipped to it.
 */
export const PhotoFrame: React.FC<
  Placed & { readonly rotate?: number; readonly children?: React.ReactNode }
> = ({ rotate = 0, children, ...at }) => {
  const id = useId();
  const clip = safeId(id, "photo");
  return (
    <g transform={place(at, rotate)}>
      <defs>
        <clipPath id={clip}>
          <rect x={-90} y={-120} width={180} height={240} />
        </clipPath>
      </defs>
      <rect x={-140} y={-148} width={260} height={320} rx={8} fill={palette.inkDeep} opacity={0.6} />
      <rect x={-130} y={-160} width={260} height={320} rx={8} fill={palette.frame} />
      <rect x={-130} y={-160} width={260} height={12} rx={6} fill={palette.copper} opacity={0.7} />
      <rect x={-108} y={-138} width={216} height={276} fill={palette.porcelainLight} />
      <rect x={-90} y={-120} width={180} height={240} fill={palette.glass} />
      <g clipPath={`url(#${clip})`}>
        {children}
        <polygon points="20,-120 66,-120 -30,120 -76,120" fill={palette.cream} opacity={0.08} />
      </g>
    </g>
  );
};

/** Pile of papers. Origin: base centre; each sheet is 190 x 15 units. `sheets` may be fractional. */
export const PaperPile: React.FC<Placed & { readonly sheets: number }> = ({ sheets, ...at }) => (
  <g transform={place(at)}>
    <rect x={-106} y={-10} width={196} height={14} fill={palette.inkDeep} opacity={0.5} />
    {Array.from({ length: Math.ceil(sheets) }, (_, i) => {
      const shown = clamp01(sheets - i);
      const dx = ((i * 29) % 7) * 3 - 9;
      return (
        <g
          key={i}
          opacity={shown}
          transform={`translate(${dx} ${(-(i + 1) * 15 - (1 - shown) * 14).toFixed(2)})`}
        >
          <rect x={-95} width={190} height={13} rx={2} fill={i % 3 === 1 ? palette.porcelain : palette.porcelainLight} />
          <rect x={-95} y={9} width={190} height={4} fill={palette.porcelainDeep} />
        </g>
      );
    })}
  </g>
);

/** Hospital with its sign over the entrance. About 900 x 580 units. */
export const Hospital: React.FC<Placed & { readonly lit?: number }> = ({ lit = 1, ...at }) => (
  <g transform={place(at)}>
    <rect x={-430} y={-400} width={860} height={400} fill={palette.glassDeep} />
    <rect x={392} y={-400} width={38} height={400} fill={palette.night} opacity={0.55} />
    <rect x={-446} y={-416} width={892} height={20} fill={palette.glass} />
    {Array.from({ length: 24 }, (_, i) => {
      const col = i % 8;
      const row = Math.floor(i / 8);
      if (col === 3 || col === 4) {
        return null;
      }
      const on = (i * 7 + row) % 5 !== 0;
      return (
        <rect
          key={i}
          x={-398 + col * 104}
          y={-362 + row * 118}
          width={68}
          height={76}
          rx={4}
          fill={mix(palette.night, palette.creamWarm, on ? 0.25 + 0.75 * lit : 0.12)}
        />
      );
    })}
    <rect x={-124} y={-560} width={248} height={560} fill={palette.mauveDeep} />
    <rect x={92} y={-560} width={32} height={560} fill={palette.night} opacity={0.5} />
    <rect x={-138} y={-574} width={276} height={20} fill={palette.mauve} />
    <circle cx={-6} cy={-458} r={64} fill={palette.inkDeep} />
    <circle cx={0} cy={-464} r={64} fill={palette.accentDark} />
    <rect x={-14} y={-508} width={28} height={88} rx={4} fill={palette.cream} />
    <rect x={-44} y={-478} width={88} height={28} rx={4} fill={palette.cream} />
    <Plate x={0} y={-340} text="БОЛЬНИЦА" size={30} />
    <rect x={-78} y={-210} width={156} height={210} fill={mix(palette.night, palette.creamWarm, 0.3 + 0.7 * lit)} />
    <rect x={-5} y={-210} width={10} height={210} fill={palette.mauveDeep} />
    <rect x={-150} y={-228} width={300} height={18} fill={palette.metal} />
    <rect x={-150} y={-228} width={300} height={6} fill={palette.metalLight} />
  </g>
);

/** Bed seen from above, in frame coordinates: headboard, sheet and pillow. The sleeper goes between this and <BedCover>. */
export const BedTop: React.FC = () => (
  <g>
    <rect x={112} y={262} width={856} height={104} rx={26} fill={palette.frameDeep} />
    <rect x={120} y={252} width={856} height={104} rx={26} fill={palette.frame} />
    <rect x={150} y={340} width={796} height={1300} fill={palette.porcelainDeep} />
    <rect x={278} y={402} width={524} height={300} rx={70} fill={palette.stone} />
    <rect x={286} y={392} width={524} height={300} rx={70} fill={palette.porcelainLight} />
  </g>
);

/** Blanket of <BedTop>: cold, with a lighter fold at the top. */
export const BedCover: React.FC = () => (
  <g>
    <rect x={150} y={806} width={796} height={860} fill={palette.glass} />
    <rect x={150} y={792} width={796} height={64} rx={20} fill={palette.glassLight} />
  </g>
);

/** Picture on a card: a rounded frame around children drawn in frame coordinates. `x`, `y` is its centre. */
export const PictureCard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly children?: React.ReactNode;
}> = ({ x, y, width, height, children }) => {
  const id = useId();
  const clip = safeId(id, "card");
  const left = x - width / 2;
  const top = y - height / 2;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={left} y={top} width={width} height={height} rx={18} />
        </clipPath>
      </defs>
      <rect x={left - 24} y={top} width={width + 28} height={height + 28} rx={30} fill={palette.inkDeep} />
      <rect x={left - 14} y={top - 14} width={width + 28} height={height + 28} rx={30} fill={palette.porcelainLight} />
      <rect x={left} y={top} width={width} height={height} rx={18} fill={palette.night} />
      <g clipPath={`url(#${clip})`}>{children}</g>
    </g>
  );
};

/** Pen held in the fist of <Arm>. Same origin and units as the arm: the wrist. The nib is at (104, 54). */
export const Pen: React.FC<Placed> = (at) => (
  <g transform={`${place(at)} translate(40 4) rotate(38)`}>
    <rect x={-56} y={-6} width={122} height={12} rx={6} fill={palette.rim} />
    <polygon points="66,-6 82,0 66,6" fill={palette.inkDeep} />
  </g>
);
