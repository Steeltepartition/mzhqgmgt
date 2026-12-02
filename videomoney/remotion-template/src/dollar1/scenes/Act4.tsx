import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { CalendarLeaf, Desk } from "../../art/part1/power";
import { Bubble, Plate } from "../../art/part1/primitives";
import { SuitFront } from "../../art/part1/state";
import {
  AlarmBadge,
  BankIcon,
  Curve,
  Domino,
  ExchangeKiosk,
  FactoryIcon,
  HouseIcon,
  ShopIcon,
  TradingScreen,
  WorkerIcon,
} from "../../art/dollar/market";
import { Banknote, Calculator, Coin, RateBoard } from "../../art/dollar/money";
import { Glasses, PalmIsland, Plane, SaleTag } from "../../art/dollar/shop";
import { CashStack } from "../../art/warend/after";
import { PaperPile } from "../../art/warend/aftermath";
import { LitBlocks } from "../../art/warend/home";
import { Bystander, PlatformLamp } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Sky, Stage, StageFront } from "../../part1/Stage";
import { palette } from "../../theme";
import { handAt } from "../rig";
import { at, CUE, noise } from "../timing";

/**
 * Act 4, 43.7-61 s: some rush to buy currency, others price a holiday, the
 * economists clutch their heads; the third day, the dominoes, and the
 * question that opens part 2.
 */

const SUIT = { base: palette.mauveDeep, shade: palette.night } as const;
const NEW_RATES = [
  { code: "USD", value: "1.00", main: true },
  { code: "EUR", value: "1.08" },
] as const;

const BUYERS = [
  { x: 120, tone: 3, lift: 0 },
  { x: 356, tone: 1, lift: 26 },
  { x: 700, tone: 0, lift: 10 },
  { x: 950, tone: 4, lift: 34 },
] as const;
const WINDOW_KIOSK = { x: 540, y: 1290, scale: 1.35 } as const;

/** «И пока одни пытаются срочно скупить валюту,» The kiosk window up close: hands with roubles go up, the stack of dollars behind the glass melts away. */
export const BuyCurrencyScene: React.FC = () => {
  const t = useT();
  const hands = ramp(t, at("пытаются") - CUE, 0.4, easeInOut);
  const stock = keys(t, [at("срочно") - CUE, at("валюту") + 0.5], [6, 1]);

  return (
    <SceneFrame from={{ scale: 1 }} to={{ scale: 1.05 }} origin="50% 44%">
      <Stage lightX={0.5} dim={0.5} />
      <ExchangeKiosk {...WINDOW_KIOSK}>
        <RateBoard x={0} y={0} width={520} rows={NEW_RATES} />
      </ExchangeKiosk>
      <rect x={556} y={1010} width={210} height={16} rx={6} fill={palette.metal} />
      <CashStack x={660} y={1010} scale={0.86} bundles={stock} />
      {BUYERS.map((buyer, i) => {
        const wave = Math.sin(t * 7 + i * 1.7) * 8;
        const up = 250 * hands + buyer.lift;
        const top = 1090 - up;
        return (
          <g key={buyer.x}>
            <g opacity={hands} transform={`rotate(${(wave * 0.5).toFixed(2)} ${buyer.x + 70} 1100)`}>
              <rect x={buyer.x + 52} y={top + 40} width={38} height={up + 60} rx={19} fill={palette.inkShade} />
              <Banknote x={buyer.x + 70} y={top} scale={0.74} rotate={wave - 8 + i * 6} currency="rub" value="5" />
              <circle cx={buyer.x + 71} cy={top + 34} r={25} fill={palette.ink} />
            </g>
            <Bystander x={buyer.x} y={1072 + (i % 2) * 22} scale={1.75} tone={buyer.tone} />
          </g>
        );
      })}
    </SceneFrame>
  );
};

/** «а другие считают, сколько теперь стоит отпуск за границей…» The hero with a calculator: the number drops, and the holiday abroad appears in his thoughts. */
export const VacationScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const counting = t >= at("считают") && t < at("стоит");
  const value = counting
    ? String(Math.floor(1000 + noise(Math.floor(t * 12), 4) * 98999))
    : t < at("считают")
      ? "120000"
      : "1500";
  const dream = ramp(t, at("отпуск") - CUE, 0.3);
  const flight = ramp(t, at("за", 2) - CUE, 0.9, easeInOut);
  const price = ramp(t, at("стоит") - 0.02, 0.2);
  const hero = { x: 318, y: 660, scale: 0.92 };
  const [hx, hy] = handAt(28, -96);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="46% 40%">
      <Stage lightX={0.36} />
      <Character
        {...hero}
        view="front"
        expression={dream > 0.5 ? "happy" : "neutral"}
        look={dream > 0.5 ? [0.7, -0.6] : [0, 0.9]}
        faceTurn={0.3 * dream}
        legs={false}
        breath={breathe(frame, fps, 3)}
        armLeft={{ shoulder: 28, elbow: -96 }}
        armRight={{ shoulder: 28, elbow: -96 }}
      />
      <StageFront />
      <rect x={0} y={FLOOR_Y - 8} width={FRAME.width} height={26} fill={palette.frame} />
      <Calculator
        x={hero.x + hero.scale * hx * 0.2}
        y={hero.y + hero.scale * hy - 64}
        scale={0.62}
        rotate={-3}
        value={value}
      />
      <g {...riseIn(dream, 24)}>
        <Bubble x={770} y={520} width={470} height={380} tail={[-196, 250]}>
          <PalmIsland x={0} y={50} scale={1.35} />
          <g opacity={Math.min(1, flight * 4)}>
            <Plane x={lerp(-170, 110, flight)} y={lerp(-76, -112, flight)} scale={0.3} rotate={-8} />
          </g>
        </Bubble>
      </g>
      <g {...riseIn(price, 16)}>
        <SaleTag x={872} y={724} text="1 500 ₽" rotate={-4} />
      </g>
    </SceneFrame>
  );
};

