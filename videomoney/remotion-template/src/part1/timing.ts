import { TIMING_DATA } from "./timing.data";

/**
 * Word and caption timing of the Part 1 voiceover. Every visual event in the
 * film is keyed to a spoken word through at(), so picture and captions share
 * one clock.
 */

export type TimedWord = {
  readonly i: number;
  readonly text: string;
  readonly display: string;
  readonly start: number;
  readonly end: number;
  readonly chunk: number;
};

export type CaptionChunk = {
  readonly i: number;
  readonly start: number;
  readonly end: number;
  /** Word indices per line. */
  readonly lines: readonly (readonly number[])[];
  readonly scale: number;
};

export type TimingData = {
  readonly duration: number;
  readonly words: readonly TimedWord[];
  readonly chunks: readonly CaptionChunk[];
};

const bare = (text: string) => text.toLowerCase().replace(/[^а-яё]/g, "");

/** Word lookup over one film's timing data. Each film builds its own. */
export const makeTiming = (data: TimingData, film: string) => {
  const find = (word: string, nth: number): TimedWord => {
    const wanted = bare(word);
    let seen = 0;
    for (const candidate of data.words) {
      if (bare(candidate.text) === wanted && ++seen === nth) {
        return candidate;
      }
    }
    throw new Error(`${film} timing: "${word}" #${nth} is not in the narration`);
  };
  return {
    WORDS: data.words,
    CHUNKS: data.chunks,
    DURATION: data.duration as number,
    /** Second at which the nth (1-based) occurrence of a spoken word starts. */
    at: (word: string, nth = 1): number => find(word, nth).start,
    /** Second at which that word stops sounding. */
    endOf: (word: string, nth = 1): number => find(word, nth).end,
  };
};

export const { WORDS, CHUNKS, DURATION, at, endOf } = makeTiming(
  TIMING_DATA,
  "Part 1",
);

/**
 * Head start of a picture event over its word, in seconds: two frames, so a
 * fade is already readable when the word begins.
 */
export const CUE = 0.07;
