import React, { useId } from "react";
import { palette } from "../theme";
import { polygon, safeId, type Quad } from "./shapes";

/**
 * A patch of light on the glass: a 45-degree band between two values of
 * x + y, cut off above and below. All numbers are px from the glass top-left corner.
 */
export type Beam = {
  readonly from: number;
  readonly to: number;
  readonly top: number;
  readonly bottom: number;
  readonly opacity: number;
};

export type MirrorProps = {
  /** Outer and inner corners of the frame: TL, TR, BR, BL. Unequal sides give the slight perspective. */
  readonly outer: Quad;
  readonly inner: Quad;
  readonly beams?: readonly Beam[];
  /** Slides the beams along the glass, in px. */
  readonly beamShift?: number;
  /** Drawn on the glass and clipped by it: reflections, overlays. */
  readonly children?: React.ReactNode;
};

const DEFAULT_BEAMS: readonly Beam[] = [
  { from: 357, to: 497, top: 0, bottom: 290, opacity: 0.18 },
  { from: 709, to: 860, top: 330, bottom: 600, opacity: 0.16 },
];

export const Mirror: React.FC<MirrorProps> = ({
  outer,
  inner,
  beams = DEFAULT_BEAMS,
  beamShift = 0,
  children,
}) => {
  const id = useId();
  const clip = safeId(id, "glass-clip");
  const fill = safeId(id, "glass-fill");
  const soft = safeId(id, "beam-soft");
  const fade = safeId(id, "beam-fade");

  const [tl, tr, br, bl] = inner;
  const left = Math.min(tl[0], bl[0]);
  const top = Math.min(tl[1], tr[1]);
  const bottom = Math.max(bl[1], br[1]);

  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <polygon points={polygon(inner)} />
        </clipPath>
        <linearGradient
          id={fill}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={top}
          x2={0}
          y2={bottom}
        >
          <stop offset={0} stopColor="#364c5e" />
          <stop offset={0.03} stopColor="#374e60" />
          <stop offset={0.13} stopColor="#475e70" />
          <stop offset={0.255} stopColor={palette.glass} />
          <stop offset={0.38} stopColor="#667f8a" />
          <stop offset={0.505} stopColor="#738c93" />
          <stop offset={0.63} stopColor={palette.glassLight} />
          <stop offset={0.755} stopColor="#738c93" />
          <stop offset={0.88} stopColor="#6d858f" />
          <stop offset={1} stopColor="#627b87" />
        </linearGradient>
        <filter id={soft} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={5} />
        </filter>
        {/* a patch of light builds up along its length and dies away at the end */}
        <linearGradient id={fade} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor="#ffffff" stopOpacity={0.45} />
          <stop offset={0.7} stopColor="#ffffff" stopOpacity={1} />
          <stop offset={1} stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>

      <polygon points={polygon(inner)} fill={`url(#${fill})`} />

      <g clipPath={`url(#${clip})`}>
        <g filter={`url(#${soft})`}>
          {beams.map((beam) => {
            // corners of the band in glass-local px, then moved to the glass
            const y0 = beam.top;
            const y1 = beam.bottom;
            const corners: readonly [number, number][] = [
              [beam.from - y0, y0],
              [beam.to - y0, y0],
              [beam.to - y1, y1],
              [beam.from - y1, y1],
            ];
            return (
              <polygon
                key={`${beam.from}-${beam.to}`}
                points={polygon(
                  corners.map(([x, y]) => [x + left + beamShift, y + top]),
                )}
                fill={`url(#${fade})`}
                opacity={beam.opacity}
              />
            );
          })}
        </g>
        {children}
      </g>

      <polygon
        points={polygon([outer[0], outer[1], tr, tl])}
        fill={palette.frameDeep}
      />
      <polygon
        points={polygon([outer[1], outer[2], br, tr])}
        fill={palette.frameShade}
      />
      <polygon
        points={polygon([outer[2], outer[3], bl, br])}
        fill={palette.frame}
      />
      <polygon
        points={polygon([outer[3], outer[0], tl, bl])}
        fill={palette.frame}
      />

      {/* inner bevel catches the light on three sides */}
      <g strokeWidth={3} strokeLinecap="round" fill="none">
        <line
          x1={tl[0] + 2}
          y1={tl[1] + 1}
          x2={tr[0] - 1}
          y2={tr[1] + 1}
          stroke={palette.copper}
          opacity={0.7}
        />
        <line
          x1={tr[0] - 1}
          y1={tr[1] + 2}
          x2={br[0] - 1}
          y2={br[1] - 2}
          stroke={palette.copper}
        />
        <line
          x1={br[0] - 2}
          y1={br[1] - 1}
          x2={bl[0] + 2}
          y2={bl[1] - 1}
          stroke={palette.creamWarm}
          opacity={0.75}
        />
      </g>
    </g>
  );
};
