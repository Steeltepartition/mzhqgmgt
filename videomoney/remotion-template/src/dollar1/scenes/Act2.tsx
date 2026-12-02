import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Wall } from "../../art/Backdrop";
import { Character } from "../../art/Character";
import { TimerDisplay } from "../../art/TimerDisplay";
import { BIG_PHONE, PhoneBig, PhoneHand } from "../../art/part1/daily";
import { TextBars } from "../../art/part1/primitives";
import { BankApp, Banknote, Coin, SALARY } from "../../art/dollar/money";
import { Car, Plane, SaleTag, Smartphone, Ticket } from "../../art/dollar/shop";
import { Shelf } from "../../art/warend/after";
import { LitBlocks, Tear } from "../../art/warend/home";
import { PlatformLamp } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, easeOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Sky, Stage } from "../../part1/Stage";
import { FONT, palette } from "../../theme";
import { CROWD } from "../../warend1/scenes/Act2";
import { handAt } from "../rig";
import { at, CUE, endOf, noise } from "../timing";

/**
 * Act 2, 11.2-29.1 s: the first hours. Shock and euphoria in the street, the
 * bank app, the salary that turns from roubles into dollars, and the things
 * that suddenly cost next to nothing.
 */

const PEOPLE = [
  { x: 226, y: 668, scale: 0.6, sweater: CROWD[0] },
  { x: 540, y: 646, scale: 0.66, sweater: undefined },
  { x: 854, y: 672, scale: 0.6, sweater: CROWD[1] },
] as const;

const NOTES = 10;

/** «Первые часы — шок и эйфория.» Three people in the street with their phones: surprise on «шок», arms up and falling dollars on «эйфория». */
export const FirstHoursScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const lit = keys(t, [at("Первые") - 0.1, at("эйфория") + 0.8], [0.15, 0.95], easeInOut);
  const counted = keys(t, [at("Первые"), endOf("часы")], [0, 3]);
  const hours = Math.min(3, Math.floor(counted + 0.001));
  const screens = ramp(t, at("часы") - CUE, 0.2);
  const shock = t >= at("шок") - 0.03;
  const joy = ramp(t, at("эйфория") - CUE, 0.36, easeInOut);
  const rain = t - (at("эйфория") - CUE);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Sky time="night" groundY={ground} />
      <LitBlocks baseY={ground} lit={lit} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.48} />
      <PlatformLamp x={946} y={ground} scale={1.16} />
      {Array.from({ length: NOTES }, (_, i) => {
        const since = rain - i * 0.06;
        return since > 0 ? (
          <g key={i} opacity={Math.min(1, since * 6)}>
            <Banknote
              x={70 + noise(i, 2) * 940 + Math.sin(since * 4 + i) * 26}
              y={190 + noise(i, 4) * 120 + since * 470}
              scale={0.56}
              rotate={noise(i, 6) * 70 - 35 + since * 60 * (i % 2 === 0 ? 1 : -1)}
              currency="usd"
            />
          </g>
        ) : null;
      })}
      <TimerDisplay
        x={236}
        y={312}
        scale={1.25}
        value={`0${hours}:00`}
        colon={Math.floor(t * 2) % 2 === 0}
      />
      {PEOPLE.map((person, i) => {
        const shoulder = lerp(22, 148, joy);
        const elbow = lerp(118, 12, joy);
        const [hx, hy] = handAt(shoulder, elbow);
        return (
          <g key={person.x}>
            <Character
              x={person.x}
              y={person.y}
              scale={person.scale}
              view="front"
              expression={joy > 0.3 ? "happy" : shock ? "surprised" : "neutral"}
              sweater={person.sweater}
              look={joy > 0.3 ? [0, -0.3] : [0.7, 0.4]}
              faceTurn={0.3 * (1 - joy)}
              breath={breathe(frame + i * 13, fps, 2.6)}
              armLeft={{ shoulder: lerp(10, 142, joy), elbow: lerp(0, 14, joy) }}
              armRight={{ shoulder, elbow }}
            />
            <PhoneHand
              x={person.x + person.scale * hx}
              y={person.y + person.scale * hy}
              scale={person.scale * 1.3}
              on={screens}
              rotate={180 - (shoulder + elbow)}
            />
          </g>
        );
      })}
    </SceneFrame>
  );
};

