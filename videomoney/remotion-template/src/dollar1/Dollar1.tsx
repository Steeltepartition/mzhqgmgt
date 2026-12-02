import React from "react";
import type { Part1Props } from "../part1/Part1";
import { cutAt, Film, type FilmShot } from "../warend/Film";
import {
  HookBoardScene,
  HookScalesScene,
  NotReformsScene,
  NotYearsScene,
  OvernightScene,
} from "./scenes/Act1";
import {
  AlmostFreeScene,
  AppOpenScene,
  EyesScene,
  FirstHoursScene,
  GoodsScene,
  SalaryScene,
  TurnsScene,
} from "./scenes/Act2";
import {
  ExchangesScene,
  HaltScene,
  LimitsScene,
  NobodyKnowsScene,
  PanicScene,
  ShopsCloseScene,
  WhatPriceScene,
} from "./scenes/Act3";
import {
  BuyCurrencyScene,
  DominoesScene,
  EconomistsScene,
  FasterScene,
  OutroScene,
  ThirdDayScene,
  VacationScene,
} from "./scenes/Act4";
import { at, CHUNKS, DURATION, WORDS } from "./timing";

/**
 * «Что будет, если завтра один доллар станет стоить ровно один рубль?», part 1.
 * Built on the same machinery as the «War ends» films (src/warend/Film.tsx):
 * cuts on the first word of a phrase, karaoke captions, one layer of grain.
 */

export const DOLLAR1_FPS = 30;
export const DOLLAR1_FRAMES = Math.ceil(DURATION * DOLLAR1_FPS) + 1;
export const DOLLAR1_AUDIO = "dollar1/voiceover-dollar-part1.mp3";

export type Dollar1Props = Part1Props;

const cut = (word: string, nth = 1): number => cutAt(at(word, nth));

