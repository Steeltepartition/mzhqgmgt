import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Wall } from "../../art/Backdrop";
import { Character } from "../../art/Character";
import { TimerDisplay } from "../../art/TimerDisplay";
import { Desk } from "../../art/part1/power";
import { Glyph, Plate } from "../../art/part1/primitives";
import {
  AlarmBadge,
  ExchangeKiosk,
  PauseBadge,
  TradingScreen,
} from "../../art/dollar/market";
import { CashMachine, RateBoard } from "../../art/dollar/money";
import { CashRegister, ProductBox, SaleTag, ShopFront } from "../../art/dollar/shop";
import { Shelf } from "../../art/warend/after";
import { Bystander, PlatformLamp } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { CastShadow, FLOOR_Y, FRAME, Sky, Stage } from "../../part1/Stage";
import { FONT, palette } from "../../theme";
import { CROWD } from "../../warend1/scenes/Act2";
import { at, CUE, noise } from "../timing";

/**
 * Act 3, 29.1-43.7 s: panic. The exchange and the kiosks, trading halted,
 * limits at the cash machines, shops shut for repricing, and nobody knows
 * what a thing costs now.
 */

const SCREEN = { x: 540, y: 500, width: 860, height: 560 } as const;
const NEW_RATES = [
  { code: "USD", value: "1.00", main: true },
  { code: "EUR", value: "1.08" },
] as const;

const DarkRoom: React.FC = () => (
  <>
    <Wall width={FRAME.width} height={FRAME.height} />
    <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.5} />
  </>
);

/** «На биржах и в обменниках» The trading screen: three candles fall off a cliff; under it the board of an exchange office. */
export const ExchangesScene: React.FC = () => {
  const t = useT();
  const shown = keys(t, [at("На", 3) - 0.1, at("биржах"), at("обменниках")], [6, 7, 10]);
  const board = ramp(t, at("обменниках") - CUE, 0.26);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 36%">
      <DarkRoom />
      <TradingScreen {...SCREEN} shown={shown} />
      <g {...riseIn(board, 30)}>
        <RateBoard x={540} y={962} width={600} rows={NEW_RATES} />
      </g>
    </SceneFrame>
  );
};

const QUEUE = [
  { x: 96, row: 0, tone: 1 },
  { x: 250, row: 0, tone: 3 },
  { x: 404, row: 0, tone: 0 },
  { x: 700, row: 0, tone: 4 },
  { x: 852, row: 0, tone: 1 },
  { x: 1000, row: 0, tone: 3 },
  { x: 20, row: 1, tone: 4 },
  { x: 178, row: 1, tone: 0 },
  { x: 340, row: 1, tone: 1 },
  { x: 500, row: 1, tone: 3 },
  { x: 664, row: 1, tone: 0 },
  { x: 826, row: 1, tone: 4 },
  { x: 990, row: 1, tone: 1 },
] as const;

const ALARMS = [
  { x: 150, y: 806 },
  { x: 936, y: 770 },
  { x: 772, y: 900 },
] as const;

/** «в тот же час начинается паника.» The kiosk within the hour: a crowd closes in on its window; alarm signs on «паника». */
export const PanicScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const rush = ramp(t, at("начинается") - CUE, 0.6, easeInOut);
  const shake = Math.sin(t * 31) * 3 * rush;

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 46%">
      <Sky time="night" groundY={ground} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.2} />
      <PlatformLamp x={64} y={ground} scale={1.16} />
      <ExchangeKiosk x={540} y={ground - 60} scale={0.84}>
        <RateBoard x={0} y={0} width={520} rows={NEW_RATES} />
      </ExchangeKiosk>
      <TimerDisplay
        x={868}
        y={300}
        scale={1.2}
        value={t < at("час") ? "00:41" : "00:42"}
        colon={Math.floor(t * 2) % 2 === 0}
      />
      <rect y={ground - 60} width={FRAME.width} height={200} fill={palette.shadow} />
      {QUEUE.map((person, i) => {
        const arrive = ramp(t, at("в", 4) - 0.1 + noise(i, 3) * 0.5, 0.3);
        const pull = (540 - person.x) * 0.16 * rush;
        return (
          <g key={i} {...riseIn(arrive, 16)}>
            <Bystander
              x={person.x + pull + (i % 2 === 0 ? shake : -shake)}
              y={ground - 96 + person.row * 78 + noise(i, 9) * 10}
              scale={1.2 + person.row * 0.24}
              tone={person.tone}
            />
          </g>
        );
      })}
      {ALARMS.map((alarm, i) => {
        const p = ramp(t, at("паника") - CUE + i * 0.12, 0.2);
        return (
          <g key={alarm.x} opacity={p} transform={`translate(${alarm.x} ${alarm.y}) scale(${(1.4 - 0.4 * p).toFixed(3)})`}>
            <AlarmBadge x={0} y={0} scale={1.15} />
          </g>
        );
      })}
    </SceneFrame>
  );
};

