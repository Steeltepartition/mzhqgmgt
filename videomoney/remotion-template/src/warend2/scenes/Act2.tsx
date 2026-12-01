import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { Desk } from "../../art/part1/power";
import { Bubble, Glyph, Plate } from "../../art/part1/primitives";
import { Arm, CashStack } from "../../art/warend/after";
import { breathe } from "../../motion";
import { easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CrossBadge } from "../../warend1/scenes/Act1";
import { CROWD } from "../../warend1/scenes/Act2";
import { UNIFORM } from "../../warend1/scenes/Act3";
import { at, CUE, endOf } from "../timing";

/**
 * Act 2, 11.7-20 s: the money that is not there, the jobs that are taken,
 * and the habit that came home with them.
 */

const DESK = { x: 540, y: 884, width: 960, height: 250 } as const;
const HOME_PAY = 2;

/** «На фронте платили в три-четыре раза больше.» Two stacks on a desk; the front one grows to three, then four times the home one. */
export const PayScene: React.FC = () => {
  const t = useT();
  const word = at("три-четыре");
  const half = (word + endOf("три-четыре")) / 2;
  const front = keys(
    t,
    [at("фронте") - 0.1, at("платили"), word - CUE, half - 0.04, half + 0.02, endOf("три-четыре") + 0.06],
    [0, HOME_PAY, HOME_PAY, HOME_PAY * 3, HOME_PAY * 3, HOME_PAY * 4],
  );
  const times = ramp(t, word - CUE, 0.24);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="56% 40%">
      <Stage lightX={0.6} />
      <CashStack x={300} y={DESK.y} scale={1.25} bundles={HOME_PAY} />
      <CashStack x={770} y={DESK.y} scale={1.25} bundles={front} />
      <Desk {...DESK} />
      <Plate x={300} y={1000} text="ДОМА" size={42} />
      <Plate x={770} y={1000} text="ФРОНТ" size={42} />
      <g {...riseIn(times, 20)}>
        <Glyph x={770} y={352} size={170} text={t < half ? "×3" : "×4"} />
      </g>
    </SceneFrame>
  );
};

/** «Дома такой зарплаты нет.» He looks at what he is paid at home; the front pay is a thought with a cross on it. */
export const NoPayScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const thought = ramp(t, at("такой") - CUE, 0.24);
  const no = ramp(t, at("нет") - CUE, 0.2);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="46% 40%">
      <Stage lightX={0.4} dim={0.16 * no} />
      <Character
        x={318}
        y={566}
        scale={1}
        view="front"
        expression={t < at("нет") ? "neutral" : "sad"}
        sweater={UNIFORM}
        look={[0.8, 0.5 - 0.9 * thought]}
        faceTurn={0.4}
        legs={false}
        breath={breathe(frame, fps, 3.4)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
      <CashStack x={770} y={DESK.y} scale={1.25} bundles={HOME_PAY} />
      <Desk {...DESK} />
      <Plate x={770} y={1000} text="ДОМА" size={42} />
      <g {...riseIn(thought, 20)}>
        <Bubble x={760} y={430} width={350} height={340} tail={[-120, 226]}>
          <g opacity={1 - 0.5 * no}>
            <CashStack x={6} y={128} scale={0.76} bundles={HOME_PAY * 4} />
          </g>
          <CrossBadge x={0} y={0} r={86} p={no} />
        </Bubble>
      </g>
    </SceneFrame>
  );
};

const WORKERS = [250, 540, 830] as const;

/** «Работа уже занята.» Every place at the counter has somebody at it; the plate lands on «занята». */
export const JobsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const taken = ramp(t, at("занята") - CUE, 0.22);

  return (
    <SceneFrame to={{ scale: 1.04 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.14 * taken} />
      {WORKERS.map((x, i) => (
        <Character
          key={x}
          x={x}
          y={630}
          scale={0.74}
          view="front"
          expression="neutral"
          sweater={CROWD[i]}
          look={[0, 0.9]}
          head={[0, 8]}
          legs={false}
          breath={breathe(frame + i * 23, fps, 3)}
          armLeft={{ shoulder: 6 }}
          armRight={{ shoulder: 6 }}
        />
      ))}
      {/* their screens, seen from behind */}
      {WORKERS.map((x) => (
        <g key={x} transform={`translate(${x} ${DESK.y})`}>
          <rect x={-88} y={-112} width={168} height={112} rx={10} fill={palette.inkDeep} />
          <rect x={-80} y={-118} width={168} height={112} rx={10} fill={palette.metal} />
          <rect x={-80} y={-118} width={168} height={12} rx={6} fill={palette.metalLight} />
          <circle cx={4} cy={-60} r={11} fill={palette.metalLight} />
          <rect x={-100} y={-8} width={208} height={10} rx={5} fill={palette.metalLight} />
        </g>
      ))}
      <Desk {...DESK} />
      <g {...riseIn(taken, 22)}>
        <Plate x={540} y={356} text="МЕСТ НЕТ" size={66} />
      </g>
    </SceneFrame>
  );
};

const HAND = { x: 470, y: 640, scale: 2.5 } as const;

/** «А привычка решать всё силой — осталась.» An open hand closes into a fist on «силой» and stays that way. */
export const FistScene: React.FC = () => {
  const t = useT();
  const fist = t >= at("силой") - 0.03;
  const stays = ramp(t, at("осталась") - CUE, 0.6, easeInOut);
  const reach = ramp(t, at("А", 2) - 0.1, 0.5, easeInOut);

  return (
    <SceneFrame from={{ scale: 1 }} to={{ scale: 1.08 }} origin="58% 36%">
      <Stage lightX={0.58} dim={0.2 + 0.24 * stays} />
      <g transform={`translate(${((1 - reach) * -90).toFixed(2)} 0) rotate(-5 ${HAND.x} ${HAND.y})`}>
        {/* its hard shadow on the wall */}
        <g transform="translate(54 84)" opacity={0.3 + 0.2 * stays}>
          <Arm {...HAND} sleeve={UNIFORM.base} fist={fist} silhouette={palette.shadow} />
        </g>
        <Arm {...HAND} sleeve={UNIFORM.base} fist={fist} />
      </g>
    </SceneFrame>
  );
};
