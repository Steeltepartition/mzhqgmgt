import React, { useId } from "react";
import { palette } from "../../theme";
import { safeId } from "../shapes";
import { Star } from "./primitives";

/**
 * Props of the state: lectern, flag, Kremlin tower and wall.
 * Pure SVG. Each prop has its origin at the centre of its base, so a scene
 * places it by the point where it stands.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed) =>
  `translate(${x} ${y}) scale(${scale})`;

/** Presidential lectern with two microphones. About 320 x 500 units. */
export const Lectern: React.FC<
  Placed & { readonly mics?: boolean; readonly micLength?: number }
> = ({ mics = true, micLength = 88, ...at }) => (
  <g transform={place(at)}>
    <rect x={-160} y={-26} width={320} height={26} rx={5} fill={palette.frameDeep} />
    <polygon points="118,-340 152,-324 134,-26 104,-26" fill={palette.frameShade} />
    <polygon points="-126,-340 118,-340 104,-26 -112,-26" fill={palette.frame} />
    <polygon points="-98,-300 92,-300 82,-66 -88,-66" fill={palette.metalLight} />
    <rect x={-152} y={-364} width={316} height={30} rx={7} fill={palette.frameDeep} />
    <rect x={-148} y={-372} width={308} height={28} rx={7} fill={palette.copper} />
    {/* emblem: gold disc with a dark shield, on an offset double */}
    <circle cx={-8} cy={-180} r={52} fill={palette.frameDeep} />
    <circle cx={-4} cy={-185} r={52} fill={palette.rim} />
    <path
      d="M-28 -214L20 -214L20 -182Q20 -158 -4 -147Q-28 -158 -28 -182Z"
      fill={palette.frame}
    />
    {mics ? (
      <>
        <g transform="translate(-50 -372) rotate(9)">
          <rect x={-3.5} y={-micLength} width={7} height={micLength} fill={palette.metal} />
          <rect x={-10} y={-micLength - 40} width={20} height={46} rx={10} fill={palette.ink} />
        </g>
        <g transform="translate(46 -372) rotate(-9)">
          <rect x={-3.5} y={-micLength} width={7} height={micLength} fill={palette.metal} />
          <rect x={-10} y={-micLength - 40} width={20} height={46} rx={10} fill={palette.ink} />
        </g>
      </>
    ) : null}
  </g>
);

/** Flag on a pole: three bands in the palette's cream, deep glass and dark accent. */
export const FlagPole: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <polygon points="-36,0 36,0 22,-24 -22,-24" fill={palette.metal} />
    <rect x={-5} y={-806} width={10} height={784} fill={palette.copper} />
    <circle cx={0} cy={-812} r={11} fill={palette.rim} />
    <polygon points="5,-790 240,-776 240,-726 5,-740" fill={palette.porcelainLight} />
    <polygon points="5,-740 240,-726 240,-676 5,-690" fill={palette.glassDeep} />
    <polygon points="5,-690 240,-676 240,-626 5,-640" fill={palette.accentDark} />
    <polygon
      points="150,-781 240,-776 240,-626 150,-631"
      fill={palette.ink}
      opacity={0.16}
    />
  </g>
);

/** Shirt, tie and lapels laid over a front-view Character at the same x, y, scale. */
export const SuitFront: React.FC<
  Placed & { readonly lapel?: string; readonly tie?: string }
> = ({ lapel = palette.night, tie = palette.accentDark, ...at }) => (
  <g transform={place(at)}>
    <polygon points="-30,111 30,111 0,222" fill={palette.porcelainLight} />
    <polygon points="-9,122 9,122 13,198 0,220 -13,198" fill={tie} />
    <polygon points="-30,111 -56,130 -3,240 0,222" fill={lapel} />
    <polygon points="30,111 56,130 3,240 0,222" fill={lapel} />
  </g>
);

export type TowerProps = Placed & {
  /** Clock hands: hour 0-12 and minute 0-60. */
  readonly hour?: number;
  readonly minute?: number;
  /** 0..1, how brightly the clock face glows. */
  readonly clockGlow?: number;
};

