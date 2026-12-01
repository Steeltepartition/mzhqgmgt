import React from "react";
import type { Part1Props } from "../part1/Part1";
import { cutAt, Film, type FilmShot } from "../warend/Film";
import {
  BossScene,
  ColonyScene,
  ContractScene,
  LandingScene,
  NotBegunScene,
  PeaceScene,
} from "./scenes/Act1";
import {
  AnotherScene,
  SleeplessScene,
  SnapScene,
  WaitingScene,
} from "./scenes/Act2";
import {
  AdmitScene,
  HospitalScene,
  MadeItScene,
  OverloadScene,
  SilenceScene,
} from "./scenes/Act3";
import {
  AfterScene,
  MirrorFinalScene,
  OneDayScene,
  QuestionScene,
  YearsScene,
} from "./scenes/Act4";
import { at, CHUNKS, DURATION, WORDS } from "./timing";

/** «Что будет, если война закончится завтра?», part 3: what comes instead of the war. */

export const WAREND3_FPS = 30;
export const WAREND3_FRAMES = Math.ceil(DURATION * WAREND3_FPS) + 1;
export const WAREND3_AUDIO = "warend3/voiceover-warend-part3.mp3";

export type WarEnd3Props = Part1Props;

const cut = (word: string, nth = 1): number => cutAt(at(word, nth));

