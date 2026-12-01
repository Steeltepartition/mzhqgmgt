import React from "react";
import { palette } from "../theme";

/**
 * Seven-segment display drawn as rounded strokes, like the timer in the
 * reference. Accepts digits, ":" and "-". Local units: panel height = 65.
 */

export type TimerDisplayProps = {
  /** Panel centre in parent units. */
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  /** e.g. "00:59:59". */
  readonly value: string;
  /** Set to false on alternate half-seconds to blink the colons. */
  readonly colon?: boolean;
  /** 0..1, dims the digits (for flicker or a switched-off display). */
  readonly glow?: number;
};

const SEGMENTS: Record<string, string> = {
  "0": "abcdef",
  "1": "bc",
  "2": "abged",
  "3": "abgcd",
  "4": "fgbc",
  "5": "afgcd",
  "6": "afgedc",
  "7": "abc",
  "8": "abcdefg",
  "9": "abfgcd",
  "-": "g",
  " ": "",
};

const W = 20;
const H = 35;
const STROKE = 3.6;
const GAP = 6;
const COLON = 18;
const PAD_X = 22;
const PANEL_H = 65;

const x0 = STROKE / 2;
const x1 = W - STROKE / 2;
const y0 = STROKE / 2;
const ym = H / 2;
const y1 = H - STROKE / 2;

const LINES: Record<string, readonly [number, number, number, number]> = {
  a: [x0, y0, x1, y0],
  b: [x1, y0, x1, ym],
  c: [x1, ym, x1, y1],
  d: [x0, y1, x1, y1],
  e: [x0, ym, x0, y1],
  f: [x0, y0, x0, ym],
  g: [x0, ym, x1, ym],
};

type Glyph =
  | { readonly kind: "digit"; readonly x: number; readonly segments: string }
  | { readonly kind: "colon"; readonly x: number };

const layout = (value: string) => {
  const glyphs: Glyph[] = [];
  let cursor = 0;
  let previous: Glyph["kind"] | null = null;
  for (const char of value) {
    if (char === ":") {
      glyphs.push({ kind: "colon", x: cursor + COLON / 2 });
      cursor += COLON;
      previous = "colon";
    } else {
      if (previous === "digit") {
        cursor += GAP;
      }
      glyphs.push({ kind: "digit", x: cursor, segments: SEGMENTS[char] ?? "" });
      cursor += W;
      previous = "digit";
    }
  }
  return { glyphs, width: cursor };
};

export const timerPanelWidth = (value: string) =>
  layout(value).width + PAD_X * 2;

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  x,
  y,
  scale = 1,
  value,
  colon = true,
  glow = 1,
}) => {
  const { glyphs, width } = layout(value);
  const panelW = width + PAD_X * 2;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale}) translate(${-panelW / 2} ${-PANEL_H / 2})`}
    >
      {/* same shape shifted down-left: reads as a lit edge, the "offset double" of the style */}
      <rect
        x={-5}
        y={4}
        width={panelW}
        height={PANEL_H}
        rx={13}
        fill={palette.creamWarm}
      />
      <rect width={panelW} height={PANEL_H} rx={13} fill={palette.panel} />
      <g
        transform={`translate(${PAD_X} ${(PANEL_H - H) / 2})`}
        stroke={palette.cream}
        strokeWidth={STROKE}
        strokeLinecap="round"
        fill={palette.cream}
        opacity={glow}
      >
        {glyphs.map((glyph, index) =>
          glyph.kind === "colon" ? (
            <g key={index} stroke="none" opacity={colon ? 1 : 0.18}>
              <circle cx={glyph.x} cy={H * 0.29} r={2.7} />
              <circle cx={glyph.x} cy={H * 0.73} r={2.7} />
            </g>
          ) : (
            <g key={index} transform={`translate(${glyph.x} 0)`}>
              {glyph.segments.split("").map((segment) => {
                const [ax, ay, bx, by] = LINES[segment];
                return <line key={segment} x1={ax} y1={ay} x2={bx} y2={by} />;
              })}
            </g>
          ),
        )}
      </g>
    </g>
  );
};

/** Seconds -> "HH:MM:SS", clamped at zero. */
export const formatTimer = (totalSeconds: number): string => {
  const s = Math.max(0, Math.floor(totalSeconds));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
};
