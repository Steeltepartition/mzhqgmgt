import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import {
  Badge,
  Ballot,
  BallotBox,
  Book,
  CalendarLeaf,
  Chair,
  DashArrow,
  Desk,
  Doors,
  Hourglass,
  Sheet,
} from "../../art/part1/power";
import { Check, Glyph, Plate } from "../../art/part1/primitives";
import { SuitFront } from "../../art/part1/state";
import { breathe } from "../../motion";
import { palette } from "../../theme";
import { easeInOut, keys, ramp, riseIn } from "../anim";
import { SceneFrame } from "../SceneFrame";
import { useT } from "../Shot";
import { CastShadow, FLOOR_Y, Stage } from "../Stage";
import { at, CUE } from "../timing";
import { SUIT } from "./Act1";

/**
 * Act 2, 12-27 s: closed doors, the empty chair, the constitutional order,
 * early elections and the order that seems clear.
 */

/** «Но за закрытыми дверями главный вопрос уже другой.» Doors shut on the light; the question mark changes. */
export const DoorsScene: React.FC = () => {
  const t = useT();
  const gap = keys(
    t,
    [at("Но") - 0.2, at("закрытыми"), at("дверями") + 0.14],
    [176, 128, 0],
    easeInOut,
  );
  const question = ramp(t, at("главный") - CUE, 0.28);
  const swap = ramp(t, at("другой") - CUE, 0.26, easeInOut);
  const squeeze = Math.abs(1 - 2 * swap);
  const changed = swap > 0.5;

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.14} />
      <Doors x={540} y={FLOOR_Y + 4} gap={gap} />
      <g {...riseIn(question, 26)}>
        <g transform={`translate(540 650) scale(${squeeze.toFixed(3)} 1)`}>
          <Glyph
            x={0}
            y={0}
            size={changed ? 500 : 440}
            text="?"
            fill={changed ? palette.accent : palette.cream}
          />
        </g>
      </g>
    </SceneFrame>
  );
};

/** «Кто теперь отдаёт приказы?» Empty chair behind the desk; an order waits for a signature. */
export const OrdersScene: React.FC = () => {
  const t = useT();
  const who = ramp(t, at("Кто") - CUE, 0.24);
  const order = ramp(t, at("отдаёт") - CUE, 0.36);

  return (
    <SceneFrame to={{ scale: 1.07 }} origin="50% 40%">
      <Stage lightX={0.5} />
      <Chair x={540} y={FLOOR_Y + 30} scale={1.36} />
      <g {...riseIn(who, 16)}>
        <circle cx={540} cy={560} r={104} fill={palette.inkDeep} opacity={0.34} />
        <Glyph x={540} y={566} size={190} text="?" />
      </g>
      <Desk x={540} y={884} width={840} height={260} />
      <g
        opacity={order}
        transform={`translate(${((1 - order) * 200).toFixed(2)} 0)`}
      >
        <Sheet
          x={800}
          y={742}
          width={214}
          height={280}
          rotate={-7}
          title="ПРИКАЗ"
          unsigned
        />
      </g>
    </SceneFrame>
  );
};

/** «По Конституции обязанности президента временно исполняет председатель правительства.» */
export const ConstitutionScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const book = ramp(t, at("По") - 0.17, 0.3);
  const seat = ramp(t, at("обязанности") - CUE, 0.3);
  const glass = ramp(t, at("временно") - CUE, 0.26);
  const sand = keys(t, [at("временно"), at("правительства") + 0.7], [0, 0.85]);
  const arrow = ramp(t, at("исполняет") - CUE, 0.5, easeInOut);
  const premier = ramp(t, at("председатель") - CUE, 0.3);
  const role = ramp(t, at("правительства") - CUE, 0.26);
  const figure = { x: 812, y: 684, scale: 0.56 };

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} />
      <g {...riseIn(book, 22)}>
        <Book x={540} y={424} rotate={-4} scale={1.04} />
      </g>
      <g {...riseIn(seat)}>
        <Chair x={268} y={FLOOR_Y + 2} scale={0.88} />
        <Plate x={268} y={600} text="ПРЕЗИДЕНТ" size={34} />
      </g>
      <g {...riseIn(glass)}>
        <Hourglass x={540} y={792} scale={1.16} p={sand} />
      </g>
      <DashArrow x={414} y={966} length={262} p={arrow} />
      <g {...riseIn(premier)}>
        <Character
          {...figure}
          view="front"
          expression="none"
          sweater={SUIT}
          breath={breathe(frame, fps)}
        />
        <SuitFront {...figure} />
      </g>
      <g {...riseIn(role, 12)}>
        <Plate x={812} y={582} text="ПРЕМЬЕР" size={34} />
      </g>
    </SceneFrame>
  );
};

