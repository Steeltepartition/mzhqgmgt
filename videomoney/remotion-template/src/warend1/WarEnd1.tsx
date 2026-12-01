import React from "react";
import type { Part1Props } from "../part1/Part1";
import { cutAt, Film, type FilmShot } from "../warend/Film";
import {
  DecreeScene,
  HookScene,
  NotTalksScene,
  NotYearScene,
} from "./scenes/Act1";
import {
  AliveScene,
  CallScene,
  EuphoriaScene,
  StreetScene,
} from "./scenes/Act2";
import {
  AwaitedScene,
  BarsScene,
  DayThreeScene,
  StationScene,
  TrainsScene,
} from "./scenes/Act3";
import {
  HomeScene,
  OutroScene,
  PlatformScene,
  QuestionScene,
} from "./scenes/Act4";
import { at, CHUNKS, DURATION, WORDS } from "./timing";

/**
 * «Что будет, если война закончится завтра?», part 1. Built on the Part 1
 * machinery: shots cut on the first word of their phrase, karaoke captions
 * from the forced alignment, one layer of grain over everything.
 */

export const WAREND1_FPS = 30;
export const WAREND1_FRAMES = Math.ceil(DURATION * WAREND1_FPS) + 1;
export const WAREND1_AUDIO = "warend1/voiceover-warend-part1.mp3";

export type WarEnd1Props = Part1Props;

const cut = (word: string, nth = 1): number => cutAt(at(word, nth));

export const SHOTS: readonly FilmShot[] = [
  {
    id: "hook",
    start: 0,
    scene: HookScene,
    picture: [
      "«Что будет, если война» — the front at night: a tank, smoke, tracers, fire beyond the horizon",
      "«закончится» — the tracers and the fire die down, the gun comes down",
      "«завтра?» — a calendar leaf «ЗАВТРА» with a question mark",
    ],
  },
  {
    id: "not-year",
    start: cut("Не"),
    scene: NotYearScene,
    picture: [
      "«Не через» — a calendar «ГОД», an hourglass running",
      "«год.» — the cross lands on the calendar",
    ],
  },
  {
    id: "not-talks",
    start: cut("Не", 2),
    scene: NotTalksScene,
    picture: [
      "«Не после» — two delegates at a table, the first speech bubble",
      "«долгих» — the second bubble answers, the hourglass keeps running",
      "«переговоров.» — the cross lands on the table",
    ],
  },
  {
    id: "decree",
    start: cut("А"),
    scene: DecreeScene,
    picture: [
      "«А внезапно.» — the sheet «УКАЗ» drops in",
      "«Одним» — the stamp comes down",
      "«указом.» — it hits; the seal stays on the sheet",
    ],
  },
  {
    id: "euphoria",
    start: cut("Первые"),
    scene: EuphoriaScene,
    picture: [
      "«Первые часы —» — the city at night, the timer counts 00:00 → 03:00, windows come on",
      "«эйфория.» — fireworks open over the roofs, almost every window is lit",
    ],
  },
  {
    id: "street",
    start: cut("Люди"),
    scene: StreetScene,
    picture: [
      "«Люди» — three people under a street lamp, the hero in the middle; one throws his arms up",
      "«плачут на улицах.» — tears run down their faces",
    ],
  },
  {
    id: "call",
    start: cut("Звонят"),
    scene: CallScene,
    picture: ["«Звонят родным.» — the phone: an incoming call, «МАМА»"],
  },
  {
    id: "alive",
    start: cut("Он"),
    scene: AliveScene,
    picture: [
      "«Он живой.» — the hero with the phone at his ear; a bubble with a soldier and a tick",
      "«Он едет».» — a second bubble with a train; the hero smiles through a tear",
    ],
  },
  {
    id: "day-three",
    start: cut("Но"),
    scene: DayThreeScene,
    picture: [
      "«Но уже» — calendar leaves «ДЕНЬ 1» and «ДЕНЬ 2»",
      "«на третий день» — leaf 3 with the dark-accent band",
    ],
  },
  {
    id: "station",
    start: cut("вокзалы"),
    scene: StationScene,
    picture: [
      "«вокзалы» — the station at dawn, people at its doors",
      "«перестают справляться.» — the square fills up row by row until the doors are gone",
    ],
  },
  {
    id: "trains",
    start: cut("Поезда"),
    scene: TrainsScene,
    picture: [
      "«Поезда» — a train on the far line",
      "«идут» — a second one comes the other way on the middle line",
      "«один за другим.» — a third passes close to the camera",
    ],
  },
  {
    id: "awaited",
    start: cut("В"),
    scene: AwaitedScene,
    picture: [
      "«В них —» — the side of a carriage: two lit windows with soldiers, a third one dark",
      "«не только те,» — a silhouette shows in the dark window",
      "«кого ждали.» — the soldiers wave",
    ],
  },
  {
    id: "bars",
    start: cut("В", 2),
    scene: BarsScene,
    picture: [
      "«В них — те,» — the dark window up close, a silhouette with a rim of light",
      "«кого ещё вчера» — the light in the window goes cold",
      "«держали за решёткой.» — bars come down over the window",
    ],
  },
  {
    id: "platform",
    start: cut("И"),
    scene: PlatformScene,
    picture: [
      "«И пока все» — the platform by the train: the hero and a soldier, another couple further away",
      "«обнимаются на перронах…» — they embrace",
    ],
  },
  {
    id: "question",
    start: cut("никто"),
    scene: QuestionScene,
    picture: [
      "«никто не задаёт» — a lone dark figure appears in the lit carriage door",
      "«главный вопрос.» — a large accent question mark rises next to it",
    ],
  },
  {
    id: "home",
    start: cut("Что", 2),
    scene: HomeScene,
    picture: [
      "«Что будет,» — a panel house at night, the hero in a lit window",
      "«когда эти люди» — three figures walk up to it, one on each word",
      "«окажутся дома?» — the entrance opens onto the lit stairwell",
    ],
  },
  {
    id: "outro",
    start: cut("Продолжение"),
    scene: OutroScene,
    picture: [
      "«Продолжение —» — the door of a flat; the peephole lights up",
      "«во второй части.» — the plate «ЧАСТЬ 2»",
    ],
  },
];

export const WarEnd1: React.FC<WarEnd1Props> = (props) => (
  <Film
    {...props}
    shots={SHOTS}
    words={WORDS}
    chunks={CHUNKS}
    voiceover={WAREND1_AUDIO}
  />
);
