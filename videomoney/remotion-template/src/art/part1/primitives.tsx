import React from "react";
import { FONT, palette } from "../../theme";

/**
 * Small building blocks shared by the Part 1 props. Pure SVG, no timeline
 * hooks: scenes animate them through props and wrapping <g> transforms.
 */

const f = (n: number) => Number(n.toFixed(2));

/** Five-point star as an SVG points string. */
export const starPoints = (
  cx: number,
  cy: number,
  outer: number,
  inner = outer * 0.42,
): string =>
  Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${f(cx + radius * Math.cos(angle))},${f(cy + radius * Math.sin(angle))}`;
  }).join(" ");

export const Star: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly fill?: string;
}> = ({ x, y, r, fill = palette.cream }) => (
  <polygon points={starPoints(x, y, r)} fill={fill} />
);

/** Tick drawn as a filled shape: the style has no strokes. */
export const Check: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly fill?: string;
}> = ({ x, y, size, fill = palette.cream }) => (
  <path
    transform={`translate(${x} ${y}) scale(${size})`}
    d="M-0.44 0.03L-0.27 -0.15L-0.1 0.03L0.28 -0.37L0.45 -0.2L-0.1 0.38Z"
    fill={fill}
  />
);

/** Cross drawn as two filled bars. */
export const Cross: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly fill?: string;
}> = ({ x, y, size, fill = palette.cream }) => (
  <g transform={`translate(${x} ${y}) rotate(45)`} fill={fill}>
    <rect
      x={-size / 2}
      y={-size * 0.11}
      width={size}
      height={size * 0.22}
      rx={size * 0.05}
    />
    <rect
      x={-size * 0.11}
      y={-size / 2}
      width={size * 0.22}
      height={size}
      rx={size * 0.05}
    />
  </g>
);

export type GlyphProps = {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly text: string;
  readonly fill?: string;
  readonly shadow?: string;
  readonly weight?: number;
  readonly anchor?: "start" | "middle" | "end";
  readonly family?: string;
  readonly spacing?: number;
};

/** Heavy letterform with the style's hard offset shadow (the "offset double"). */
export const Glyph: React.FC<GlyphProps> = ({
  x,
  y,
  size,
  text,
  fill = palette.cream,
  shadow = palette.ink,
  weight = 900,
  anchor = "middle",
  family = FONT.display,
  spacing = 0,
}) => {
  const common = {
    fontFamily: family,
    fontWeight: weight,
    fontSize: size,
    textAnchor: anchor,
    dominantBaseline: "central" as const,
    letterSpacing: spacing,
  };
  const offset = Math.max(2, size * 0.05);
  return (
    <g>
      {shadow === "none" ? null : (
        <text {...common} x={x - offset} y={y + offset * 1.25} fill={shadow}>
          {text}
        </text>
      )}
      <text {...common} x={x} y={y} fill={fill}>
        {text}
      </text>
    </g>
  );
};

export type PlateProps = {
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly size?: number;
  /** Overrides the estimated width. */
  readonly width?: number;
  readonly fill?: string;
  readonly edge?: string;
  readonly color?: string;
};

/** The timer-panel object as a caption plate: dark, rounded, with a lit edge. */
export const Plate: React.FC<PlateProps> = ({
  x,
  y,
  text,
  size = 36,
  width,
  fill = palette.panel,
  edge = palette.creamWarm,
  color = palette.cream,
}) => {
  const w = width ?? text.length * size * 0.67 + size * 1.5;
  const h = size * 1.75;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-w / 2 - size * 0.13}
        y={-h / 2 + size * 0.11}
        width={w}
        height={h}
        rx={size * 0.42}
        fill={edge}
      />
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={size * 0.42}
        fill={fill}
      />
      <text
        x={0}
        y={size * 0.04}
        fontFamily={FONT.display}
        fontWeight={700}
        fontSize={size}
        letterSpacing={size * 0.04}
        textAnchor="middle"
        dominantBaseline="central"
        fill={color}
      >
        {text}
      </text>
    </g>
  );
};

export type BubbleProps = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** Tail tip relative to the bubble centre. */
  readonly tail?: readonly [number, number];
  readonly fill?: string;
  readonly shade?: string;
  readonly children?: React.ReactNode;
};

/** Speech bubble: rounded body, straight tail, offset double for thickness. */
export const Bubble: React.FC<BubbleProps> = ({
  x,
  y,
  width,
  height,
  tail = [-width * 0.2, height * 0.85],
  fill = palette.porcelainLight,
  shade = palette.ink,
  children,
}) => {
  const body = (color: string) => (
    <g fill={color}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={Math.min(height * 0.36, 46)}
      />
      <polygon
        points={`${f(tail[0] - width * 0.09)},${f(height / 2 - 2)} ${f(tail[0] + width * 0.09)},${f(height / 2 - 2)} ${f(tail[0])},${f(tail[1])}`}
      />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform="translate(-6 8)">{body(shade)}</g>
      {body(fill)}
      {children}
    </g>
  );
};

/** Row of placeholder text bars, as in a message or a printed sheet. */
export const TextBars: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly widths: readonly number[];
  readonly height?: number;
  readonly gap?: number;
  readonly fill?: string;
  readonly opacity?: number;
}> = ({ x, y, widths, height = 12, gap = 14, fill = palette.stone, opacity = 1 }) => (
  <g fill={fill} opacity={opacity}>
    {widths.map((w, i) => (
      <rect
        key={i}
        x={x}
        y={y + i * (height + gap)}
        width={w}
        height={height}
        rx={height / 2}
      />
    ))}
  </g>
);
