import React, { useId } from "react";
import { palette } from "../theme";
import { polygon, safeId } from "./shapes";

/**
 * Backgrounds. The wall is never a flat fill: it is dark at the top, lit
 * around the subject and dark again at the floor, with hard-edged
 * geometric shadows on top.
 */

export type WallProps = {
  readonly width: number;
  readonly height: number;
  /** 0..1, horizontal position of the pool of light. */
  readonly lightX?: number;
  /** 0..1, how dark the frame edges get. */
  readonly falloff?: number;
};

export const Wall: React.FC<WallProps> = ({
  width,
  height,
  lightX = 0.5,
  falloff = 1,
}) => {
  const id = useId();
  const base = safeId(id, "wall");
  const sides = safeId(id, "wall-sides");
  const soft = safeId(id, "wall-soft");
  const edge = `rgba(28, 34, 52, ${0.24 * falloff})`;
  const cx = width * lightX;

  return (
    <g>
      <defs>
        <linearGradient id={base} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor="#3d4d5d" />
          <stop offset={0.05} stopColor="#465666" />
          <stop offset={0.12} stopColor="#485868" />
          <stop offset={0.2} stopColor="#5a6c78" />
          <stop offset={0.33} stopColor="#79868e" />
          <stop offset={0.41} stopColor={palette.wallGlow} />
          <stop offset={0.66} stopColor="#73848c" />
          <stop offset={0.745} stopColor="#76878f" />
          <stop offset={0.8} stopColor="#63747f" />
          <stop offset={0.86} stopColor="#4c5c6c" />
          <stop offset={0.94} stopColor="#37475a" />
          <stop offset={1} stopColor="#334456" />
        </linearGradient>
        <linearGradient id={sides} x1={0} y1={0} x2={1} y2={0}>
          <stop offset={0} stopColor={edge} />
          <stop offset={0.22} stopColor="rgba(28, 34, 52, 0)" />
          <stop offset={0.78} stopColor="rgba(28, 34, 52, 0)" />
          <stop offset={1} stopColor={edge} />
        </linearGradient>
        <filter id={soft} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={width * 0.04} />
        </filter>
      </defs>
      <rect width={width} height={height} fill={`url(#${base})`} />
      <rect width={width} height={height} fill={`url(#${sides})`} />
      {/* cone of light from above: both top corners fall into shadow */}
      <g filter={`url(#${soft})`} fill={palette.night} opacity={0.34 * falloff}>
        <polygon
          points={polygon([
            [-width * 0.1, -height * 0.05],
            [cx - width * 0.03, -height * 0.05],
            [-width * 0.1, height * 0.17],
          ])}
        />
        <polygon
          points={polygon([
            [cx + width * 0.03, -height * 0.05],
            [width * 1.1, -height * 0.05],
            [width * 1.1, height * 0.3],
          ])}
        />
      </g>
    </g>
  );
};

/** The room of the reference frame, in its 720 x 1280 coordinates. */
export const Bathroom: React.FC = () => {
  const id = useId();
  const dark = safeId(id, "side-dark");
  const lit = safeId(id, "side-lit");
  const corner = safeId(id, "corner");

  return (
    <g>
      <defs>
        <radialGradient
          id={corner}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={1090}
          r={230}
        >
          <stop offset={0} stopColor="rgba(28, 34, 52, 0.3)" />
          <stop offset={1} stopColor="rgba(28, 34, 52, 0)" />
        </radialGradient>
        <linearGradient
          id={dark}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={0}
          y2={400}
        >
          <stop offset={0} stopColor={palette.night} />
          <stop offset={0.4} stopColor="#30374a" />
          <stop offset={1} stopColor="#484d60" />
        </linearGradient>
        <linearGradient
          id={lit}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={350}
          x2={0}
          y2={1280}
        >
          <stop offset={0} stopColor="#5a596a" />
          <stop offset={0.27} stopColor="#666474" />
          <stop offset={0.5} stopColor="#5f6070" />
          <stop offset={0.6} stopColor="#565766" />
          <stop offset={0.66} stopColor="#434a5d" />
          <stop offset={0.8} stopColor="#333b4e" />
          <stop offset={1} stopColor="#31364a" />
        </linearGradient>
      </defs>

      <Wall width={720} height={1280} lightX={0.47} />
      {/* the pool of light does not reach the lower left corner */}
      <rect x={0} y={840} width={260} height={440} fill={`url(#${corner})`} />

      {/* flat panel on the left wall */}
      <rect
        x={-4}
        y={465}
        width={84}
        height={300}
        fill={palette.mauve}
        opacity={0.82}
      />

      {/* adjoining wall on the right: in shadow at the top, lit below a diagonal edge */}
      <rect x={655} y={0} width={65} height={1280} fill={`url(#${dark})`} />
      <polygon
        points={polygon([
          [655, 343],
          [720, 395],
          [720, 1280],
          [655, 1280],
        ])}
        fill={`url(#${lit})`}
      />

      {/* shadow the sink throws down the wall */}
      <polygon
        points={polygon([
          [168, 1085],
          [127, 1280],
          [720, 1280],
          [720, 1010],
          [655, 1060],
          [500, 1110],
        ])}
        fill={palette.shadow}
        opacity={0.5}
      />
    </g>
  );
};