const DESK = { x: 540, y: 884, width: 960, height: 250 } as const;
const BOARD = { x: 716, y: 440, width: 600, height: 440 } as const;
/** How the curve on the economist's board runs, in the units of the board. */
const SLUMP = [
  [-250, -40],
  [-170, -70],
  [-90, -50],
  [-20, -84],
  [50, -60],
  [110, 20],
  [170, 110],
  [250, 150],
] as const;

/** «экономисты хватаются за голову.» An economist in front of a board where the curve goes down; on «хватаются» his hands go to his head. */
export const EconomistsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drawn = keys(t, [at("экономисты") - 0.1, at("хватаются") + 0.3], [0.5, 1], easeInOut);
  const grab = ramp(t, at("хватаются") - CUE, 0.3, easeInOut);
  const man = { x: 318, y: 590, scale: 0.98 };
  const arm = { shoulder: lerp(8, 104, grab), elbow: lerp(0, 128, grab) };
  const [hx, hy] = handAt(arm.shoulder, arm.elbow);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="44% 38%">
      <Stage lightX={0.4} dim={0.14} />
      <TradingScreen {...BOARD} candles={[]} title="ЭКОНОМИКА">
        <Curve points={SLUMP} p={drawn} fill={palette.accentDark} baseline={170} area={palette.accentNight} />
      </TradingScreen>
      <Character
        {...man}
        view="front"
        expression={grab > 0.5 ? "scared" : "neutral"}
        sweater={SUIT}
        look={[0.5 * (1 - grab), 0]}
        legs={false}
        breath={breathe(frame, fps, 2.6)}
        armLeft={arm}
        armRight={arm}
      />
      <SuitFront {...man} />
      <Glasses {...man} />
      {/* his hands, in front of the head */}
      <g opacity={grab} fill={palette.ink}>
        <ellipse cx={man.x + man.scale * hx} cy={man.y + man.scale * hy} rx={30} ry={38} />
        <ellipse cx={man.x - man.scale * hx} cy={man.y + man.scale * hy} rx={30} ry={38} />
      </g>
      <PaperPile x={700} y={DESK.y} scale={1.2} sheets={9} />
      <Calculator x={894} y={DESK.y - 60} scale={0.5} rotate={8} value="1.00" />
      <Desk {...DESK} />
    </SceneFrame>
  );
};

const DAYS = [
  { numeral: "1", x: 220, word: "Ведь", nth: 1 },
  { numeral: "2", x: 540, word: "уже", nth: 1 },
  { numeral: "3", x: 860, word: "третьи", nth: 1 },
] as const;
const DROP = [
  [-52, -30],
  [-14, -22],
  [14, 6],
  [52, 40],
] as const;

/** «Ведь уже на третьи сутки выясняется:» Three leaves of the calendar, and under each what that day was: joy, alarm, the fall. */
export const ThirdDayScene: React.FC = () => {
  const t = useT();
  const found = ramp(t, at("выясняется") - CUE, 0.3, easeInOut);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.1} />
      {DAYS.map((day, i) => {
        const shown = ramp(t, at(day.word, day.nth) - (i === 0 ? 0.12 : CUE), 0.22);
        const last = i === 2;
        const grow = last ? 1 + 0.18 * found : 1;
        return (
          <g key={day.numeral} {...riseIn(shown, 24)}>
            <CalendarLeaf
              x={day.x}
              y={470}
              scale={1.24}
              rotate={i === 1 ? 2 : i === 0 ? -4 : 4}
              numeral={day.numeral}
              label="СУТКИ"
              band={last ? palette.accentDark : palette.glassDeep}
            />
            <g transform={`translate(${day.x} 836) scale(${grow.toFixed(3)})`}>
              <circle cx={-7} cy={9} r={104} fill={palette.creamWarm} />
              <circle r={104} fill={palette.panel} />
              {i === 0 ? <Coin x={0} y={0} scale={1.05} currency="usd" /> : null}
              {i === 1 ? <AlarmBadge x={0} y={0} scale={1.3} /> : null}
              {last ? <Curve points={DROP} p={0.25 + 0.75 * found} thickness={18} fill={palette.accentDark} /> : null}
            </g>
          </g>
        );
      })}
    </SceneFrame>
  );
};