/** «Досрочные выборы должны пройти не позднее трёх месяцев.» Ballots drop in; three calendar leaves count the deadline. */
export const ElectionsScene: React.FC = () => {
  const t = useT();
  const box = ramp(t, at("Досрочные") - 0.19, 0.3);
  const drop = (start: number) => {
    const p = ramp(t, start, 0.46, easeInOut);
    return { y: 430 + 370 * p, opacity: p <= 0 ? 0 : Math.min(1, (1 - p) * 5 + 0.0) };
  };
  const first = drop(at("выборы") - 0.05);
  const second = drop(at("должны") + 0.12);
  const leaves = [
    ramp(t, at("не") - CUE, 0.24),
    ramp(t, at("позднее") + 0.14, 0.24),
    ramp(t, at("трёх") - CUE, 0.24),
  ];
  const deadline = ramp(t, at("месяцев") - CUE, 0.26);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="46% 44%">
      <Stage lightX={0.42} />
      <g {...riseIn(box)}>
        <g opacity={first.opacity}>
          <Ballot x={300} y={first.y} rotate={-6} scale={1.2} />
        </g>
        <g opacity={second.opacity}>
          <Ballot x={300} y={second.y} rotate={5} scale={1.2} />
        </g>
        <CastShadow
          points={[
            [136, FLOOR_Y],
            [480, FLOOR_Y - 4],
            [700, FLOOR_Y + 200],
            [290, FLOOR_Y + 220],
          ]}
        />
        <BallotBox x={300} y={FLOOR_Y + 4} scale={1.2} />
      </g>
      <g {...riseIn(leaves[0], 22)}>
        <CalendarLeaf x={606} y={466} numeral="1" rotate={-8} scale={0.86} />
      </g>
      <g {...riseIn(leaves[1], 22)}>
        <CalendarLeaf x={742} y={568} numeral="2" rotate={-2} scale={0.86} />
      </g>
      <g {...riseIn(leaves[2], 22)}>
        <CalendarLeaf x={872} y={672} numeral="3" rotate={5} scale={0.86} band={palette.accentDark} />
      </g>
      <g {...riseIn(deadline, 14)}>
        <Plate x={786} y={836} text="КРАЙНИЙ СРОК" size={30} />
      </g>
    </SceneFrame>
  );
};

const STEPS: readonly { readonly y: number; readonly label: string }[] = [
  { y: 402, label: "ПРЕМЬЕР — И. О." },
  { y: 682, label: "ВЫБОРЫ" },
  { y: 962, label: "ДО 3 МЕСЯЦЕВ" },
];

/** «Кажется, порядок понятен.» The three steps tick off one by one. */
export const OrderClearScene: React.FC = () => {
  const t = useT();
  const ticks = [
    ramp(t, at("Кажется") - CUE, 0.2),
    ramp(t, at("порядок") - CUE, 0.2),
    ramp(t, at("понятен") - CUE, 0.2),
  ];
  const rows = ramp(t, at("Кажется") - 0.2, 0.26);

  return (
    <SceneFrame to={{ scale: 1.04 }} origin="50% 44%">
      <Stage lightX={0.5} />
      <g {...riseIn(rows, 16)}>
        <rect x={204} y={402} width={12} height={560} fill={palette.cream} opacity={0.4} />
        {STEPS.map((step, i) => (
          <g key={step.label}>
            <Badge x={210} y={step.y} r={108}>
              {i === 0 ? (
                <g transform="scale(1.18)">
                  <path d="M-52 56Q-52 14 0 14Q52 14 52 56Z" fill={palette.mauveDeep} />
                  <polygon points="-12,14 12,14 0,50" fill={palette.porcelainLight} />
                  <polygon points="-4,18 4,18 5,40 0,48 -5,40" fill={palette.accentDark} />
                  <circle cx={0} cy={-18} r={30} fill={palette.inkLit} />
                </g>
              ) : null}
              {i === 1 ? <BallotBox x={-2} y={62} scale={0.47} /> : null}
              {i === 2 ? <CalendarLeaf x={2} y={6} numeral="3" scale={0.58} label="МЕС." /> : null}
            </Badge>
            <Glyph x={352} y={step.y} size={58} text={step.label} anchor="start" weight={800} />
            <g
              opacity={ticks[i]}
              transform={`translate(296 ${step.y + 76}) scale(${(1.3 - 0.3 * ticks[i]).toFixed(3)})`}
            >
              <circle cx={-3} cy={3} r={46} fill={palette.inkDeep} />
              <circle r={46} fill={palette.glassLight} />
              <Check x={0} y={0} size={56} fill={palette.ink} />
            </g>
          </g>
        ))}
      </g>
    </SceneFrame>
  );
};