export const SHOTS: readonly FilmShot[] = [
  {
    id: "peace",
    start: 0,
    scene: PeaceScene,
    picture: [
      "«Война» — the front of part 1 at dawn: the tank with its gun down, the helmet, thin smoke",
      "«закончилась.» — a bird lands on the barrel",
    ],
  },
  {
    id: "not-begun",
    start: cut("Но"),
    scene: NotBegunScene,
    picture: [
      "«Но мир» — the hero from behind, looking up at the plate «МИР»",
      "«ещё» — under it a counter at 00:00:00",
      "«не начался.» — the counter does not start; its digits dim",
    ],
  },
  {
    id: "contract",
    start: cut("Бывшие"),
    scene: ContractScene,
    picture: [
      "«Бывшие заключённые,» — a dark figure behind the bars of a cell window",
      "«которым срок» — the sheet «СРОК»",
      "«заменили» — the sheet «КОНТРАКТ» slides over it",
      "«контрактом,» — the stamp comes down on the contract; the bars go up",
    ],
  },
  {
    id: "colony",
    start: cut("вчера"),
    scene: ColonyScene,
    picture: [
      "«вчера сидели в колонии.» — plate «ВЧЕРА»: three men behind the fence of a colony, barrack and guard tower, the searchlight sweeps",
    ],
  },
  {
    id: "landing",
    start: cut("Сегодня"),
    scene: LandingScene,
    picture: [
      "«Сегодня —» — plate «СЕГОДНЯ»: the landing and the door of flat 47",
      "«стоят» — two dark figures by the door",
      "«в твоём подъезде.» — the peephole lights up: someone is looking out",
    ],
  },
  {
    id: "boss",
    start: cut("Завтра"),
    scene: BossScene,
    picture: [
      "«Завтра — могут» — plate «ЗАВТРА»: one of them on the steps of the entrance, two neighbours in front of him",
      "«решать,» — he puts his hands on his hips, the lamp over the door brightens",
      "«кто здесь главный.» — the neighbours step aside, heads down",
    ],
  },
  {
    id: "waiting",
    start: cut("Семьи"),
    scene: WaitingScene,
    picture: [
      "«Семьи ждут» — the wife and the child look at a framed photo of a smiling soldier",
      "«одного человека.» — the light gathers on the photo",
    ],
  },
  {
    id: "another",
    start: cut("А"),
    scene: AnotherScene,
    picture: [
      "«А возвращается» — the door opens: a dark figure against the light, the photo on the wall next to it",
      "«совсем другой.» — the sign «≠» between the photo and the figure",
    ],
  },
  {
    id: "sleepless",
    start: cut("Тот"),
    scene: SleeplessScene,
    picture: [
      "«Тот, кто» — a bed from above at night, the clock at 03:17, eyes wide open",
      "«не может спать» — the eyes dart; the clock turns to 03:18",
      "«без звука» — a thought bubble, empty",
      "«выстрелов.» — three bursts flash in it",
    ],
  },
  {
    id: "snap",
    start: cut("Тот", 2),
    scene: SnapScene,
    picture: [
      "«Тот, кто срывается от любого» — a man in a room, a door moving in the draught behind him",
      "«громкого» — the door slams: bursts along its edge, he flinches",
      "«хлопка.» — he turns on it, fist raised, face angry",
    ],
  },
  {
    id: "overload",
    start: cut("Полиция"),
    scene: OverloadScene,
    picture: [
      "«Полиция уже» — an officer at a desk between piles of reports",
      "«не успевает.» — the piles grow past his shoulders, his eyes dart, his face turns scared",
    ],
  },
  {
    id: "hospitals",
    start: cut("Больницы"),
    scene: HospitalScene,
    picture: [
      "«Больницы — тоже.» — a hospital at night; the crowd at its doors grows row by row, as at the station in part 1",
    ],
  },
  {
    id: "silence",
    start: cut("А", 2),
    scene: SilenceScene,
    picture: [
      "«А государство» — the empty state lectern with the flag; a speech bubble with three dots",
      "«молчит.» — the dots go out one by one",
    ],
  },
  {
    id: "admit",
    start: cut("Потому"),
    scene: AdmitScene,
    picture: [
      "«Потому что» — on the official's desk, the sheet «ПРОБЛЕМА» with an empty signature line",
      "«признать проблему —» — a hand with a pen reaches for the line",
      "«значит признать,» — the hand draws back",
    ],
  },
  {
    id: "made-it",
    start: cut("что", 2),
    scene: MadeItScene,
    picture: [
      "«что оно» — the sheet slides aside: under it the «КОНТРАКТ» of the first act",
      "«само» — the state seal on the contract grows",
      "«её создало.» — the stamp that put it there stands on the desk",
    ],
  },
  {
    id: "one-day",
    start: cut("Война", 2),
    scene: OneDayScene,
    picture: [
      "«Война закончилась» — the stamped decree «УКАЗ» of part 1",
      "«за один день.» — one calendar leaf, «ДЕНЬ 1»",
    ],
  },
  {
    id: "after",
    start: cut("А", 3),
    scene: AfterScene,
    picture: [
      "«А то, что начнётся» — the house of part 1 at night, the hero in his window; three dark figures appear in the yard, facing us",
      "«после неё…» — the windows of the house go dark one after another",
    ],
  },
  {
    id: "years",
    start: cut("будет"),
    scene: YearsScene,
    picture: [
      "«будет длиться» — calendar leaves «ГОД 1», «ГОД 2»",
      "«годами.» — «ГОД 3», 4, 5, going off into the distance",
    ],
  },
  {
    id: "question",
    start: cut("И"),
    scene: QuestionScene,
    picture: [
      "«И главный вопрос» — a large accent question mark",
      "«теперь не» — a picture card: the first frame of part 1, the tank and the leaf «ЗАВТРА ?»",
      "«когда закончится война».» — the cross lands on the card",
    ],
  },
  {
    id: "mirror",
    start: cut("А", 4),
    scene: MirrorFinalScene,
    picture: [
      "«А «сможем ли мы пережить то,» — the reference frame of the style: the hero at the mirror, his scared reflection, the counter still at 00:00:00",
      "«что придёт» — two dark figures appear in the glass behind him; his reflection looks at them",
      "«вместо неё».» — hold",
    ],
  },
];

export const WarEnd3: React.FC<WarEnd3Props> = (props) => (
  <Film
    {...props}
    shots={SHOTS}
    words={WORDS}
    chunks={CHUNKS}
    voiceover={WAREND3_AUDIO}
  />
);