const APP_TONES = [
  palette.mauve,
  palette.glass,
  palette.stone,
  palette.glassDeep,
  palette.porcelainDeep,
  palette.glassLight,
  palette.mauveDeep,
] as const;
/** Position of the bank's icon on the home screen. */
const BANK_ICON = { col: 1, row: 1 } as const;
const icon = (col: number, row: number) => ({ x: 248 + col * 146, y: 372 + row * 152 });

const PhoneBackdrop: React.FC = () => (
  <>
    <Wall width={FRAME.width} height={FRAME.height} />
    <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.42} />
  </>
);

/** «Люди открывают банковские приложения» The home screen of the phone; the bank's icon is tapped, the app opens, a notice drops in: USD = 1.00 ₽. */
export const AppOpenScene: React.FC = () => {
  const t = useT();
  const tap = keys(t, [at("Люди") + 0.05, at("открывают") - 0.06, at("открывают") + 0.06], [0, 1, 0]);
  const open = ramp(t, at("открывают") - CUE, 0.26, easeInOut);
  const card = ramp(t, at("банковские") - CUE, 0.3);
  const notice = ramp(t, at("приложения") - CUE, 0.3);
  const bank = icon(BANK_ICON.col, BANK_ICON.row);
  const cx = BIG_PHONE.x + BIG_PHONE.width / 2;

  return (
    <SceneFrame from={{ scale: 1.02, y: 10 }} to={{ scale: 1.06, y: -14 }} origin="50% 40%">
      <PhoneBackdrop />
      <PhoneBig>
        {/* home screen */}
        <g opacity={1 - open}>
          {Array.from({ length: 20 }, (_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const p = icon(col, row);
            const isBank = col === BANK_ICON.col && row === BANK_ICON.row;
            return (
              <rect
                key={i}
                x={p.x}
                y={p.y}
                width={104}
                height={104}
                rx={28}
                fill={isBank ? palette.glassGlow : APP_TONES[(i * 3 + row) % APP_TONES.length]}
              />
            );
          })}
          <g transform={`translate(${bank.x + 52} ${bank.y + 52})`} fill={palette.panel}>
            <polygon points="-32,-10 0,-34 32,-10" />
            {[-26, -9, 8].map((x) => (
              <rect key={x} x={x} y={-4} width={11} height={28} />
            ))}
            <rect x={-32} y={28} width={64} height={9} />
            <circle r={70} fill={palette.cream} opacity={0.4 * tap} />
          </g>
        </g>
        {/* the app */}
        <g opacity={open}>
          <BankApp open={open} card={card} amount={0} />
          <g opacity={card}>
            {[-70, 0, 70].map((dx, i) => {
              const pulse = Math.max(0, Math.sin((t * 2.6 - i * 0.2) * Math.PI * 2));
              return (
                <circle
                  key={dx}
                  cx={cx + dx}
                  cy={SALARY.y - pulse * 10}
                  r={20}
                  fill={palette.cream}
                  opacity={0.35 + 0.6 * pulse}
                />
              );
            })}
          </g>
        </g>
        {/* the notice */}
        <g opacity={notice} transform={`translate(0 ${((1 - notice) * -120).toFixed(2)})`}>
          <rect x={cx - 310} y={292} width={612} height={128} rx={34} fill={palette.inkDeep} />
          <rect x={cx - 304} y={282} width={608} height={128} rx={34} fill={palette.porcelainLight} />
          <rect x={cx - 280} y={306} width={80} height={80} rx={22} fill={palette.glassDeep} />
          <text
            x={cx - 240}
            y={348}
            fontFamily={FONT.display}
            fontWeight={900}
            fontSize={54}
            textAnchor="middle"
            dominantBaseline="central"
            fill={palette.creamWarm}
          >
            $
          </text>
          <text
            x={cx - 176}
            y={334}
            fontFamily={FONT.display}
            fontWeight={900}
            fontSize={50}
            dominantBaseline="central"
            fill={palette.ink}
          >
            USD = 1.00 ₽
          </text>
          <TextBars x={cx - 176} y={372} widths={[300]} height={12} fill={palette.stone} opacity={0.7} />
        </g>
      </PhoneBig>
    </SceneFrame>
  );
};