const ICONS = [BankIcon, FactoryIcon, ShopIcon, WorkerIcon, HouseIcon] as const;
const FIRST = 372;
const SPACING = 142;

/** «такой курс способен обрушить экономику» The board «USD 1.00» slides in and knocks over a row of dominoes: bank, factory, shop, jobs, home. */
export const DominoesScene: React.FC = () => {
  const t = useT();
  const push = ramp(t, at("курс") - CUE, 0.9, easeInOut);
  const start = at("обрушить") - CUE;
  const floor = FLOOR_Y - 4;

  return (
    <SceneFrame from={{ scale: 1.01, x: 10 }} to={{ scale: 1.06, x: -16 }} origin="50% 50%">
      <Stage lightX={0.5} dim={0.14} />
      {/* the far ones first: a fallen domino lies on the next one */}
      {ICONS.map((_, k) => {
        const i = ICONS.length - 1 - k;
        const Icon = ICONS[i];
        const fall = ramp(t, start + i * 0.15, 0.34, easeInOut);
        return (
          <Domino key={i} x={FIRST + i * SPACING} y={floor} scale={1.2} fall={fall} flat={i === ICONS.length - 1}>
            <Icon x={0} y={0} />
          </Domino>
        );
      })}
      <g transform={`translate(${lerp(-240, 196, push).toFixed(2)} ${floor - 232}) rotate(${(8 * ramp(t, start, 0.3)).toFixed(2)})`}>
        <RateBoard x={0} y={0} width={420} scale={0.68} rows={[{ code: "USD", value: "1.00", main: true }]} />
      </g>
    </SceneFrame>
  );
};

const CHART = { x: 540, y: 620, width: 920, height: 780 } as const;
const ORIGIN = [-400, -230] as const;
/** Earlier crises: the economy slides for months. Units of the chart. */
const CRISES = [
  { end: [400, 40], fill: palette.glassLight },
  { end: [400, 130], fill: palette.mauve },
  { end: [400, 230], fill: palette.stoneLight },
] as const;
const PLUNGE = [ORIGIN, [-340, -200], [-300, 60], [-270, 330]] as const;

/** «быстрее любого кризиса.» A chart: three earlier crises slide down slowly; this one drops almost straight. */
export const FasterScene: React.FC = () => {
  const t = useT();
  const history = ramp(t, at("быстрее") - 0.03, 0.5, easeInOut);
  const plunge = ramp(t, at("любого") - CUE, 0.26, easeInOut);
  const named = ramp(t, at("кризиса") - CUE, 0.24);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 40%">
      <Stage lightX={0.5} dim={0.5} />
      <TradingScreen {...CHART} candles={[]} title="ЭКОНОМИКА">
        {CRISES.map((crisis, i) => (
          <g key={i}>
            <Curve
              points={[ORIGIN, [-140, -190 + i * 30], [130, -80 + i * 80], crisis.end]}
              p={history}
              thickness={12}
              fill={crisis.fill}
            />
            <g opacity={ramp(history, 0.8, 0.2)}>
              <Plate x={300} y={crisis.end[1] - 52} text="КРИЗИС" size={24} />
            </g>
          </g>
        ))}
        <Curve points={PLUNGE} p={plunge} thickness={24} fill={palette.accentDark} />
        <g {...riseIn(named, 18)}>
          <Plate x={-96} y={250} text="КУРС 1:1" size={40} fill={palette.accentDark} edge={palette.inkDeep} />
        </g>
        <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r={16} fill={palette.cream} />
      </TradingScreen>
    </SceneFrame>
  );
};

/** «Продолжение — во второй части.» The kiosk at night, 1.00 on its board, the hero in front of it; the plate of part 2. */
export const OutroScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const dark = keys(t, [at("Продолжение") - 0.1, at("Продолжение") + 0.6], [0.5, 0.06], easeInOut);
  const part = ramp(t, at("во") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 44%">
      <Sky time="night" groundY={ground} />
      <LitBlocks baseY={ground} lit={dark} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.45} />
      <PlatformLamp x={64} y={ground} scale={1.16} glow={0.6} />
      <ExchangeKiosk x={600} y={ground} scale={0.84} lit={0.1}>
        <RateBoard x={0} y={0} width={520} rows={NEW_RATES} />
      </ExchangeKiosk>
      <Character
        x={206}
        y={742}
        scale={0.56}
        view="back"
        edge="right"
        breath={breathe(frame, fps, 4)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
      <g {...riseIn(part, 24)}>
        <Plate x={586} y={900} text="ЧАСТЬ 2" size={66} />
      </g>
    </SceneFrame>
  );
};
