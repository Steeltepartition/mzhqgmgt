import React, { useId } from "react";
import { Wall } from "../art/Backdrop";
import { polygon, safeId } from "../art/shapes";
import { palette } from "../theme";

/**
 * Backdrops of Part 1. Both keep the upper two thirds for the picture and
 * turn dark below the horizon, where the captions sit.
 */

export const FRAME = { width: 1080, height: 1920 } as const;

/** Where figures and props stand; everything below belongs to the captions. */
export const FLOOR_Y = 1120;

export type StageProps = {
  /** 0..1, horizontal position of the pool of light. */
  readonly lightX?: number;
  readonly floorY?: number;
  /** px the horizon drops from left to right: a hint of perspective. */
  readonly tilt?: number;
  readonly falloff?: number;
  /** 0..1, extra darkness over the wall (night interiors). */
  readonly dim?: number;
};

/** Interior: the kit's lit wall plus a dark floor with a pool of light on it. */
export const Stage: React.FC<StageProps> = ({
  lightX = 0.5,
  floorY = FLOOR_Y,
  tilt = 14,
  falloff = 1,
  dim = 0,
}) => {
  const id = useId();
  const floor = safeId(id, "floor");
  const pool = safeId(id, "pool");
  const { width, height } = FRAME;
  const cx = width * lightX;

  return (
    <g>
      <defs>
        <linearGradient
          id={floor}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={floorY}
          x2={0}
          y2={height}
        >
          <stop offset={0} stopColor="#3d4c5d" />
          <stop offset={0.28} stopColor={palette.shadow} />
          <stop offset={1} stopColor={palette.night} />
        </linearGradient>
        <radialGradient
          id={pool}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={floorY + 96}
          r={470}
          gradientTransform={`translate(0 ${(floorY + 96) * 0.78}) scale(1 0.22)`}
        >
          <stop offset={0} stopColor={palette.wall} stopOpacity={0.5} />
          <stop offset={0.7} stopColor={palette.wall} stopOpacity={0.16} />
          <stop offset={1} stopColor={palette.wall} stopOpacity={0} />
        </radialGradient>
      </defs>
      <Wall width={width} height={height} lightX={lightX} falloff={falloff} />
      {dim > 0 ? (
        <rect width={width} height={height} fill={palette.night} opacity={dim} />
      ) : null}
      <polygon
        points={polygon([
          [0, floorY + tilt / 2],
          [width, floorY - tilt / 2],
          [width, height],
          [0, height],
        ])}
        fill={`url(#${floor})`}
      />
      <rect
        x={0}
        y={floorY - 20}
        width={width}
        height={320}
        fill={`url(#${pool})`}
      />
    </g>
  );
};

export type SkyProps = {
  /** night: deep navy. dawn: the horizon warms up. */
  readonly time?: "night" | "dawn";
  readonly groundY?: number;
};

/** Exterior: sky gradient and dark ground. */
export const Sky: React.FC<SkyProps> = ({ time = "night", groundY = FLOOR_Y }) => {
  const id = useId();
  const sky = safeId(id, "sky");
  const ground = safeId(id, "ground");
  const sides = safeId(id, "sky-sides");
  const { width, height } = FRAME;
  const dawn = time === "dawn";

  return (
    <g>
      <defs>
        <linearGradient
          id={sky}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={0}
          y2={groundY}
        >
          <stop offset={0} stopColor={dawn ? palette.wallDeep : "#262b3d"} />
          <stop offset={0.3} stopColor={dawn ? palette.wall : palette.night} />
          <stop offset={0.72} stopColor={dawn ? palette.wallLight : "#3d4b5c"} />
          <stop offset={1} stopColor={dawn ? palette.glassGlow : palette.wall} />
        </linearGradient>
        <linearGradient
          id={ground}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={groundY}
          x2={0}
          y2={height}
        >
          <stop offset={0} stopColor={palette.shadow} />
          <stop offset={1} stopColor={palette.night} />
        </linearGradient>
        <linearGradient id={sides} x1={0} y1={0} x2={1} y2={0}>
          <stop offset={0} stopColor="rgba(18, 22, 40, 0.3)" />
          <stop offset={0.25} stopColor="rgba(18, 22, 40, 0)" />
          <stop offset={0.75} stopColor="rgba(18, 22, 40, 0)" />
          <stop offset={1} stopColor="rgba(18, 22, 40, 0.3)" />
        </linearGradient>
      </defs>
      <rect width={width} height={groundY + 2} fill={`url(#${sky})`} />
      <rect width={width} height={groundY + 2} fill={`url(#${sides})`} />
      <rect
        y={groundY}
        width={width}
        height={height - groundY}
        fill={`url(#${ground})`}
      />
    </g>
  );
};

/** Hard-edged cast shadow: a flat polygon, never a blur. */
export const CastShadow: React.FC<{
  readonly points: readonly (readonly [number, number])[];
  readonly opacity?: number;
}> = ({ points, opacity = 0.5 }) => (
  <polygon points={polygon(points)} fill={palette.shadow} opacity={opacity} />
);

/** The floor once more, in front of figures that stand behind a ledge or counter. */
export const StageFront: React.FC<{
  readonly floorY?: number;
  readonly tilt?: number;
}> = ({ floorY = FLOOR_Y, tilt = 14 }) => {
  const id = useId();
  const floor = safeId(id, "front");
  const { width, height } = FRAME;
  return (
    <g>
      <defs>
        <linearGradient
          id={floor}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={floorY}
          x2={0}
          y2={height}
        >
          <stop offset={0} stopColor="#3d4c5d" />
          <stop offset={0.28} stopColor={palette.shadow} />
          <stop offset={1} stopColor={palette.night} />
        </linearGradient>
      </defs>
      <polygon
        points={polygon([
          [0, floorY + tilt / 2],
          [width, floorY - tilt / 2],
          [width, height],
          [0, height],
        ])}
        fill={`url(#${floor})`}
      />
    </g>
  );
};
