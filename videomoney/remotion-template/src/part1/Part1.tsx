import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Grain } from "../fx/Grain";
import { Vignette } from "../fx/Vignette";
import { palette } from "../theme";
import { CAPTION, KaraokeCaption } from "./KaraokeCaption";
import { SafeGuides } from "./SafeGuides";
import {
  ChannelsScene,
  HookScene,
  MorningScene,
  NightScene,
  NoStatementScene,
} from "./scenes/Act1";
import {
  ConstitutionScene,
  DoorsScene,
  ElectionsScene,
  OrderClearScene,
  OrdersScene,
} from "./scenes/Act2";
import {
  DecisionsScene,
  GroupsScene,
  HandoverScene,
  PillarsScene,
  PowersScene,
  ScaleScene,
} from "./scenes/Act3";
import {
  FinalScene,
  UpstairsScene,
  WakeScene,
  WorkScene,
} from "./scenes/Act4";
import { Shot } from "./Shot";
import { at, DURATION } from "./timing";

export const PART1_FPS = 30;
export const PART1_FRAMES = Math.ceil(DURATION * PART1_FPS) + 1;

type ShotSpec = {
  readonly id: string;
  /** Second the shot cuts in. */
  readonly start: number;
  /** Seconds of dissolve from the previous shot. */
  readonly fade?: number;
  readonly scene: React.FC;
};

/** A cut lands on the frame where the caption of the new phrase appears. */
const cut = (word: string, nth = 1): number => at(word, nth) - CAPTION.lead;

/**
 * Edit decision list of Part 1. Every shot starts on the first word of the
 * phrase it illustrates, so picture and caption change on the same frame.
 */
export const SHOTS: readonly ShotSpec[] = [
  { id: "hook", start: 0, scene: HookScene },
  { id: "night", start: cut("Допустим"), scene: NightScene },
  // the only dissolve: night turns into morning during the pause
  { id: "morning", start: cut("Утром") - 0.2, fade: 0.2, scene: MorningScene },
  { id: "channels", start: cut("В"), scene: ChannelsScene },
  { id: "no-statement", start: cut("Официального"), scene: NoStatementScene },
  { id: "doors", start: cut("Но"), scene: DoorsScene },
  { id: "orders", start: cut("Кто"), scene: OrdersScene },
  { id: "constitution", start: cut("По"), scene: ConstitutionScene },
  { id: "elections", start: cut("Досрочные"), scene: ElectionsScene },
  { id: "order-clear", start: cut("Кажется"), scene: OrderClearScene },
  { id: "powers", start: cut("Но", 2), scene: PowersScene },
  { id: "decisions", start: cut("Нужно"), scene: DecisionsScene },
  { id: "pillars", start: cut("чтобы", 2), scene: PillarsScene },
  { id: "handover", start: cut("Передача"), scene: HandoverScene },
  { id: "groups", start: cut("если", 2), scene: GroupsScene },
  { id: "scale", start: cut("одного"), scene: ScaleScene },
  { id: "upstairs", start: cut("и", 2), scene: UpstairsScene },
  { id: "wake", start: cut("ты", 2), scene: WakeScene },
  { id: "work", start: cut("и", 3), scene: WorkScene },
  { id: "final", start: cut("Что", 2), scene: FinalScene },
];

export type Part1Props = {
  readonly captions: boolean;
  readonly grain: boolean;
  /** Draws the platform interface zones over the picture, for checking only. */
  readonly guides: boolean;
  readonly audio: boolean;
  /** false leaves only the captions on black: used to measure where they land. */
  readonly picture: boolean;
};

/** Darkens the lower part of the frame so captions read on any shot. */
export const CaptionShade: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "linear-gradient(to bottom, rgba(18, 22, 40, 0) 55%, rgba(18, 22, 40, 0.34) 64%, rgba(18, 22, 40, 0.5) 76%, rgba(18, 22, 40, 0.62) 100%)",
    }}
  />
);

export const Part1: React.FC<Part1Props> = ({
  captions,
  grain,
  guides,
  audio,
  picture,
}) => {
  const { durationInFrames, fps } = useVideoConfig();
  const total = durationInFrames / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: picture ? palette.night : "#000" }}>
      {(picture ? SHOTS : []).map((shot, index) => {
        const next = SHOTS[index + 1];
        const Scene = shot.scene;
        return (
          <Shot
            key={shot.id}
            from={shot.start}
            to={next ? next.start + (next.fade ?? 0) : total}
            fade={shot.fade}
          >
            <Scene />
          </Shot>
        );
      })}
      {picture ? <CaptionShade /> : null}
      {picture ? <Vignette strength={0.3} /> : null}
      {captions ? <KaraokeCaption /> : null}
      {grain ? <Grain /> : null}
      {guides ? <SafeGuides /> : null}
      {audio ? <Html5Audio src={staticFile("part1/voiceover-part1.mp3")} /> : null}
    </AbsoluteFill>
  );
};