/** Kremlin clock tower, about 240 x 1020 units, base centre at the origin. */
export const KremlinTower: React.FC<TowerProps> = ({
  hour = 3,
  minute = 0,
  clockGlow = 1,
  ...at
}) => {
  const lit = palette.accentNight;
  const shade = palette.frameDeep;
  const trim = palette.accentDeep;
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const minuteAngle = minute * 6;
  return (
    <g transform={place(at)}>
      {/* base with the gate */}
      <polygon points="70,-420 112,-408 112,0 70,0" fill={shade} />
      <rect x={-112} y={-420} width={182} height={420} fill={lit} />
      <path d="M-62 0L-62 -112A41 41 0 0 1 20 -112L20 0Z" fill={shade} />
      <rect x={-112} y={-286} width={182} height={12} fill={trim} />
      {[-112, -74, -36, 2, 40].map((x) => (
        <rect key={x} x={x} y={-446} width={26} height={28} fill={lit} />
      ))}
      {/* clock tier */}
      <polygon points="54,-650 86,-640 86,-420 54,-420" fill={shade} />
      <rect x={-86} y={-650} width={140} height={230} fill={lit} />
      <rect x={-86} y={-650} width={140} height={12} fill={trim} />
      <circle cx={-16} cy={-534} r={61} fill={shade} />
      <circle
        cx={-16}
        cy={-534}
        r={52}
        fill={palette.cream}
        opacity={0.55 + 0.45 * clockGlow}
      />
      <g transform="translate(-16 -534)" fill={palette.ink}>
        <rect x={-4.5} y={-30} width={9} height={34} rx={4} transform={`rotate(${hourAngle})`} />
        <rect x={-3} y={-44} width={6} height={48} rx={3} transform={`rotate(${minuteAngle})`} />
        <circle r={6} />
      </g>
      {/* belfry */}
      <polygon points="38,-770 60,-762 60,-650 38,-650" fill={shade} />
      <rect x={-60} y={-770} width={98} height={120} fill={lit} />
      <path d="M-44 -662L-44 -722A13 13 0 0 1 -18 -722L-18 -662Z" fill={shade} />
      <path d="M-6 -662L-6 -722A13 13 0 0 1 20 -722L20 -662Z" fill={shade} />
      {/* spire: cold roof, lit on the left */}
      <polygon points="-60,-770 0,-770 0,-968" fill={palette.glassDeep} />
      <polygon points="0,-770 60,-770 0,-968" fill={palette.night} />
      <Star x={-3} y={-994} r={33} fill={palette.accentDeep} />
      <Star x={0} y={-998} r={33} fill={palette.accentDark} />
    </g>
  );
};

/** Kremlin wall with swallow-tail merlons. Origin: left end of the base line. */
export const KremlinWall: React.FC<
  Placed & { readonly width: number; readonly height?: number }
> = ({ width, height = 190, ...at }) => {
  const count = Math.ceil(width / 66);
  return (
    <g transform={place(at)}>
      <rect x={0} y={-height} width={width} height={height} fill={palette.accentNight} />
      <rect x={0} y={-height} width={width} height={10} fill={palette.accentDeep} />
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 66 + 8} ${-height})`}
          d="M0 0L0 -46L11 -60L21 -46L31 -60L42 -46L42 0Z"
          fill={palette.accentNight}
        />
      ))}
      <rect x={0} y={-height * 0.36} width={width} height={height * 0.36} fill={palette.frameDeep} opacity={0.55} />
    </g>
  );
};

export type PalaceProps = Placed & {
  /** 0..1 brightness of the single lit window. */
  readonly light?: number;
  /** Two silhouettes behind the lit window. */
  readonly people?: boolean;
};

/** Government building behind the wall: dome, flag and one lit window. 380 x 330 units. */
export const Palace: React.FC<PalaceProps> = ({ light = 1, people = false, ...at }) => {
  const id = useId();
  const clip = safeId(id, "palace-window");
  const dark = palette.night;
  return (
    <g transform={place(at)}>
      <defs>
        <clipPath id={clip}>
          <rect x={-58} y={-232} width={116} height={128} rx={6} />
        </clipPath>
      </defs>
      <path d="M-74 -300A74 62 0 0 1 74 -300Z" fill={palette.glassDeep} />
      <path d="M0 -362A74 62 0 0 1 74 -300L0 -300Z" fill={palette.night} />
      <rect x={-3} y={-442} width={6} height={84} fill={palette.copper} />
      <polygon points="3,-440 62,-434 62,-398 3,-404" fill={palette.accentDark} />
      <rect x={-190} y={-300} width={380} height={300} fill={palette.mauveDeep} />
      <rect x={-190} y={-300} width={380} height={16} fill={palette.mauve} />
      <polygon points="150,-300 190,-300 190,0 150,0" fill={dark} opacity={0.5} />
      {[-158, 104].map((x) => (
        <rect key={x} x={x} y={-222} width={54} height={104} rx={5} fill={dark} />
      ))}
      <rect x={-58} y={-232} width={116} height={128} rx={6} fill={dark} />
      <rect
        x={-58}
        y={-232}
        width={116}
        height={128}
        rx={6}
        fill={palette.creamWarm}
        opacity={light}
      />
      {people ? (
        <g clipPath={`url(#${clip})`} fill={palette.ink} opacity={light}>
          <circle cx={-28} cy={-160} r={19} />
          <path d="M-56 -104Q-56 -138 -28 -138Q0 -138 0 -104Z" />
          <circle cx={30} cy={-166} r={19} />
          <path d="M2 -104Q2 -144 30 -144Q58 -144 58 -104Z" />
        </g>
      ) : null}
      <rect x={-5} y={-232} width={10} height={128} fill={palette.mauveDeep} opacity={people ? 0 : 1} />
    </g>
  );
};

/** Crescent moon. Origin: centre. */
export const Moon: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <path d="M10 -64A64 64 0 1 0 10 64A84 84 0 0 1 10 -64Z" fill={palette.cream} />
  </g>
);
