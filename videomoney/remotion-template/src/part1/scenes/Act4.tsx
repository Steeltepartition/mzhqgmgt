import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { Wall } from "../../art/Backdrop";
import { Character } from "../../art/Character";
import { TimerDisplay } from "../../art/TimerDisplay";
import {
  Briefcase,
  CityBlocks,
  MetroSign,
  NamePlate,
  PortraitFrame,
  PriceTag,
} from "../../art/part1/daily";
import { Chair } from "../../art/part1/power";
import { Bubble, Glyph } from "../../art/part1/primitives";
import { KremlinWall, Palace } from "../../art/part1/state";
import { blinkAt, breathe } from "../../motion";
import { palette } from "../../theme";
import { easeInOut, keys, ramp, riseIn } from "../anim";
import { SceneFrame } from "../SceneFrame";
import { useT } from "../Shot";
import { FLOOR_Y, FRAME, Sky, Stage, StageFront } from "../Stage";
import { at, CUE } from "../timing";

/**
 * Act 4, 48-58 s: the argument at the top, the hero's ordinary morning and
 * the closing question.
 */

/** «И пока наверху выясняют, кто руководит,» Behind a lit window two figures argue; the camera looks up. */
export const UpstairsScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const first = ramp(t, at("выясняют") - CUE, 0.22);
  const second = ramp(t, at("кто", 3) - CUE, 0.22);

  return (
    <SceneFrame from={{ scale: 1.05, y: -36 }} to={{ scale: 1.05, y: 28 }} origin="50% 40%">
      <Sky time="dawn" groundY={ground} />
      <Palace x={540} y={960} scale={1.56} light={1} people />
      <KremlinWall x={-20} y={ground} width={1120} height={200} />
      <g {...riseIn(first, 14)}>
        <Bubble x={226} y={378} width={220} height={170} tail={[128, 176]}>
          <Glyph x={0} y={2} size={118} text="?" fill={palette.ink} shadow="none" />
        </Bubble>
      </g>
      <g {...riseIn(second, 14)}>
        <Bubble x={846} y={378} width={250} height={170} tail={[-134, 176]}>
          <Chair x={-44} y={54} scale={0.2} />
          <Glyph x={62} y={2} size={104} text="?" fill={palette.ink} shadow="none" />
        </Bubble>
      </g>
    </SceneFrame>
  );
};

/** «ты просыпаешься» The hero in bed, seen from above; the eyes open with the word. */
export const WakeScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = ramp(t, at("просыпаешься") - 0.04, 0.16);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 32%">
      <Wall width={FRAME.width} height={FRAME.height} />
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.3} />
      {/* bed from above: headboard, sheet, pillow */}
      <rect x={112} y={262} width={856} height={104} rx={26} fill={palette.frameDeep} />
      <rect x={120} y={252} width={856} height={104} rx={26} fill={palette.frame} />
      <rect x={150} y={340} width={796} height={1300} fill={palette.porcelainDeep} />
      <rect x={278} y={402} width={524} height={300} rx={70} fill={palette.stone} />
      <rect x={286} y={392} width={524} height={300} rx={70} fill={palette.porcelainLight} />
      <TimerDisplay
        x={548}
        y={304}
        scale={1.14}
        value="07:00"
        colon={Math.floor(t * 2) % 2 === 0}
      />
      <Character
        x={548}
        y={560}
        scale={1.12}
        view="front"
        expression="neutral"
        blink={1 - open}
        look={[0, -0.2 * open]}
        breath={breathe(frame, fps)}
        legs={false}
      />
      {/* blanket: cold, with a lighter fold at the top */}
      <rect x={150} y={806} width={796} height={860} fill={palette.glass} />
      <rect x={150} y={792} width={796} height={64} rx={20} fill={palette.glassLight} />
      {/* morning light from the window */}
      <polygon points="560,250 1080,250 1080,700 700,1300 300,1300" fill={palette.cream} opacity={0.08} />
    </SceneFrame>
  );
};

