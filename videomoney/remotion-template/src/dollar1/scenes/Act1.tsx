import React from "react";
import { Wall } from "../../art/Backdrop";
import { TimerDisplay } from "../../art/TimerDisplay";
import { Balance, CalendarLeaf, Desk, Hourglass, Sheet } from "../../art/part1/power";
import { Glyph, Plate } from "../../art/part1/primitives";
import { Moon } from "../../art/part1/state";
import { ExchangeKiosk } from "../../art/dollar/market";
import { Coin, CoinStack, RateBoard } from "../../art/dollar/money";
import { PaperPile } from "../../art/warend/aftermath";
import { LitBlocks } from "../../art/warend/home";
import { PlatformLamp } from "../../art/warend/rail";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Sky, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CrossBadge } from "../../warend1/scenes/Act1";
import { at, CUE, eurRate, usdRate, wavering } from "../timing";

/**
 * Act 1, 0-11.2 s: the question on the rate board and on the scales, the two
 * ways it does not happen (twenty years, decades of reforms) and the one it
 * does: overnight.
 */

/** «Что будет, если завтра» The rate board of an exchange office, its digits wavering; the leaf «ЗАВТРА ?». */
export const HookBoardScene: React.FC = () => {
  const t = useT();
  const leaf = ramp(t, at("завтра") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 34%">
      <Wall width={FRAME.width} height={FRAME.height} />
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.42} />
      <RateBoard
        x={540}
        y={590}
        scale={1.6}
        title="КУРС ВАЛЮТ"
        rows={[
          { code: "USD", value: wavering(92.4, t), main: true },
          { code: "EUR", value: wavering(99.7, t, 3) },
          { code: "CNY", value: wavering(12.7, t, 7) },
        ]}
      />
      <g {...riseIn(leaf, 26)}>
        <CalendarLeaf
          x={872}
          y={1000}
          scale={1.12}
          rotate={6}
          numeral="?"
          label="ЗАВТРА"
          band={palette.accentDark}
        />
      </g>
    </SceneFrame>
  );
};

const SCALES = { x: 540, y: FLOOR_Y + 10, scale: 0.9 } as const;
/** Pans of the scales in frame coordinates, when the beam is level. */
const PAN = { left: SCALES.x - 297, right: SCALES.x + 297, top: SCALES.y - 387 } as const;
const STACK = 8;

/** «один доллар станет стоить ровно один рубль?» One dollar against a stack of roubles; on «ровно» the stack shrinks to one coin and the scales still balance. */
export const HookScalesScene: React.FC = () => {
  const t = useT();
  const drop = ramp(t, at("доллар") - CUE, 0.24, easeInOut);
  const shrink = ramp(t, at("ровно") - CUE, 0.5, easeInOut);
  const single = ramp(t, at("один", 2) - 0.02, 0.18);
  const equal = ramp(t, at("рубль") - CUE, 0.26);
  const angle = keys(
    t,
    [at("доллар") + 0.1, at("доллар") + 0.4, at("ровно") - CUE, at("ровно") + 0.3, at("рубль") + 0.1],
    [9, 0, 0, -8, 0],
    easeInOut,
  );
  const roubles = Math.round(lerp(92, 1, shrink));
  const dip = Math.sin((angle * Math.PI) / 180) * 297;

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} />
      <RateBoard
        x={540}
        y={330}
        width={580}
        rows={[{ code: "USD", value: usdRate(t, at("рубль") - 0.16), main: true }]}
      />
      <Balance
        {...SCALES}
        angle={angle}
        left={
          <g opacity={drop} transform={`translate(0 ${((1 - drop) * -220).toFixed(2)})`}>
            <Coin x={0} y={-70} currency="usd" />
          </g>
        }
        right={
          <>
            <g opacity={1 - single}>
              <CoinStack x={0} y={-4} scale={0.8} currency="rub" coins={lerp(STACK, 1, shrink)} />
            </g>
            <g opacity={single}>
              <Coin x={0} y={-70} currency="rub" />
            </g>
          </>
        }
      />
      <g opacity={drop}>
        <Plate x={PAN.left} y={PAN.top + 118 - dip} text="1 $" size={44} />
      </g>
      <Plate
        x={PAN.right}
        y={PAN.top + 118 + dip}
        text={`${roubles} ₽`}
        size={44}
      />
      <g {...riseIn(equal, 18)}>
        <Glyph x={540} y={PAN.top - 30} size={170} text="=" fill={palette.creamWarm} />
      </g>
    </SceneFrame>
  );
};