/** «и не верят своим глазам.» The hero's face in the light of the phone: he blinks twice and looks again. */
export const EyesScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const first = at("верят") - 0.02;
  const second = at("своим") + 0.12;
  const blink = keys(
    t,
    [first, first + 0.08, first + 0.2, second, second + 0.08, second + 0.2],
    [0, 1, 0, 0, 1, 0],
  );
  const closer = ramp(t, at("глазам") - CUE, 0.4, easeInOut);
  const hero = { x: 540, y: 470, scale: 1.7 };
  const [hx, hy] = handAt(30, -100);
  const phoneY = hero.y + hero.scale * hy - 60 - 30 * closer;

  return (
    <SceneFrame to={{ scale: 1.07 }} origin="50% 26%">
      <Stage lightX={0.5} dim={0.5} />
      <Character
        {...hero}
        view="front"
        expression="surprised"
        blink={blink}
        look={[0, 0.85]}
        head={[0, 8 * closer]}
        legs={false}
        breath={breathe(frame, fps, 2.4)}
        armLeft={{ shoulder: 30, elbow: -100 }}
        armRight={{ shoulder: 30, elbow: -100 }}
      />
      <Tear
        x={hero.x + hero.scale * 92}
        y={hero.y - hero.scale * 34 + 40 * closer}
        scale={2.6}
        opacity={closer}
      />
      <PhoneHand x={hero.x + hero.scale * hx * 0.2} y={phoneY} scale={2.5} on={1} rows={3} />
    </SceneFrame>
  );
};

/** «Зарплата в восемьдесят тысяч рублей» The salary card of the bank app: 80 000 ₽. */
export const SalaryScene: React.FC = () => {
  const t = useT();
  const card = ramp(t, at("Зарплата") - 0.1, 0.24);
  const amount = ramp(t, at("восемьдесят") - CUE, 0.2);

  return (
    <SceneFrame from={{ scale: 1.02, y: 10 }} to={{ scale: 1.07, y: -10 }} origin="50% 36%">
      <PhoneBackdrop />
      <PhoneBig>
        <BankApp card={card} amount={amount} />
      </PhoneBig>
    </SceneFrame>
  );
};

const POPS = [
  { x: 268, y: 430, delay: 0 },
  { x: 822, y: 446, delay: 0.08 },
  { x: 300, y: 846, delay: 0.16 },
  { x: 800, y: 852, delay: 0.24 },
  { x: 548, y: 388, delay: 0.12 },
] as const;

/** «на экране вдруг превращается в восемьдесят тысяч долларов.» Closer on the card: a line of light runs over it, the sign turns from ₽ into $, the card warms up, coins pop. */
export const TurnsScene: React.FC = () => {
  const t = useT();
  const sweep = ramp(t, at("вдруг") - CUE, 0.4);
  const flip = ramp(t, at("превращается") - CUE, 0.6, easeInOut);
  const glow = ramp(t, at("долларов") - CUE, 0.4, easeInOut);
  const left = BIG_PHONE.x + BIG_PHONE.bezel;
  const sweepX = left + sweep * (BIG_PHONE.width - BIG_PHONE.bezel * 2);

  return (
    <SceneFrame from={{ scale: 1.2, y: -30 }} to={{ scale: 1.32, y: -44 }} origin="50% 35%">
      <PhoneBackdrop />
      <PhoneBig>
        <BankApp flip={flip} glow={glow} />
        <polygon
          points={`${sweepX - 20},${SALARY.cardTop} ${sweepX + 60},${SALARY.cardTop} ${sweepX},${SALARY.cardTop + SALARY.cardHeight} ${sweepX - 80},${SALARY.cardTop + SALARY.cardHeight}`}
          fill={palette.cream}
          opacity={0.3 * Math.sin(sweep * Math.PI)}
        />
        {POPS.map((pop) => {
          const p = ramp(t, at("долларов") - CUE + pop.delay, 0.3, easeOut);
          return (
            <g key={pop.x} opacity={p} transform={`translate(0 ${((1 - p) * 60).toFixed(2)})`}>
              <Coin x={pop.x} y={pop.y} scale={0.62} currency="usd" />
            </g>
          );
        })}
      </PhoneBig>
    </SceneFrame>
  );
};

const GOODS = {
  phone: { x: 236, y: 512, tag: { x: 216, y: 762 }, sale: { x: 330, y: 356 }, usd: "$ 1 000", rub: "1 000 ₽" },
  car: { x: 560, y: FLOOR_Y - 10, tag: { x: 470, y: 852 }, sale: { x: 756, y: 962 }, usd: "$ 40 000", rub: "40 000 ₽" },
  flight: { x: 742, y: 376, tag: { x: 806, y: 706 }, sale: { x: 916, y: 502 }, usd: "$ 500", rub: "500 ₽" },
} as const;
const ORDER = ["phone", "car", "flight"] as const;