/** «и собираешься на работу.» The hero, briefcase in hand, heads for the metro; the office lights are on. */
export const WorkScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const sign = ramp(t, at("на") - CUE, 0.24);
  const hero = { x: 372, y: 634, scale: 0.63 };

  return (
    <SceneFrame from={{ scale: 1.03, x: 26 }} to={{ scale: 1.08, x: -22 }} origin="62% 46%">
      <Sky time="dawn" groundY={ground} />
      <CityBlocks baseY={ground} lit={0.7 + 0.3 * sign} />
      <rect x={640} y={890} width={330} height={36} rx={8} fill={palette.frame} />
      <rect x={664} y={926} width={282} height={ground - 926} fill={palette.night} />
      <polygon
        points={`664,${ground} 946,${ground} 946,1040 664,1076`}
        fill={palette.inkDeep}
        opacity={0.5}
      />
      <MetroSign x={806} y={890} scale={0.74} glow={sign} />
      <Character
        {...hero}
        view="back"
        edge="right"
        breath={breathe(frame, fps)}
        lean={-2}
        armLeft={{ shoulder: 9 }}
        armRight={{ shoulder: 12 }}
      />
      <Briefcase x={hero.x + hero.scale * 132} y={hero.y + hero.scale * 470} scale={0.66} />
    </SceneFrame>
  );
};

const LETTERS = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ";
const SURNAME = "ПУТИН";

/** «Что изменится для тебя раньше: фамилия президента или сумма на ценнике?» */
export const FinalScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const question = ramp(t, at("Что", 2) - 0.16, 0.26);
  const portrait = ramp(t, at("фамилия") - CUE, 0.26);
  const price = ramp(t, at("сумма") - CUE, 0.26);
  const side = keys(
    t,
    [at("фамилия") - 0.12, at("фамилия") + 0.13, at("или") + 0.02, at("или") + 0.27],
    [0, -1, -1, 1],
    easeInOut,
  );
  const up = keys(t, [at("фамилия") - 0.12, at("фамилия") + 0.13], [0, -0.7], easeInOut);
  const worried = t > at("ценнике") - 0.02;

  // the surname on the plate dissolves into question marks, one cell after another
  const shuffle = t - at("фамилия");
  const letters = SURNAME.split("")
    .map((letter, i) => {
      if (shuffle < i * 0.06) {
        return letter;
      }
      if (shuffle > 0.5 + i * 0.1) {
        return "?";
      }
      return LETTERS[Math.floor(random(`name-${i}-${Math.floor(frame / 2)}`) * LETTERS.length)];
    })
    .join("");

  // the price climbs while the tag is being named
  const climb = ramp(t, at("сумма") + 0.05, at("ценнике") + 0.36 - at("сумма"), easeInOut);
  const amount = Math.round(89 + 60 * climb);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 46%">
      <Stage lightX={0.5} />
      <g style={{ filter: `brightness(${(0.62 + 0.38 * portrait).toFixed(3)})` }}>
        <PortraitFrame x={252} y={516} scale={0.94} />
        <NamePlate x={252} y={754} letters={letters} />
      </g>
      <g style={{ filter: `brightness(${(0.62 + 0.38 * price).toFixed(3)})` }}>
        <PriceTag
          x={806}
          y={556}
          scale={0.9}
          rotate={3 * Math.sin(t * 1.6)}
          price={`${amount} ₽`}
        />
      </g>
      <g {...riseIn(question, 18)}>
        <Glyph x={540} y={452} size={250} text="?" />
      </g>
      <Character
        x={540}
        y={856}
        scale={1.24}
        view="front"
        expression={worried ? "scared" : "neutral"}
        look={[0.85 * side, up]}
        faceTurn={0.5 * side}
        blink={blinkAt(frame, fps, [1.05])}
        breath={breathe(frame, fps)}
        legs={false}
      />
      <StageFront />
      <rect x={0} y={FLOOR_Y - 8} width={FRAME.width} height={26} fill={palette.frame} />
    </SceneFrame>
  );
};