const TRADERS = [
  { x: 190, tone: 3 },
  { x: 540, tone: 1 },
  { x: 890, tone: 4 },
] as const;

/** «Торги останавливают.» The same screen freezes: the pause sign lands on it, the candles go grey. */
export const HaltScene: React.FC = () => {
  const t = useT();
  const halt = ramp(t, at("останавливают") - CUE, 0.22);
  const plate = ramp(t, at("останавливают") + 0.24, 0.24);

  return (
    <SceneFrame from={{ scale: 1.05 }} to={{ scale: 1.09 }} origin="50% 36%">
      <DarkRoom />
      <TradingScreen {...SCREEN} frozen={halt} />
      <rect
        x={SCREEN.x - SCREEN.width / 2}
        y={SCREEN.y - SCREEN.height / 2}
        width={SCREEN.width}
        height={SCREEN.height}
        rx={28}
        fill={palette.panel}
        opacity={0.4 * halt}
      />
      <g opacity={halt} transform={`translate(${SCREEN.x} ${SCREEN.y + 20}) scale(${(1.35 - 0.35 * halt).toFixed(3)})`}>
        <PauseBadge x={0} y={0} />
      </g>
      <g {...riseIn(plate, 20)}>
        <Plate x={540} y={866} text="ТОРГИ ОСТАНОВЛЕНЫ" size={44} fill={palette.accentDark} edge={palette.inkDeep} />
      </g>
      {TRADERS.map((trader) => (
        <Bystander key={trader.x} x={trader.x} y={1040} scale={1.9} tone={trader.tone} />
      ))}
    </SceneFrame>
  );
};

const ATM = { x: 640, y: FLOOR_Y + 12, scale: 0.92 } as const;

/** «Банки вводят жёсткие лимиты на снятие наличных,» The hero at a cash machine: «ЛИМИТ» on its screen, one note comes out and the gauge is empty. */
export const LimitsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const limit = ramp(t, at("лимиты") - CUE, 0.2);
  const note = ramp(t, at("снятие") - CUE, 0.5, easeInOut) * 0.8;
  const left = keys(t, [at("снятие") - CUE, at("наличных") + 0.3], [0.34, 0]);
  const reach = ramp(t, at("наличных") - CUE, 0.4, easeInOut);
  const label = {
    fontFamily: FONT.display,
    fontWeight: 900,
    textAnchor: "middle" as const,
    dominantBaseline: "central" as const,
  };

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="54% 42%">
      <Stage lightX={0.56} dim={0.24} />
      <g {...riseIn(ramp(t, at("Банки") - 0.1, 0.24), 16)}>
        <Plate x={214} y={330} text="БАНК" size={56} />
      </g>
      <CashMachine {...ATM} note={note}>
        <g opacity={1 - limit}>
          <text {...label} y={-30} fontSize={92} fill={palette.cream}>
            ₽
          </text>
          <rect x={-90} y={50} width={180} height={16} rx={8} fill={palette.glassLight} />
        </g>
        <g opacity={limit}>
          <rect x={-165} y={-115} width={330} height={230} fill={palette.accentNight} />
          <text {...label} y={-40} fontSize={70} letterSpacing={6} fill={palette.cream}>
            ЛИМИТ
          </text>
          <rect x={-120} y={30} width={240} height={30} rx={15} fill={palette.inkDeep} />
          <rect x={-114} y={36} width={Math.max(0, 228 * left)} height={18} rx={9} fill={palette.creamWarm} />
        </g>
      </CashMachine>
      <CastShadow
        opacity={0.4}
        points={[
          [150, FLOOR_Y + 8],
          [320, FLOOR_Y + 8],
          [470, FLOOR_Y + 300],
          [130, FLOOR_Y + 300],
        ]}
      />
      <Character
        x={236}
        y={690}
        scale={0.64}
        view="back"
        edge="right"
        head={[0, 10 * reach]}
        breath={breathe(frame, fps, 3)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 10 + 44 * reach, elbow: 20 * reach }}
      />
    </SceneFrame>
  );
};

const SHOP = { x: 540, y: FLOOR_Y + 4, scale: 0.98 } as const;

