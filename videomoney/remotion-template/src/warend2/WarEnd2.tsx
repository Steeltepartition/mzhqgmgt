import React from "react";
import type { Part1Props } from "../part1/Part1";
import { cutAt, Film, type FilmShot } from "../warend/Film";
import {
  EmptyFlatScene,
  EntranceScene,
  FamilyScene,
  ReturnScene,
  ThousandsScene,
} from "./scenes/Act1";
import { FistScene, JobsScene, NoPayScene, PayScene } from "./scenes/Act2";
import {
  FightScene,
  KnifeScene,
  NewsScene,
  PoliceScene,
  ShotsScene,
} from "./scenes/Act3";
import {
  BagsScene,
  OutroScene,
  SouvenirScene,
  WeaponsScene,
} from "./scenes/Act4";
import { at, CHUNKS, DURATION, WORDS } from "./timing";

/** «Что будет, если война закончится завтра?», part 2: they come home. */

export const WAREND2_FPS = 30;
export const WAREND2_FRAMES = Math.ceil(DURATION * WAREND2_FPS) + 1;
export const WAREND2_AUDIO = "warend2/voiceover-warend-part2.mp3";

export type WarEnd2Props = Part1Props;

const cut = (word: string, nth = 1): number => cutAt(at(word, nth));

export const SHOTS: readonly FilmShot[] = [
  {
    id: "return",
    start: 0,
    scene: ReturnScene,
    picture: [
      "«Они» — three men with kit bags walk towards the city at dawn, their backs to us",
      "«возвращаются.» — the windows of the city come on",
    ],
  },
  {
    id: "thousands",
    start: cut("Сотни"),
    scene: ThousandsScene,
    picture: [
      "«Сотни тысяч.» — rows of men fill the field from the horizon, one row after another",
      "«Одновременно.» — the four near rows arrive together",
    ],
  },
  {
    id: "family",
    start: cut("Кто-то"),
    scene: FamilyScene,
    picture: [
      "«Кто-то — к» — a soldier on the landing; the door of the flat opens onto a lit room",
      "«жене» — the wife in the doorway",
      "«и детям.» — the child, arms up",
    ],
  },
  {
    id: "empty-flat",
    start: cut("Кто-то", 2),
    scene: EmptyFlatScene,
    picture: [
      "«Кто-то —» — a dark room, a man with his back to us, his bag on the floor",
      "«в пустую квартиру.» — the bare bulb comes on: pale squares on the wall where pictures hung",
    ],
  },
  {
    id: "entrance",
    start: cut("А"),
    scene: EntranceScene,
    picture: [
      "«А кто-то —» — a man walks up to the entrance of a panel house",
      "«в тот же подъезд,» — the lamp over the door comes on",
      "«из которого уходил» — a memory: the same man in the same doorway",
      "«под конвоем.» — two policemen at his sides",
    ],
  },
  {
    id: "pay",
    start: cut("На"),
    scene: PayScene,
    picture: [
      "«На фронте платили» — two stacks on a desk, «ДОМА» and «ФРОНТ», level with each other",
      "«в три-четыре» — the front stack grows to ×3, then ×4",
      "«раза больше.» — it stays four times as tall",
    ],
  },
  {
    id: "no-pay",
    start: cut("Дома"),
    scene: NoPayScene,
    picture: [
      "«Дома такой» — the soldier and the small home stack; the tall stack as a thought",
      "«зарплаты нет.» — the cross lands on the thought, his face falls",
    ],
  },
  {
    id: "jobs",
    start: cut("Работа"),
    scene: JobsScene,
    picture: [
      "«Работа уже» — three people at their screens behind a counter",
      "«занята.» — the plate «МЕСТ НЕТ»",
    ],
  },
  {
    id: "fist",
    start: cut("А", 2),
    scene: FistScene,
    picture: [
      "«А привычка решать всё» — an open hand reaches in",
      "«силой —» — it closes into a fist",
      "«осталась.» — the fist stays, the light goes down",
    ],
  },
  {
    id: "fight",
    start: cut("Первые"),
    scene: FightScene,
    picture: [
      "«Первые» — two men under a yard lamp at night",
      "«драки» — one shoves the other",
      "«появляются уже через неделю.» — the calendar leaf «НЕДЕЛЯ 1» on «через»",
    ],
  },
  {
    id: "knife",
    start: cut("Потом"),
    scene: KnifeScene,
    picture: [
      "«Потом —» — a fist with a knife comes in from the side",
      "«поножовщина.» — the light runs along the blade",
    ],
  },
  {
    id: "shots",
    start: cut("Потом", 2),
    scene: ShotsScene,
    picture: [
      "«Потом —» — the yard at night, almost every window lit",
      "«выстрелы» — three flashes between the houses",
      "«во дворах.» — the windows go dark one after another",
    ],
  },
  {
    id: "police",
    start: cut("Полиция"),
    scene: PoliceScene,
    picture: [
      "«Полиция» — an officer at a lectern",
      "«говорит, что» — a speech bubble with a tick",
      "«ситуация под контролем».» — the plate «ПОД КОНТРОЛЕМ» on the lectern",
    ],
  },
  {
    id: "news",
    start: cut("Но"),
    scene: NewsScene,
    picture: [
      "«Но каждый вечер» — the hero on the sofa in front of the news: first evening, a fight",
      "«новости становятся» — second evening: a knife, the tag «СРОЧНО»",
      "«жёстче.» — third evening: a pistol, the screen turns dark red",
    ],
  },
  {
    id: "bags",
    start: cut("И", 2),
    scene: BagsScene,
    picture: [
      "«И самое страшное —» — three kit bags on the platform by the train, one on each word",
      "«никто не знает,» — a large accent question mark over them",
    ],
  },
  {
    id: "weapons",
    start: cut("сколько"),
    scene: WeaponsScene,
    picture: [
      "«сколько» — one bag up close",
      "«оружия приехало» — it turns see-through: a pistol, a grenade, a magazine",
      "«вместе с ними.» — the bags next to it show theirs",
    ],
  },
  {
    id: "souvenir",
    start: cut("На", 2),
    scene: SouvenirScene,
    picture: ["««На память».» — a shelf at home: a helmet, a pistol, the tag «НА ПАМЯТЬ»"],
  },
  {
    id: "outro",
    start: cut("Продолжение"),
    scene: OutroScene,
    picture: [
      "«Продолжение —» — the entrance at night; the lamp comes on over a man waiting by the door",
      "«в третьей части.» — the plate «ЧАСТЬ 3»",
    ],
  },
];

export const WarEnd2: React.FC<WarEnd2Props> = (props) => (
  <Film
    {...props}
    shots={SHOTS}
    words={WORDS}
    chunks={CHUNKS}
    voiceover={WAREND2_AUDIO}
  />
);
