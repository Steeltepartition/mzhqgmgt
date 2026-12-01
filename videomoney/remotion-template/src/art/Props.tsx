import React, { useId } from "react";
import { palette } from "../theme";
import { roundedPath, safeId, type P } from "./shapes";

/**
 * Props of the reference scene. They show how objects are built in this
 * style: two or three flat planes (light top, mid front, darker side),
 * soft corners, no outlines.
 */

type Placement = {
  readonly x?: number;
  readonly y?: number;
  readonly scale?: number;
};

const place = ({ x = 0, y = 0, scale = 1 }: Placement) =>
  `translate(${x} ${y}) scale(${scale})`;

const SINK_BODY: readonly P[] = [
  [0, 80],
  [372, 70],
  [368, 130, 20],
  [330, 214, 26],
  [149, 236, 18],
  [124, 214, 8],
  [116, 198, 4],
  [84, 196, 10],
  [14, 152, 20],
  [0, 95],
];

const SINK_SIDE: readonly P[] = [
  [0, 89],
  [109, 143],
  [125, 216, 6],
  [116, 198, 4],
  [84, 196, 10],
  [14, 152, 20],
];

const SINK_TOP: readonly P[] = [
  [2, 74, 8],
  [364, 39, 10],
  [372, 74, 10],
  [346, 114, 14],
  [109, 143, 14],
  [0, 91, 8],
];

const SINK_BOWL: readonly P[] = [
  [50, 97, 10],
  [74, 85, 8],
  [346, 63, 12],
  [354, 90, 14],
  [338, 103, 10],
  [110, 130, 14],
];

/** Wall-mounted sink with a tap. Local box is roughly 372 x 236, origin top-left. */
export const Sink: React.FC<Placement> = (placement) => (
  <g transform={place(placement)}>
    <path d={roundedPath(SINK_BODY)} fill={palette.porcelainShade} />
    <path d={roundedPath(SINK_SIDE)} fill={palette.porcelainDeep} />
    <path d={roundedPath(SINK_TOP)} fill={palette.porcelainLight} />
    <path d={roundedPath(SINK_BOWL)} fill={palette.porcelain} />
    <path
      d="M180 22Q210 21 208 43"
      stroke={palette.metalLight}
      strokeWidth={11}
      strokeLinecap="round"
      fill="none"
    />
    <rect x={164} y={0} width={22} height={64} rx={4} fill={palette.metal} />
  </g>
);

export type StoneBoxProps = Placement & {
  readonly width?: number;
  readonly height?: number;
};

/** A plain block (cabinet, bin, tank): lighter lid, front that darkens downwards. Origin top-left. */
export const StoneBox: React.FC<StoneBoxProps> = ({
  width = 93,
  height = 300,
  ...placement
}) => {
  const fill = safeId(useId(), "stone");
  return (
    <g transform={place(placement)}>
      <defs>
        <linearGradient id={fill} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor="#7a7368" />
          <stop offset={0.45} stopColor={palette.stone} />
          <stop offset={1} stopColor="#5b5955" />
        </linearGradient>
      </defs>
      <rect y={24} width={width} height={height - 24} fill={`url(#${fill})`} />
      <path
        d={roundedPath([
          [0, 3],
          [width * 0.66, 0, 6],
          [width, 19, 12],
          [width, 30],
          [0, 30],
        ])}
        fill={palette.stoneLight}
      />
    </g>
  );
};