const YEARS = [
  { dx: -74, dy: 26, rotate: -13 },
  { dx: 66, dy: 22, rotate: 11 },
  { dx: -30, dy: 10, rotate: -6 },
  { dx: 34, dy: 6, rotate: 5 },
] as const;

/** «Не через двадцать лет.» A thick pile of calendars «20 ЛЕТ», an hourglass, and the cross on «лет». */
export const NotYearsScene: React.FC = () => {
  const t = useT();
  const sand = keys(t, [at("Не") - 0.1, at("лет") + 0.5], [0.1, 0.6]);
  const no = ramp(t, at("лет") - CUE, 0.2);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="46% 40%">
      <Stage lightX={0.45} dim={0.2 * no} />
      {YEARS.map((leaf) => (
        <CalendarLeaf
          key={leaf.rotate}
          x={400 + leaf.dx}
          y={640 + leaf.dy}
          scale={2.05}
          rotate={leaf.rotate}
          numeral=""
          label=""
        />
      ))}
      <CalendarLeaf x={400} y={640} scale={2.05} rotate={-2} numeral="20" label="ЛЕТ" />
      <Hourglass x={858} y={560} scale={1.9} p={sand} />
      <CrossBadge x={654} y={884} r={112} p={no} />
    </SceneFrame>
  );
};

const REFORMS = [
  { x: 286, y: 560, rotate: -9, word: "Не", nth: 2 },
  { x: 540, y: 520, rotate: 2, word: "после", nth: 1 },
  { x: 794, y: 560, rotate: 10, word: "десятилетий", nth: 1 },
] as const;
const DESK = { x: 540, y: 884, width: 960, height: 250 } as const;

/** «Не после десятилетий реформ.» Three papers «РЕФОРМА» over a desk where the piles keep growing; the cross on «реформ». */
export const NotReformsScene: React.FC = () => {
  const t = useT();
  const piles = keys(t, [at("Не", 2) - 0.1, at("реформ") + 0.4], [0.15, 1], easeInOut);
  const no = ramp(t, at("реформ") + 0.1, 0.2);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.2 * no} />
      {REFORMS.map((paper, i) => (
        <g key={paper.x} {...riseIn(ramp(t, at(paper.word, paper.nth) - (i === 0 ? 0.12 : CUE), 0.24), 24)}>
          <Sheet x={paper.x} y={paper.y} scale={1.12} rotate={paper.rotate} title="РЕФОРМА" />
        </g>
      ))}
      <PaperPile x={196} y={DESK.y} scale={1.25} sheets={2 + 10 * piles} />
      <PaperPile x={884} y={DESK.y} scale={1.25} sheets={1 + 13 * piles} />
      <Hourglass x={540} y={DESK.y - 86} scale={0.95} p={0.2 + 0.6 * piles} />
      <Desk {...DESK} />
      <CrossBadge x={540} y={600} r={128} p={no} />
    </SceneFrame>
  );
};

const STARS: readonly (readonly [number, number, number])[] = [
  [96, 286, 4],
  [470, 262, 3],
  [612, 356, 3],
  [978, 470, 3],
  [70, 540, 3],
  [392, 420, 3],
];

/** «А внезапно. За одну ночь.» An exchange kiosk at night; the clock turns to 00:00 on «ночь» and the board rolls over to 1.00. */
export const OvernightScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const midnight = at("ночь") - 0.03;
  const moon = keys(t, [at("А") - 0.1, at("ночь") + 0.7], [0, 1]);
  const flash = keys(t, [midnight, midnight + 0.1, midnight + 0.6], [0, 1, 0]);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 44%">
      <Sky time="night" groundY={ground} />
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={palette.cream} opacity={0.55 + 0.3 * Math.sin(t * 1.7 + i * 1.9)} />
      ))}
      <Moon x={lerp(330, 452, moon)} y={lerp(336, 262, moon)} scale={1.05} />
      <LitBlocks baseY={ground} lit={0.22} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.45} />
      <PlatformLamp x={64} y={ground} scale={1.16} />
      <ExchangeKiosk x={560} y={ground} scale={0.82}>
        <circle r={330} fill={palette.creamWarm} opacity={0.16 * flash} />
        <RateBoard
          x={0}
          y={0}
          width={520}
          rows={[
            { code: "USD", value: usdRate(t, midnight), main: true },
            { code: "EUR", value: eurRate(t, midnight) },
          ]}
        />
      </ExchangeKiosk>
      <TimerDisplay
        x={852}
        y={300}
        scale={1.3}
        value={t < midnight ? "23:59" : "00:00"}
        colon={Math.floor(t * 2) % 2 === 0}
      />
    </SceneFrame>
  );
};
