import React from "react";
import { palette } from "../../theme";
import { roundedPath } from "../shapes";
import { Star } from "../part1/primitives";

/**
 * Props of the front line and of the decree that ends the war: tank, helmet,
 * smoke, the rubber stamp and its imprint. Pure SVG; origin at the base
 * centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

/** Tank in profile, gun to the right, lit from above. About 640 x 250 units. */
export const Tank: React.FC<
  Placed & {
    /** Degrees; negative lifts the gun, positive lowers it. */
    readonly barrel?: number;
  }
> = ({ barrel = -8, ...at }) => (
  <g transform={place(at)}>
    <g transform={`rotate(${barrel} 40 -180)`}>
      <rect x={40} y={-192} width={306} height={24} rx={6} fill={palette.inkShade} />
      <rect x={40} y={-192} width={306} height={7} rx={3} fill={palette.rim} opacity={0.6} />
      <rect x={322} y={-198} width={42} height={36} rx={6} fill={palette.ink} />
    </g>
    <rect x={-44} y={-242} width={64} height={26} rx={9} fill={palette.ink} />
    <path
      d={roundedPath([
        [-116, -140],
        [-84, -224, 22],
        [64, -224, 28],
        [108, -140],
      ])}
      fill={palette.inkShade}
    />
    <rect x={-70} y={-224} width={124} height={7} rx={3} fill={palette.rim} opacity={0.6} />
    <path
      d={roundedPath([
        [-274, -92],
        [-234, -148, 10],
        [234, -148, 10],
        [288, -92],
      ])}
      fill={palette.ink}
    />
    <rect x={-228} y={-148} width={456} height={6} fill={palette.rim} opacity={0.5} />
    <rect x={-280} y={-100} width={564} height={100} rx={50} fill={palette.inkDeep} />
    <rect x={-266} y={-88} width={536} height={76} rx={38} fill={palette.inkShade} />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} transform={`translate(${-212 + i * 85} -50)`}>
        <circle r={28} fill={palette.ink} />
        <circle r={9} fill={palette.metalLight} />
      </g>
    ))}
  </g>
);

/** Steel helmet left on the ground. About 240 x 130 units. */
export const Helmet: React.FC<Placed & { readonly rotate?: number }> = ({
  rotate = 0,
  ...at
}) => (
  <g transform={place(at, rotate)}>
    <path d="M-100 0Q-106 -122 0 -126Q106 -122 100 0Z" fill={palette.stone} />
    <path d="M-100 0Q-106 -122 0 -126Q-58 -98 -60 0Z" fill={palette.stoneLight} />
    <path d="M100 0Q106 -122 0 -126Q66 -96 62 0Z" fill={palette.metalLight} />
    <rect x={-118} y={-14} width={236} height={22} rx={10} fill={palette.metalLight} />
    <rect x={-118} y={-14} width={150} height={8} rx={4} fill={palette.stoneLight} />
  </g>
);

/** Column of smoke as stacked discs. `fade` 0..1 thins it out. */
export const Smoke: React.FC<
  Placed & { readonly phase?: number; readonly fade?: number }
> = ({ phase = 0, fade = 0, ...at }) => (
  <g transform={place(at)}>
    {Array.from({ length: 6 }, (_, i) => (
      <circle
        key={i}
        cx={Math.sin(phase + i * 0.9) * (10 + i * 5) + i * 12}
        cy={-30 - i * 66}
        r={30 + i * 13}
        fill={palette.mauveDeep}
        opacity={Math.max(0, 0.82 - i * 0.12) * (1 - fade)}
      />
    ))}
  </g>
);

/** Rubber stamp, handle up. Origin: centre of the rubber face. About 150 x 240 units. */
export const StampTool: React.FC<Placed & { readonly rotate?: number }> = ({
  rotate = 0,
  ...at
}) => (
  <g transform={place(at, rotate)}>
    <circle cx={-5} cy={-196} r={46} fill={palette.frameDeep} />
    <circle cx={0} cy={-202} r={46} fill={palette.frame} />
    <polygon points="-22,-166 22,-166 36,-62 -36,-62" fill={palette.frameShade} />
    <rect x={-78} y={-66} width={148} height={50} rx={12} fill={palette.frameDeep} />
    <rect x={-72} y={-70} width={148} height={50} rx={12} fill={palette.frame} />
    <rect x={-72} y={-70} width={148} height={13} rx={6} fill={palette.copper} opacity={0.7} />
    <rect x={-62} y={-22} width={128} height={22} rx={5} fill={palette.accentDeep} />
  </g>
);

/** Imprint of the stamp: ring and star, drawn as filled discs. Origin: centre. */
export const SealMark: React.FC<
  Placed & { readonly paper?: string; readonly rotate?: number }
> = ({ paper = palette.porcelainLight, rotate = -12, ...at }) => (
  <g transform={place(at, rotate)}>
    <circle r={62} fill={palette.accentDark} />
    <circle r={50} fill={paper} />
    <circle r={42} fill={palette.accentDark} />
    <circle r={36} fill={paper} />
    <Star x={0} y={1} r={25} fill={palette.accentDark} />
  </g>
);
