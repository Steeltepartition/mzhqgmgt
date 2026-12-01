/**
 * Edit decision list of one part of «Что будет, если война закончится
 * завтра?» as JSON: every shot with its frames, the words spoken over it and
 * the picture events tied to those words (kept next to the shot in SHOTS).
 */
import { CAPTION } from "../src/part1/KaraokeCaption";
import { frameAt } from "../src/part1/Shot";
import type { CaptionChunk, TimedWord } from "../src/part1/timing";

type EdlShot = {
  readonly id: string;
  readonly start: number;
  readonly picture: readonly string[];
};

export const writeEdl = (film: {
  readonly title: string;
  readonly fps: number;
  readonly frames: number;
  readonly shots: readonly EdlShot[];
  readonly words: readonly TimedWord[];
  readonly chunks: readonly CaptionChunk[];
}): void => {
  const total = film.frames;
  const shots = film.shots.map((shot, index) => {
    const next = film.shots[index + 1];
    const startFrame = frameAt(shot.start, film.fps);
    const endFrame = next ? frameAt(next.start, film.fps) : total;
    const words = film.words.filter(
      (word) =>
        word.start - CAPTION.lead >= shot.start - 1e-6 &&
        (!next || word.start - CAPTION.lead < next.start - 1e-6),
    );
    return {
      index: index + 1,
      id: shot.id,
      start: Number(shot.start.toFixed(3)),
      end: Number((next ? next.start : total / film.fps).toFixed(3)),
      startFrame,
      endFrame,
      seconds: Number(((endFrame - startFrame) / film.fps).toFixed(2)),
      transition: "cut",
      narration: words.map((word) => word.text).join(" "),
      picture: shot.picture,
    };
  });

  const report = {
    film: film.title,
    status: "FINAL_FORCED_ALIGNED",
    frame: { width: 1080, height: 1920, fps: film.fps, frames: total },
    safeZone: {
      captions: {
        centerX: CAPTION.centerX,
        centerY: CAPTION.centerY,
        maxWidth: CAPTION.maxWidth,
        xRange: [CAPTION.centerX - CAPTION.maxWidth / 2, CAPTION.centerX + CAPTION.maxWidth / 2],
        note: "three-line captions span about y 1146-1418",
      },
      reserved: { top: 210, bottom: 480, rightRail: 150 },
    },
    captions: { chunks: film.chunks.length, words: film.words.length, wordsPerChunk: [2, 4] },
    shots,
  };

  process.stdout.write(`${JSON.stringify(report, null, 1)}\n`);
};
