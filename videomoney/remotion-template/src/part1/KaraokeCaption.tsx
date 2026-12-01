import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, palette } from "../theme";
import { clamp, easeOut } from "./anim";
import {
  CHUNKS,
  WORDS,
  type CaptionChunk,
  type TimedWord,
} from "./timing";

/**
 * Karaoke captions: 2-4 words at a time, the word being spoken turns to the
 * accent colour. Timing comes from the forced alignment of the voiceover.
 *
 * Placement keeps clear of the TikTok / Shorts / Reels interface: the block is
 * centred on CAPTION.centerY and never wider than CAPTION.maxWidth.
 */

export const CAPTION = {
  /** Vertical centre of the block, px from the top of the 1920 px frame. */
  centerY: 1282,
  /** Centre of the area left free by the right-hand button rail (x 140-900). */
  centerX: 520,
  /** Lines are pre-broken in the timing data to fit this width. */
  maxWidth: 760,
  fontSize: 84,
  lineHeight: 1.09,
  /** Seconds the picture leads the sound: under one frame. */
  lead: 0.03,
  /** A chunk leaves the screen this long after its last word if nothing follows. */
  linger: 0.6,
} as const;

/**
 * Same tolerance as frameAt() in Shot.tsx: a word that starts exactly on a
 * frame must not slip to the next one through float rounding.
 */
const EPS = 1e-6;

const visibleChunk = (
  t: number,
  chunks: readonly CaptionChunk[],
): CaptionChunk | null => {
  let current: CaptionChunk | null = null;
  for (const chunk of chunks) {
    if (t >= chunk.start - CAPTION.lead - EPS) {
      current = chunk;
    } else {
      break;
    }
  }
  if (!current) {
    return null;
  }
  return t < current.end + CAPTION.linger ? current : null;
};

export type KaraokeCaptionProps = {
  /** Timing of another film; Part 1 by default. */
  readonly words?: readonly TimedWord[];
  readonly chunks?: readonly CaptionChunk[];
};

export const KaraokeCaption: React.FC<KaraokeCaptionProps> = ({
  words = WORDS,
  chunks = CHUNKS,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const chunk = visibleChunk(t, chunks);
  if (!chunk) {
    return null;
  }

  const local = t - (chunk.start - CAPTION.lead);
  const enter = interpolate(local, [0, 0.1], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const order = chunk.lines.reduce<number[]>((all, line) => all.concat(line), []);
  const size = CAPTION.fontSize * chunk.scale;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: CAPTION.centerX - CAPTION.maxWidth / 2 - 60,
          width: CAPTION.maxWidth + 120,
          top: CAPTION.centerY,
          transform: `translateY(-50%) translateY(${(1 - enter) * 10}px)`,
          textAlign: "center",
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: size,
          lineHeight: CAPTION.lineHeight,
          letterSpacing: "0.005em",
          color: palette.cream,
          // the style's hard offset shadow, cast by letters and their outline alike
          filter: `drop-shadow(-5px 7px 0 ${palette.ink})`,
        }}
      >
        {chunk.lines.map((line, lineIndex) => (
          <div key={lineIndex} style={{ whiteSpace: "nowrap" }}>
            {line.map((wordIndex) => {
              const word = words[wordIndex];
              const next = order[order.indexOf(wordIndex) + 1];
              const from = word.start - CAPTION.lead;
              const until =
                next === undefined ? Infinity : words[next].start - CAPTION.lead;
              const active = t >= from - EPS && t < until - EPS;
              const pop = active
                ? interpolate(t - from, [0, 0.08], [0, 1], {
                    ...clamp,
                    easing: easeOut,
                  })
                : 0;
              // long words grow less, so the line never leaves the safe width
              const grow = Math.min(0.06, 0.62 / word.display.length);
              return (
                <span
                  key={wordIndex}
                  style={{
                    display: "inline-block",
                    margin: "0 0.12em",
                    color: active ? palette.captionActive : palette.cream,
                    WebkitTextStroke: `13px ${palette.ink}`,
                    paintOrder: "stroke fill",
                    transform: `scale(${1 + grow * pop})`,
                    transformOrigin: "50% 62%",
                  }}
                >
                  {word.display}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