/** «а магазины экстренно закрываются на переоценку,» A shop front: the light blinks, the shutters come down on «закрываются», the sign «ПЕРЕОЦЕНКА» on them. */
export const ShopsCloseScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blink = keys(
    t,
    [at("экстренно") - 0.05, at("экстренно") + 0.05, at("экстренно") + 0.2, at("экстренно") + 0.3],
    [1, 0.35, 1, 0.5],
  );
  const shutter = ramp(t, at("закрываются") - CUE, 0.6, easeInOut);
  const sign = ramp(t, at("переоценку") - CUE, 0.24);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.06 }} origin="50% 46%">
      <Sky time="dawn" groundY={SHOP.y} />
      <ShopFront {...SHOP} lit={blink * (1 - 0.6 * shutter)} shutter={shutter} />
      <g {...riseIn(sign, 16)}>
        <Plate x={384} y={800} text="ПЕРЕОЦЕНКА" size={44} fill={palette.accentDark} edge={palette.inkDeep} />
      </g>
      <Character
        x={808}
        y={804}
        scale={0.46}
        view="back"
        edge="left"
        sweater={CROWD[0]}
        head={[0, 14 * shutter]}
        breath={breathe(frame, fps, 3)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
    </SceneFrame>
  );
};

const COUNTER = { x: 540, y: 884, width: 960, height: 250 } as const;
const BACK_SHELVES = [
  { y: 430, boxes: [150, 300, 780, 930] },
  { y: 640, boxes: [130, 270, 810, 950] },
] as const;

/** «потому что никто не понимает,» Behind the counter: the seller shrugs, the till shows dashes, a question mark over his head. */
export const NobodyKnowsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const asked = ramp(t, at("никто") - CUE, 0.26);
  const shrug = ramp(t, at("не", 4) - CUE, 0.3, easeInOut);
  const arm = { shoulder: lerp(8, 34, shrug), elbow: lerp(0, 108, shrug) };
  const digits = t < at("не", 4) ? (noise(Math.floor(t * 12), 2) * 999).toFixed(0) : "----";

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 40%">
      <Stage lightX={0.5} dim={0.12} />
      {BACK_SHELVES.map((shelf, row) => (
        <g key={shelf.y} opacity={0.75}>
          {shelf.boxes.map((x, i) => (
            <ProductBox key={x} x={x} y={shelf.y} width={104} height={120 + ((i + row) % 3) * 26} tone={i + row * 2} />
          ))}
          <Shelf x={210} y={shelf.y} width={330} />
          <Shelf x={870} y={shelf.y} width={330} />
        </g>
      ))}
      <Character
        x={500}
        y={596}
        scale={0.98}
        view="front"
        expression={shrug > 0.5 ? "sad" : "neutral"}
        sweater={CROWD[2]}
        headTilt={7 * shrug}
        legs={false}
        breath={breathe(frame, fps, 3)}
        armLeft={arm}
        armRight={arm}
      />
      <CashRegister x={838} y={COUNTER.y} scale={1.05} value={digits} />
      <Desk {...COUNTER} />
      <g {...riseIn(asked, 26)}>
        <Glyph x={500} y={330} size={230} text="?" fill={palette.creamWarm} />
      </g>
    </SceneFrame>
  );
};

const WARES = [
  { x: 236, width: 200, height: 250, tone: 0, word: "теперь", nth: 1 },
  { x: 540, width: 220, height: 330, tone: 1, word: "продавать", nth: 1 },
  { x: 844, width: 190, height: 220, tone: 2, word: "товар", nth: 1 },
] as const;

/** «по какой цене теперь продавать товар.» Three boxes on a shelf; the numbers on their price tags spin and stop on question marks, one per word. */
export const WhatPriceScene: React.FC = () => {
  const t = useT();
  const shelfY = 800;

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 40%">
      <Stage lightX={0.5} dim={0.2} />
      <Shelf x={540} y={shelfY} width={960} />
      {WARES.map((ware, i) => {
        const settled = t >= at(ware.word, ware.nth) - 0.03;
        const pop = ramp(t, at(ware.word, ware.nth) - 0.03, 0.16);
        const spin = `${Math.floor(100 + noise(Math.floor(t * 15), i + 1) * 899)} ₽`;
        return (
          <g key={ware.x}>
            <ProductBox x={ware.x} y={shelfY} width={ware.width} height={ware.height} tone={ware.tone} />
            <g transform={`translate(${ware.x} ${shelfY + 106}) scale(${(settled ? 1.25 - 0.25 * pop : 1).toFixed(3)})`}>
              <SaleTag x={0} y={0} text={settled ? "? ₽" : spin} sale={settled} />
            </g>
          </g>
        );
      })}
    </SceneFrame>
  );
};