export const SHOTS: readonly FilmShot[] = [
  {
    id: "hook-board",
    start: 0,
    scene: HookBoardScene,
    picture: [
      "«Что будет, если» — the rate board of an exchange office: USD 92.4x, EUR, CNY, the last digits wavering",
      "«завтра» — a calendar leaf «ЗАВТРА» with a question mark",
    ],
  },
  {
    id: "hook-scales",
    start: cut("один"),
    scene: HookScalesScene,
    picture: [
      "«один доллар» — a dollar coin drops into the left pan of the scales; in the right pan a stack of roubles, plate «92 ₽»",
      "«станет стоить» — the scales level out",
      "«ровно один» — the stack shrinks to a single coin, the plate counts down to «1 ₽», the beam wobbles",
      "«рубль?» — the scales balance again, «=» between the pans; the board above rolls over to 1.00",
    ],
  },
  {
    id: "not-years",
    start: cut("Не"),
    scene: NotYearsScene,
    picture: [
      "«Не через двадцать» — a pile of calendars, the top leaf «20 ЛЕТ», an hourglass running",
      "«лет.» — the cross lands on the calendar",
    ],
  },
  {
    id: "not-reforms",
    start: cut("Не", 2),
    scene: NotReformsScene,
    picture: [
      "«Не после десятилетий» — three papers «РЕФОРМА», one per word, over a desk where the piles keep growing",
      "«реформ.» — the cross lands on them",
    ],
  },
  {
    id: "overnight",
    start: cut("А"),
    scene: OvernightScene,
    picture: [
      "«А внезапно.» — an exchange kiosk at night, the clock at 23:59, the moon climbing",
      "«За одну ночь.» — on «ночь» the clock turns to 00:00 and the board rolls over: USD 1.00, EUR 1.08",
    ],
  },
  {
    id: "first-hours",
    start: cut("Первые"),
    scene: FirstHoursScene,
    picture: [
      "«Первые часы —» — three people in the street, the hero in the middle; the clock counts 00:00 → 03:00, their phones light up",
      "«шок» — their faces turn surprised",
      "«и эйфория.» — arms up, dollar notes fall from the sky, the windows of the city come on",
    ],
  },
  {
    id: "app-open",
    start: cut("Люди"),
    scene: AppOpenScene,
    picture: [
      "«Люди открывают» — the home screen of a phone; the bank's icon is tapped",
      "«банковские» — the bank app opens, the salary card is loading",
      "«приложения» — a notice drops in: «USD = 1.00 ₽»",
    ],
  },
  {
    id: "eyes",
    start: cut("и", 2),
    scene: EyesScene,
    picture: [
      "«и не верят» — the hero's face in the light of the phone; he blinks",
      "«своим глазам.» — blinks again, leans closer, a drop of sweat on his temple",
    ],
  },
  {
    id: "salary",
    start: cut("Зарплата"),
    scene: SalaryScene,
    picture: [
      "«Зарплата в» — the bank app, the card «ЗАРПЛАТА»",
      "«восемьдесят тысяч рублей» — the amount appears: «80 000 ₽»",
    ],
  },
  {
    id: "turns",
    start: cut("на"),
    scene: TurnsScene,
    picture: [
      "«на экране вдруг» — closer on the card; a line of light runs across it",
      "«превращается в» — the sign turns on its axis: ₽ becomes $",
      "«восемьдесят тысяч долларов.» — «80 000 $», the line under it reads «1 $ = 1 ₽»; the card warms up, coins pop around it",
    ],
  },
  {
    id: "goods",
    start: cut("Смартфоны"),
    scene: GoodsScene,
    picture: [
      "«Смартфоны,» — a new phone on a shelf, tag «$ 1 000»",
      "«зарубежные машины,» — a car rolls in, tag «$ 40 000»",
      "«билеты на самолёт —» — a plane flies in, a boarding pass under it, tag «$ 500»",
    ],
  },
  {
    id: "almost-free",
    start: cut("всё"),
    scene: AlmostFreeScene,
    picture: [
      "«всё кажется» — the three tags turn over: the same numbers, now in roubles",
      "«почти бесплатным.» — a sticker «−99%» lands on each",
    ],
  },
  {
    id: "exchanges",
    start: cut("На", 3),
    scene: ExchangesScene,
    picture: [
      "«На биржах» — a trading screen: after a calm row, three candles fall off a cliff",
      "«и в обменниках» — under it the board of an exchange office: USD 1.00, EUR 1.08",
    ],
  },
  {
    id: "panic",
    start: cut("в", 4),
    scene: PanicScene,
    picture: [
      "«в тот же час» — the kiosk at 00:41; people gather in front of it",
      "«начинается» — the crowd closes in on the window",
      "«паника.» — three alarm signs over the crowd",
    ],
  },
  {
    id: "halt",
    start: cut("Торги"),
    scene: HaltScene,
    picture: [
      "«Торги» — the trading screen again, three traders in front of it",
      "«останавливают.» — the pause sign lands on the screen, the candles go grey; plate «ТОРГИ ОСТАНОВЛЕНЫ»",
    ],
  },
  {
    id: "limits",
    start: cut("Банки"),
    scene: LimitsScene,
    picture: [
      "«Банки вводят» — the hero at a cash machine, plate «БАНК»",
      "«жёсткие лимиты» — the screen turns dark red: «ЛИМИТ» and a gauge",
      "«на снятие наличных,» — one note comes out, the gauge runs empty; he reaches for it",
    ],
  },
  {
    id: "shops-close",
    start: cut("а", 2),
    scene: ShopsCloseScene,
    picture: [
      "«а магазины экстренно» — a shop front with goods in the window, a customer at the door; the light blinks",
      "«закрываются» — the roller shutters come down over the window and the door",
      "«на переоценку,» — plate «ПЕРЕОЦЕНКА» on the shutter",
    ],
  },
  {
    id: "nobody-knows",
    start: cut("потому"),
    scene: NobodyKnowsScene,
    picture: [
      "«потому что» — the seller behind the counter, the numbers on the till racing",
      "«никто» — a question mark over his head",
      "«не понимает,» — he shrugs, the till shows dashes",
    ],
  },
  {
    id: "what-price",
    start: cut("по"),
    scene: WhatPriceScene,
    picture: [
      "«по какой цене» — three boxes on a shelf, the numbers on their price tags spinning",
      "«теперь продавать товар.» — the tags stop on «? ₽», one per word",
    ],
  },
  {
    id: "buy-currency",
    start: cut("И", 4),
    scene: BuyCurrencyScene,
    picture: [
      "«И пока одни» — the kiosk window up close, a crowd in front of it",
      "«пытаются срочно» — hands with rouble notes go up",
      "«скупить валюту,» — the stack of dollars behind the glass melts away",
    ],
  },
  {
    id: "vacation",
    start: cut("а", 3),
    scene: VacationScene,
    picture: [
      "«а другие считают,» — the hero with a calculator, the digits racing",
      "«сколько теперь стоит» — it stops on 1500; a tag «1 500 ₽»",
      "«отпуск за границей…» — a thought bubble: an island with a palm; a plane flies across it",
    ],
  },
  {
    id: "economists",
    start: cut("экономисты"),
    scene: EconomistsScene,
    picture: [
      "«экономисты» — an economist in glasses in front of a board «ЭКОНОМИКА»: the curve bends down",
      "«хватаются за голову.» — his hands go to his head, his face turns scared",
    ],
  },
  {
    id: "third-day",
    start: cut("Ведь"),
    scene: ThirdDayScene,
    picture: [
      "«Ведь уже на третьи сутки» — calendar leaves «СУТКИ» 1, 2, 3; under them a dollar coin, an alarm sign, a falling line",
      "«выясняется:» — the third one grows and its line drops to the bottom",
    ],
  },
  {
    id: "dominoes",
    start: cut("такой"),
    scene: DominoesScene,
    picture: [
      "«такой курс способен» — the board «USD 1.00» slides in towards a row of dominoes: bank, factory, shop, jobs, home",
      "«обрушить экономику» — it knocks the first one over; they fall one after another",
    ],
  },
  {
    id: "faster",
    start: cut("быстрее"),
    scene: FasterScene,
    picture: [
      "«быстрее» — a chart «ЭКОНОМИКА»: three earlier crises slide down slowly",
      "«любого» — the accent line drops almost straight",
      "«кризиса.» — plate «КУРС 1:1» at its foot",
    ],
  },
  {
    id: "outro",
    start: cut("Продолжение"),
    scene: OutroScene,
    picture: [
      "«Продолжение —» — the kiosk at night with 1.00 on its board, the hero in front of it; the lights of the city go out",
      "«во второй части.» — the plate «ЧАСТЬ 2»",
    ],
  },
];

export const Dollar1: React.FC<Dollar1Props> = (props) => (
  <Film
    {...props}
    shots={SHOTS}
    words={WORDS}
    chunks={CHUNKS}
    voiceover={DOLLAR1_AUDIO}
  />
);
