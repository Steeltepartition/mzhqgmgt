import React, { useId } from "react";
import { FONT, palette } from "../../theme";
import { safeId } from "../shapes";
import { BIG_PHONE } from "../part1/daily";
import { TextBars } from "../part1/primitives";

/**
 * Props of money: the two coins and banknotes, the rate board of an exchange
 * office, the bank app on the hero's phone, the calculator and the cash
 * machine. Pure SVG; origin at the centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

export type Currency = "usd" | "rub";

export const SIGN: Record<Currency, string> = { usd: "$", rub: "₽" };

/** The dollar is warm metal and pale paper, the rouble cold metal and cold paper. */
const METAL = {
  usd: { edge: palette.rimWarm, face: palette.rim, light: palette.creamWarm, glyph: palette.frameDeep },
  rub: { edge: palette.stone, face: palette.porcelainLight, light: palette.cream, glyph: palette.ink },
} as const;

const PAPER = {
  usd: { body: palette.porcelainLight, frame: palette.porcelain, seal: palette.porcelainDeep, ink: palette.frameDeep },
  rub: { body: palette.glassGlow, frame: palette.glass, seal: palette.glassDeep, ink: palette.ink },
} as const;

/** Coin with the sign of its currency. Radius 60 units. */
export const Coin: React.FC<
  Placed & {
    readonly currency: Currency;
    /** -1..1, horizontal squash of a coin turning on its axis. */
    readonly turn?: number;
  }
> = ({ currency, turn = 1, ...at }) => {
  const c = METAL[currency];
  return (
    <g transform={`${place(at)} scale(${Math.max(0.04, Math.abs(turn)).toFixed(3)} 1)`}>
      <circle cx={-5} cy={7} r={60} fill={palette.inkDeep} />
      <circle r={60} fill={c.edge} />
      <circle r={50} fill={c.face} />
      <path d="M-44 -22A50 50 0 0 1 22 -44A62 62 0 0 0 -44 -22Z" fill={c.light} opacity={0.7} />
      <text
        x={0}
        y={3}
        fontFamily={FONT.display}
        fontWeight={900}
        fontSize={70}
        textAnchor="middle"
        dominantBaseline="central"
        fill={c.glyph}
      >
        {SIGN[currency]}
      </text>
    </g>
  );
};

/** Banknote. 240 x 116 units. */
export const Banknote: React.FC<
  Placed & { readonly currency: Currency; readonly rotate?: number; readonly value?: string }
> = ({ currency, rotate = 0, value = "1", ...at }) => {
  const c = PAPER[currency];
  const corner = {
    fontFamily: FONT.display,
    fontWeight: 900,
    fontSize: 26,
    textAnchor: "middle" as const,
    dominantBaseline: "central" as const,
    fill: c.ink,
  };
  return (
    <g transform={place(at, rotate)}>
      <rect x={-126} y={-51} width={240} height={116} rx={9} fill={palette.inkDeep} opacity={0.7} />
      <rect x={-120} y={-58} width={240} height={116} rx={9} fill={c.body} />
      <rect x={-108} y={-46} width={216} height={92} rx={5} fill={c.frame} />
      <rect x={-102} y={-40} width={204} height={80} rx={3} fill={c.body} />
      <ellipse cx={0} cy={0} rx={40} ry={34} fill={c.seal} />
      <text {...corner} x={0} y={2} fontSize={46} fill={c.body}>
        {SIGN[currency]}
      </text>
      <text {...corner} x={-80} y={-20}>
        {value}
      </text>
      <text {...corner} x={80} y={22}>
        {value}
      </text>
      <rect x={-92} y={14} width={34} height={8} rx={4} fill={c.frame} />
      <rect x={58} y={-24} width={34} height={8} rx={4} fill={c.frame} />
    </g>
  );
};

export type RateRow = {
  readonly code: string;
  /** Digits as shown, e.g. "92.40" or " 1.00". */
  readonly value: string;
  /** 0..1, brightness of the digits. */
  readonly lit?: number;
  /** The row the film is about: its digits use the warm light. */
  readonly main?: boolean;
};

export type RateBoardProps = Placed & {
  readonly rows: readonly RateRow[];
  readonly title?: string;
  readonly width?: number;
};

const ROW_H = 118;

/** Height of a rate board with that many rows, in its own units. */
export const rateBoardHeight = (rows: number, title: boolean): number =>
  rows * ROW_H + (title ? 92 : 28);

