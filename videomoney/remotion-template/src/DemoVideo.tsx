import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Grain } from "./fx/Grain";
import { MirrorScene } from "./scenes/MirrorScene";
import { TitleScene } from "./scenes/TitleScene";
import { Caption } from "./text/Caption";

export const DEMO_SECONDS = { title: 2.5, mirror: 8, fade: 0.4 } as const;

/**
 * How a film is assembled: scenes in a TransitionSeries with short fades,
 * captions inside the scene they belong to, one grain layer over everything.
 */
export const DemoVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={DEMO_SECONDS.title * fps}>
          <TitleScene title="Последний час" kicker="00:59:59" grain={false} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: DEMO_SECONDS.fade * fps })}
        />
        <TransitionSeries.Sequence durationInFrames={DEMO_SECONDS.mirror * fps}>
          <MirrorScene startSeconds={3599} grain={false} />
          <Sequence from={0.8 * fps} durationInFrames={2.8 * fps}>
            <Caption text="В зеркале появился таймер" highlight={["таймер"]} />
          </Sequence>
          <Sequence from={4 * fps} durationInFrames={3.6 * fps}>
            <Caption text="И он уже идёт" highlight={["идёт"]} />
          </Sequence>
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Grain />
    </AbsoluteFill>
  );
};
