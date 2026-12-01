import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, palette, SAFE } from "../theme";

/**
 * On-screen text of the style: heavy rounded sans in cream, with the same
 * hard offset shadow the timer panel has. One or two accent words at most.
 */

export type CaptionProps = {
  readonly text: string;
  /** Words set on an accent plate. */
  readonly highlight?: readonly string[];
  readonly position?: "top" | "middle" | "bottom";
  readonly size?: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const bare = (word: string) =>
  word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

// accent plate behind the word: stays readable on any part of the picture
const highlighted: React.CSSProperties = {
  backgroundColor: palette.accent,
  borderRadius: "0.22em",
  padding: "0 0.18em",
  boxDecorationBreak: "clone",
};

export const Caption: React.FC<CaptionProps> = ({
  text,
  highlight = [],
  position = "bottom",
  size = 78,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marked = new Set(highlight.map(bare));
  const rise = interpolate(frame, [0, 0.3 * fps], [18, 0], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent:
          position === "top"
            ? "flex-start"
            : position === "middle"
              ? "center"
              : "flex-end",
        alignItems: "center",
        padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px`,
      }}
    >
      <div
        style={{
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.12,
          textAlign: "center",
          color: palette.cream,
          textShadow: `-4px 5px 0 ${palette.ink}, 0 0 28px rgba(18, 20, 35, 0.6)`,
          opacity: interpolate(frame, [0, 0.2 * fps], [0, 1], clamp),
          translate: `0px ${rise}px`,
        }}
      >
        {text.split(" ").map((word, index) => (
          <span
            key={index}
            style={marked.has(bare(word)) ? highlighted : undefined}
          >
            {word}{" "}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export type LabelProps = {
  readonly children: React.ReactNode;
  readonly size?: number;
};

/** Dark rounded plate with a cream edge, the same object as the timer panel. */
export const Label: React.FC<LabelProps> = ({ children, size = 44 }) => (
  <div
    style={{
      display: "inline-block",
      fontFamily: FONT.display,
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1,
      color: palette.cream,
      backgroundColor: palette.panel,
      padding: `${size * 0.42}px ${size * 0.7}px`,
      borderRadius: size * 0.5,
      boxShadow: `${-size * 0.16}px ${size * 0.13}px 0 ${palette.creamWarm}`,
    }}
  >
    {children}
  </div>
);
