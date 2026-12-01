import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Grain } from "../fx/Grain";
import { Vignette } from "../fx/Vignette";
import { CAPTION, KaraokeCaption } from "../part1/KaraokeCaption";
import { CaptionShade, type Part1Props } from "../part1/Part1";
import { SafeGuides } from "../part1/SafeGuides";
import { Shot } from "../part1/Shot";
import type { CaptionChunk, TimedWord } from "../part1/timing";
import { palette } from "../theme";

/**
 * One part of «Что будет, если война закончится завтра?» as a list of shots:
 * straight cuts on the first word of each phrase, karaoke captions from the
 * forced alignment, one layer of grain over everything.
 */

export type FilmShot = {
  readonly id: string;
  /** Second the shot cuts in. */
  readonly start: number;
  readonly scene: React.FC;
  /** What the picture does, word by word: goes into the edit decision list. */
  readonly picture: readonly string[];
};

/** A cut lands on the frame where the caption of the new phrase appears. */
export const cutAt = (wordStart: number): number => wordStart - CAPTION.lead;

export type FilmProps = Part1Props & {
  readonly shots: readonly FilmShot[];
  readonly words: readonly TimedWord[];
  readonly chunks: readonly CaptionChunk[];
  /** Voiceover, relative to public/. */
  readonly voiceover: string;
};

export const Film: React.FC<FilmProps> = ({
  captions,
  grain,
  guides,
  audio,
  picture,
  shots,
  words,
  chunks,
  voiceover,
}) => {
  const { durationInFrames, fps } = useVideoConfig();
  const total = durationInFrames / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: picture ? palette.night : "#000" }}>
      {(picture ? shots : []).map((shot, index) => {
        const next = shots[index + 1];
        const Scene = shot.scene;
        return (
          <Shot key={shot.id} from={shot.start} to={next ? next.start : total}>
            <Scene />
          </Shot>
        );
      })}
      {picture ? <CaptionShade /> : null}
      {picture ? <Vignette strength={0.3} /> : null}
      {captions ? <KaraokeCaption words={words} chunks={chunks} /> : null}
      {grain ? <Grain /> : null}
      {guides ? <SafeGuides /> : null}
      {audio ? <Html5Audio src={staticFile(voiceover)} /> : null}
    </AbsoluteFill>
  );
};