type ShowroomProps = {
  /** 0..1 arrival of the phone, the car, the plane and its ticket. */
  readonly phone: number;
  readonly car: number;
  readonly plane: number;
  readonly ticket: number;
  /** 0..1 arrival of each price tag: phone, car, flight. */
  readonly tags: readonly [number, number, number];
  /** 0 = prices in dollars, 1 = the same numbers in roubles. */
  readonly flips: readonly [number, number, number];
  /** 0..1 arrival of the «−99%» stickers. */
  readonly sales: readonly [number, number, number];
};

/** The three purchases of the film on show: a phone on a shelf, a car on the floor, a plane and its ticket, each with a price. */
const Showroom: React.FC<ShowroomProps> = ({ phone, car, plane, ticket, tags, flips, sales }) => (
  <>
    <Stage lightX={0.5} />
    <g {...riseIn(phone, 26)}>
      <Shelf x={GOODS.phone.x} y={GOODS.phone.y + 186} width={300} />
      <Smartphone x={GOODS.phone.x} y={GOODS.phone.y} scale={0.95} />
    </g>
    <g opacity={Math.min(1, plane * 3)} transform={`translate(${((1 - plane) * -520).toFixed(2)} ${((1 - plane) * 110).toFixed(2)})`}>
      <Plane x={GOODS.flight.x} y={GOODS.flight.y} scale={0.74} rotate={-8} />
    </g>
    <g {...riseIn(ticket, 24)}>
      <Ticket x={GOODS.flight.x + 44} y={GOODS.flight.y + 206} scale={0.84} rotate={-5} />
    </g>
    <g opacity={Math.min(1, car * 3)} transform={`translate(${((1 - car) * 620).toFixed(2)} 0)`}>
      <Car x={GOODS.car.x} y={GOODS.car.y} scale={1.08} />
    </g>
    {ORDER.map((name, i) => {
      const item = GOODS[name];
      const rub = flips[i] >= 0.5;
      const text = rub ? item.rub : item.usd;
      return (
        <g key={name}>
          <g {...riseIn(tags[i], 18)}>
            <g
              transform={`translate(${item.tag.x} ${item.tag.y}) scale(1 ${Math.max(0.04, Math.abs(Math.cos(flips[i] * Math.PI))).toFixed(3)})`}
            >
              <SaleTag x={0} y={0} text={text} />
            </g>
          </g>
          <g
            opacity={sales[i]}
            transform={`translate(${item.sale.x} ${item.sale.y}) scale(${(1.4 - 0.4 * sales[i]).toFixed(3)})`}
          >
            <SaleTag x={0} y={0} text="−99%" rotate={-9} sale />
          </g>
        </g>
      );
    })}
  </>
);

/** «Смартфоны, зарубежные машины, билеты на самолёт —» A phone, a car and a flight arrive one per word, each with its price in dollars. */
export const GoodsScene: React.FC = () => {
  const t = useT();

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Showroom
        phone={ramp(t, at("Смартфоны") - 0.12, 0.26)}
        car={ramp(t, at("зарубежные") - CUE, 0.5, easeOut)}
        plane={ramp(t, at("билеты") - CUE, 0.5, easeOut)}
        ticket={ramp(t, at("самолёт") - CUE, 0.26)}
        tags={[
          ramp(t, at("Смартфоны") + 0.3, 0.22),
          ramp(t, at("машины") - CUE, 0.22),
          ramp(t, at("самолёт") + 0.2, 0.22),
        ]}
        flips={[0, 0, 0]}
        sales={[0, 0, 0]}
      />
    </SceneFrame>
  );
};

/** «всё кажется почти бесплатным.» The same prices turn from dollars into roubles; «−99%» lands on each of them. */
export const AlmostFreeScene: React.FC = () => {
  const t = useT();
  const flip = (i: number) => ramp(t, at("всё") - CUE + i * 0.14, 0.36, easeInOut);
  const sale = (i: number) => ramp(t, at("почти") - CUE + i * 0.16, 0.2);

  return (
    <SceneFrame from={{ scale: 1.05 }} to={{ scale: 1.1 }} origin="50% 44%">
      <Showroom
        phone={1}
        car={1}
        plane={1}
        ticket={1}
        tags={[1, 1, 1]}
        flips={[flip(0), flip(1), flip(2)]}
        sales={[sale(0), sale(1), sale(2)]}
      />
    </SceneFrame>
  );
};
