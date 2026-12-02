import type { ReactNode } from "react";
import { Character } from "../art/Character";
import { PhoneBig } from "../art/part1/daily";
import { CalendarLeaf, Sheet } from "../art/part1/power";
import { SuitFront } from "../art/part1/state";
import {
  AlarmBadge,
  BankIcon,
  Domino,
  ExchangeKiosk,
  FactoryIcon,
  HouseIcon,
  PauseBadge,
  ShopIcon,
  TradingScreen,
  WorkerIcon,
} from "../art/dollar/market";
import {
  BankApp,
  Banknote,
  Calculator,
  CashMachine,
  Coin,
  CoinStack,
  RateBoard,
} from "../art/dollar/money";
import {
  Car,
  CashRegister,
  Glasses,
  PalmIsland,
  Plane,
  ProductBox,
  SaleTag,
  ShopFront,
  ShoppingCart,
  Smartphone,
  Ticket,
} from "../art/dollar/shop";
import type { Sprite } from "../sprites";
import { palette } from "../theme";

/**
 * Drawings added for «Что будет, если доллар станет стоить один рубль?»,
 * part 1, as stand-alone sprites on a transparent canvas. Merged into
 * SPRITES, so `npm run export:svg` and `export:pngs d1-` write them next to
 * the kit's own. No Remotion imports here.
 */

const SUIT = { base: palette.mauveDeep, shade: palette.night } as const;
const NEW_RATES = [
  { code: "USD", value: "1.00", main: true },
  { code: "EUR", value: "1.08" },
] as const;

const leaf = (numeral: string, label: string, band?: string): Sprite => ({
  width: 230,
  height: 270,
  node: <CalendarLeaf x={118} y={142} numeral={numeral} label={label} band={band} />,
});

const phone = (flip: number): Sprite => ({
  width: 760,
  height: 1380,
  node: (
    <g transform="translate(-160 -212)">
      <PhoneBig>
        <BankApp flip={flip} glow={flip} />
      </PhoneBig>
    </g>
  ),
});

const domino = (icon: ReactNode): Sprite => ({
  width: 130,
  height: 290,
  node: (
    <Domino x={68} y={282}>
      {icon}
    </Domino>
  ),
});

export const DOLLAR1_SPRITES: Record<string, Sprite> = {
  // money
  "d1-coin-dollar": { width: 140, height: 140, node: <Coin x={72} y={66} currency="usd" /> },
  "d1-coin-rouble": { width: 140, height: 140, node: <Coin x={72} y={66} currency="rub" /> },
  "d1-note-dollar": { width: 260, height: 140, node: <Banknote x={132} y={64} currency="usd" /> },
  "d1-note-rouble": { width: 260, height: 140, node: <Banknote x={132} y={64} currency="rub" /> },
  "d1-coin-stack": { width: 124, height: 150, node: <CoinStack x={62} y={146} currency="rub" coins={8} /> },
  "d1-rate-board-before": {
    width: 590,
    height: 470,
    node: (
      <RateBoard
        x={302}
        y={228}
        title="КУРС ВАЛЮТ"
        rows={[
          { code: "USD", value: "92.40", main: true },
          { code: "EUR", value: "99.70" },
          { code: "CNY", value: "12.70" },
        ]}
      />
    ),
  },
  "d1-rate-board-after": { width: 590, height: 290, node: <RateBoard x={302} y={138} rows={NEW_RATES} /> },
  "d1-exchange-kiosk": {
    width: 680,
    height: 930,
    node: (
      <ExchangeKiosk x={340} y={924}>
        <RateBoard x={0} y={0} width={520} rows={NEW_RATES} />
      </ExchangeKiosk>
    ),
  },
  "d1-cash-machine": { width: 510, height: 920, node: <CashMachine x={258} y={908} note={0.8} /> },
  "d1-calculator": { width: 270, height: 360, node: <Calculator x={138} y={174} value="1500" /> },

  // the first hours
  "d1-calendar-20-years": leaf("20", "ЛЕТ"),
  "d1-calendar-day-1": leaf("1", "СУТКИ"),
  "d1-calendar-day-2": leaf("2", "СУТКИ"),
  "d1-calendar-day-3": leaf("3", "СУТКИ", palette.accentDark),
  "d1-sheet-reform": {
    width: 270,
    height: 340,
    node: <Sheet x={140} y={166} width={230} height={300} title="РЕФОРМА" />,
  },
  "d1-phone-salary-roubles": phone(0),
  "d1-phone-salary-dollars": phone(1),

  // things that cost next to nothing
  "d1-smartphone": { width: 220, height: 410, node: <Smartphone x={112} y={196} /> },
  "d1-car": { width: 640, height: 240, node: <Car x={306} y={222} /> },
  "d1-plane": { width: 570, height: 230, node: <Plane x={298} y={124} /> },
  "d1-ticket": { width: 400, height: 180, node: <Ticket x={204} y={84} /> },
  "d1-tag-price": { width: 300, height: 100, node: <SaleTag x={152} y={46} text="$ 1 000" /> },
  "d1-tag-sale": { width: 210, height: 100, node: <SaleTag x={106} y={46} text="−99%" sale /> },
  "d1-cart": {
    width: 460,
    height: 420,
    node: (
      <ShoppingCart x={258} y={404}>
        <ProductBox x={-70} y={-150} width={130} height={170} tone={0} />
        <ProductBox x={64} y={-150} width={120} height={130} tone={1} />
      </ShoppingCart>
    ),
  },
  "d1-palm-island": { width: 256, height: 226, node: <PalmIsland x={128} y={130} /> },

  // panic
  "d1-trading-screen": { width: 850, height: 650, node: <TradingScreen x={432} y={316} /> },
  "d1-trading-halted": {
    width: 850,
    height: 650,
    node: (
      <TradingScreen x={432} y={316} frozen={1}>
        <PauseBadge x={0} y={20} />
      </TradingScreen>
    ),
  },
  "d1-pause": { width: 240, height: 240, node: <PauseBadge x={124} y={116} /> },
  "d1-alarm": { width: 100, height: 100, node: <AlarmBadge x={52} y={48} /> },
  "d1-shop-open": { width: 900, height: 830, node: <ShopFront x={450} y={822} /> },
  "d1-shop-shut": { width: 900, height: 830, node: <ShopFront x={450} y={822} lit={0.3} shutter={1} /> },
  "d1-till": { width: 290, height: 290, node: <CashRegister x={144} y={284} value="----" /> },
  "d1-product-box": { width: 160, height: 180, node: <ProductBox x={80} y={176} /> },

  // the economy
  "d1-economist": {
    width: 440,
    height: 920,
    node: (
      <>
        <Character x={220} y={118} view="front" expression="scared" sweater={SUIT} />
        <SuitFront x={220} y={118} />
        <Glasses x={220} y={118} />
      </>
    ),
  },
  "d1-domino-bank": domino(<BankIcon x={0} y={0} />),
  "d1-domino-factory": domino(<FactoryIcon x={0} y={0} />),
  "d1-domino-shop": domino(<ShopIcon x={0} y={0} />),
  "d1-domino-jobs": domino(<WorkerIcon x={0} y={0} />),
  "d1-domino-home": domino(<HouseIcon x={0} y={0} />),
};