/** Rate board of an exchange office: a dark panel with a lit edge, seven-segment digits. Origin: centre. */
export const RateBoard: React.FC<RateBoardProps> = ({ rows, title, width = 560, ...at }) => {
  const h = rateBoardHeight(rows.length, Boolean(title));
  const top = -h / 2;
  const first = top + (title ? 78 : 14);
  return (
    <g transform={place(at)}>
      <rect x={-width / 2 - 9} y={top + 8} width={width} height={h} rx={26} fill={palette.creamWarm} />
      <rect x={-width / 2} y={top} width={width} height={h} rx={26} fill={palette.panel} />
      {title ? (
        <text
          x={0}
          y={top + 44}
          fontFamily={FONT.display}
          fontWeight={700}
          fontSize={34}
          letterSpacing={4}
          textAnchor="middle"
          dominantBaseline="central"
          fill={palette.cream}
          opacity={0.75}
        >
          {title}
        </text>
      ) : null}
      {rows.map((row, i) => {
        const y = first + i * ROW_H;
        const digits = {
          x: width / 2 - 40,
          y: y + ROW_H / 2 + 2,
          fontFamily: FONT.digits,
          fontWeight: 700,
          fontSize: 76,
          textAnchor: "end" as const,
          dominantBaseline: "central" as const,
        };
        return (
          <g key={row.code}>
            <rect x={-width / 2 + 26} y={y} width={width - 52} height={3} fill={palette.metalLight} />
            <circle cx={-width / 2 + 62} cy={y + ROW_H / 2} r={24} fill={row.main ? palette.rim : palette.glass} />
            <text
              x={-width / 2 + 104}
              y={y + ROW_H / 2 + 3}
              fontFamily={FONT.display}
              fontWeight={800}
              fontSize={54}
              dominantBaseline="central"
              fill={palette.cream}
            >
              {row.code}
            </text>
            <text {...digits} fill={palette.metalLight} opacity={0.55}>
              88.88
            </text>
            <text {...digits} fill={row.main ? palette.creamWarm : palette.cream} opacity={row.lit ?? 1}>
              {row.value}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const SCREEN = {
  left: BIG_PHONE.x + BIG_PHONE.bezel,
  top: BIG_PHONE.y + BIG_PHONE.bezel,
  width: BIG_PHONE.width - BIG_PHONE.bezel * 2,
  cx: BIG_PHONE.x + BIG_PHONE.width / 2,
} as const;

/** Where the salary sits on the screen of the bank app, in frame coordinates. */
export const SALARY = { x: SCREEN.cx, y: 668, cardTop: 474, cardHeight: 330 } as const;

export type BankAppProps = {
  /** 0..1, the header and the list arrive. */
  readonly open?: number;
  /** 0..1, the card with the salary arrives. */
  readonly card?: number;
  /** 0..1, the amount appears on the card. */
  readonly amount?: number;
  /** 0 = roubles, 1 = dollars; in between the sign turns on its axis. */
  readonly flip?: number;
  /** 0..1, warm glow of the card once the sign has changed. */
  readonly glow?: number;
};

/** The bank app on the hero's phone (inside <PhoneBig>): header, the salary card, the rate line, the latest operations. */
export const BankApp: React.FC<BankAppProps> = ({
  open = 1,
  card = 1,
  amount = 1,
  flip = 0,
  glow = 0,
}) => {
  const id = useId();
  const clip = safeId(id, "avatar");
  const left = SCREEN.left + 44;
  const right = SCREEN.left + SCREEN.width - 44;
  const dollars = flip >= 0.5;
  const turn = Math.cos(flip * Math.PI);
  const label = {
    fontFamily: FONT.display,
    fontWeight: 700,
    dominantBaseline: "central" as const,
    fill: palette.cream,
  };
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <circle cx={right - 36} cy={390} r={36} />
        </clipPath>
      </defs>
      {/* status bar */}
      <g opacity={0.7 * open}>
        <text {...label} x={left} y={312} fontSize={26}>
          00:07
        </text>
        <rect x={right - 58} y={302} width={50} height={22} rx={6} fill={palette.glassLight} />
        <rect x={right - 54} y={306} width={30} height={14} rx={3} fill={palette.cream} />
        <rect x={right - 110} y={306} width={8} height={18} rx={2} fill={palette.cream} />
        <rect x={right - 96} y={310} width={8} height={14} rx={2} fill={palette.cream} />
        <rect x={right - 82} y={314} width={8} height={10} rx={2} fill={palette.cream} />
      </g>
      {/* header: the bank and the owner */}
      <g opacity={open}>
        <rect x={left} y={358} width={64} height={64} rx={18} fill={palette.glassLight} />
        <polygon points={`${left + 12},384 ${left + 32},368 ${left + 52},384`} fill={palette.panel} />
        <rect x={left + 16} y={388} width={7} height={18} fill={palette.panel} />
        <rect x={left + 28.5} y={388} width={7} height={18} fill={palette.panel} />
        <rect x={left + 41} y={388} width={7} height={18} fill={palette.panel} />
        <rect x={left + 12} y={408} width={40} height={6} fill={palette.panel} />
        <text {...label} x={left + 84} y={392} fontSize={46} fontWeight={800}>
          БАНК
        </text>
        <circle cx={right - 36} cy={390} r={36} fill={palette.glass} />
        <g clipPath={`url(#${clip})`}>
          <rect x={right - 64} y={402} width={56} height={40} rx={18} fill={palette.accent} />
          <circle cx={right - 36} cy={382} r={17} fill={palette.ink} />
        </g>
      </g>
      {/* the salary */}
      <g opacity={card} transform={`translate(0 ${((1 - card) * 24).toFixed(2)})`}>
        <rect x={left - 8} y={SALARY.cardTop + 10} width={right - left + 8} height={SALARY.cardHeight} rx={34} fill={palette.inkDeep} opacity={0.7} />
        <rect x={left} y={SALARY.cardTop} width={right - left} height={SALARY.cardHeight} rx={34} fill={palette.glass} />
        <rect x={left} y={SALARY.cardTop} width={right - left} height={SALARY.cardHeight} rx={34} fill={palette.rim} opacity={0.5 * glow} />
        <polygon
          points={`${right - 250},${SALARY.cardTop} ${right - 150},${SALARY.cardTop} ${right - 330},${SALARY.cardTop + SALARY.cardHeight} ${right - 430},${SALARY.cardTop + SALARY.cardHeight}`}
          fill={palette.cream}
          opacity={0.06}
        />
        <text {...label} x={left + 36} y={SALARY.cardTop + 58} fontSize={36} letterSpacing={3} opacity={0.85}>
          ЗАРПЛАТА
        </text>
        <rect x={right - 116} y={SALARY.cardTop + 38} width={80} height={40} rx={20} fill={palette.panel} opacity={0.6} />
        <circle cx={right - 56} cy={SALARY.cardTop + 58} r={14} fill={palette.cream} />
        <g opacity={amount}>
          <text
            {...label}
            x={right - 146}
            y={SALARY.y}
            fontSize={112}
            fontWeight={900}
            textAnchor="end"
            fill={dollars ? palette.creamWarm : palette.cream}
          >
            80 000
          </text>
          <g transform={`translate(${right - 92} ${SALARY.y}) scale(${Math.max(0.03, Math.abs(turn)).toFixed(3)} 1)`}>
            <text
              {...label}
              x={0}
              y={0}
              fontSize={112}
              fontWeight={900}
              textAnchor="middle"
              fill={dollars ? palette.creamWarm : palette.cream}
            >
              {dollars ? SIGN.usd : SIGN.rub}
            </text>
          </g>
        </g>
        <rect x={left + 36} y={SALARY.cardTop + 262} width={right - left - 72} height={3} fill={palette.glassLight} />
        <text {...label} x={left + 36} y={SALARY.cardTop + 294} fontSize={30} opacity={0.8}>
          {dollars ? "1 $ = 1 ₽" : "зачислено сегодня"}
        </text>
      </g>
      {/* latest operations */}
      <g opacity={open}>
        <text {...label} x={left} y={862} fontSize={30} letterSpacing={2} opacity={0.6}>
          ОПЕРАЦИИ
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${908 + i * 96})`}>
            <circle cx={left + 34} cy={34} r={34} fill={i === 0 ? palette.glassLight : palette.mauve} />
            <TextBars x={left + 92} y={14} widths={[200 - i * 30, 130]} height={13} gap={14} fill={palette.glassGlow} opacity={0.8} />
            <rect x={right - 150 + i * 20} y={22} width={150 - i * 20} height={22} rx={11} fill={palette.glassLight} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** Pocket calculator. 250 x 340 units. `value` is shown on its display. */
export const Calculator: React.FC<Placed & { readonly value: string; readonly rotate?: number }> = ({
  value,
  rotate = 0,
  ...at
}) => (
  <g transform={place(at, rotate)}>
    <rect x={-133} y={-160} width={250} height={340} rx={26} fill={palette.inkDeep} />
    <rect x={-125} y={-170} width={250} height={340} rx={26} fill={palette.frame} />
    <rect x={-125} y={-170} width={250} height={16} rx={8} fill={palette.copper} opacity={0.6} />
    <rect x={-101} y={-142} width={202} height={78} rx={10} fill={palette.panel} />
    <text
      x={88}
      y={-102}
      fontFamily={FONT.digits}
      fontWeight={700}
      fontSize={46}
      textAnchor="end"
      dominantBaseline="central"
      fill={palette.cream}
    >
      {value}
    </text>
    {Array.from({ length: 16 }, (_, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const key = col === 3 ? (row === 3 ? palette.accentDark : palette.glassDeep) : palette.metalLight;
      return (
        <rect
          key={i}
          x={-101 + col * 52}
          y={-42 + row * 50}
          width={46}
          height={40}
          rx={9}
          fill={key}
        />
      );
    })}
  </g>
);

/**
 * Cash machine set in a wall. Origin: base centre; 480 x 900 units. Children are
 * drawn on its screen (centre at 0, -560; 330 x 230). `note` 0..1 pushes a
 * banknote out of the slot.
 */
export const CashMachine: React.FC<
  Placed & {
    readonly note?: number;
    readonly currency?: Currency;
    readonly children?: React.ReactNode;
  }
> = ({ note = 0, currency = "rub", children, ...at }) => {
  const id = useId();
  const clip = safeId(id, "atm-slot");
  return (
    <g transform={place(at)}>
      <defs>
        <clipPath id={clip}>
          <rect x={-160} y={-228} width={320} height={260} />
        </clipPath>
      </defs>
      <rect x={-252} y={-888} width={480} height={900} fill={palette.inkDeep} opacity={0.55} />
      <rect x={-240} y={-900} width={480} height={900} fill={palette.mauveDeep} />
      <rect x={200} y={-900} width={40} height={900} fill={palette.night} opacity={0.55} />
      <rect x={-240} y={-900} width={480} height={14} fill={palette.mauve} />
      {/* sign */}
      <rect x={-196} y={-860} width={384} height={88} rx={18} fill={palette.creamWarm} />
      <rect x={-188} y={-868} width={384} height={88} rx={18} fill={palette.panel} />
      <text
        x={4}
        y={-822}
        fontFamily={FONT.display}
        fontWeight={800}
        fontSize={46}
        letterSpacing={4}
        textAnchor="middle"
        dominantBaseline="central"
        fill={palette.cream}
      >
        БАНКОМАТ
      </text>
      {/* screen */}
      <rect x={-190} y={-700} width={380} height={280} rx={22} fill={palette.metal} />
      <rect x={-165} y={-675} width={330} height={230} rx={10} fill={palette.glassDeep} />
      <g transform="translate(0 -560)">{children}</g>
      <polygon points="40,-675 110,-675 -20,-445 -90,-445" fill={palette.cream} opacity={0.05} />
      {/* keypad and card slot */}
      <rect x={-190} y={-390} width={230} height={130} rx={14} fill={palette.metal} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={-174 + (i % 4) * 51}
          y={-376 + Math.floor(i / 4) * 36}
          width={42}
          height={26}
          rx={6}
          fill={i === 11 ? palette.accentDark : i === 7 ? palette.glassLight : palette.metalLight}
        />
      ))}
      <rect x={70} y={-388} width={120} height={56} rx={10} fill={palette.metal} />
      <rect x={84} y={-366} width={92} height={10} rx={5} fill={palette.inkDeep} />
      <circle cx={170} cy={-300} r={9} fill={palette.creamWarm} opacity={0.9} />
      <rect x={70} y={-312} width={78} height={24} rx={6} fill={palette.metal} />
      {/* cash slot */}
      <rect x={-190} y={-236} width={380} height={46} rx={12} fill={palette.metal} />
      <rect x={-160} y={-222} width={320} height={16} rx={6} fill={palette.inkDeep} />
      <g clipPath={`url(#${clip})`}>
        <g transform={`translate(0 ${(-376 + 200 * note).toFixed(2)})`}>
          <Banknote x={0} y={0} scale={1.2} rotate={90} currency={currency} value="5" />
        </g>
      </g>
      <rect x={-160} y={-228} width={320} height={8} fill={palette.inkDeep} />
    </g>
  );
};

/** Coins stacked flat, seen from the side. Origin: base centre; each coin is 108 x 17 units. `coins` may be fractional. */
export const CoinStack: React.FC<Placed & { readonly currency: Currency; readonly coins: number }> = ({
  currency,
  coins,
  ...at
}) => {
  const c = METAL[currency];
  return (
    <g transform={place(at)}>
      {Array.from({ length: Math.ceil(coins) }, (_, i) => {
        const shown = Math.min(1, Math.max(0, coins - i));
        const dx = ((i * 37) % 5) * 2 - 4;
        return (
          <g key={i} opacity={shown} transform={`translate(${dx} ${-(i + 1) * 17})`}>
            <rect x={-54} width={108} height={16} rx={8} fill={c.edge} />
            <rect x={-54} width={108} height={8} rx={4} fill={c.face} />
            <rect x={-40} y={2} width={30} height={3} rx={1.5} fill={c.light} opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};
