import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Wall } from "../../art/Backdrop";
import { Character } from "../../art/Character";
import { TimerDisplay } from "../../art/TimerDisplay";
import { PhoneBig, PhoneHand } from "../../art/part1/daily";
import { DashArrow } from "../../art/part1/power";
import { Bubble, Check } from "../../art/part1/primitives";
import {
  Firework,
  IncomingCall,
  LitBlocks,
  SoldierIcon,
  Tear,
  TrainIcon,
} from "../../art/warend/home";
import { PlatformLamp } from "../../art/warend/rail";
import { blinkAt, breathe } from "../../motion";
import { easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Sky, Stage, StageFront } from "../../part1/Stage";
import { palette } from "../../theme";
import { at, CUE, endOf } from "../timing";

/**
 * Act 2, 8.5-15.3 s: the first hours. Lights and fireworks over the city,
 * people in tears on the street, the call from home and its two sentences.
 */

/** Muted clothes of everyone but the hero. */
export const CROWD = [
  { base: palette.mauve, shade: palette.mauveDeep },
  { base: palette.glass, shade: palette.glassDeep },
  { base: palette.stone, shade: palette.metalLight },
] as const;

const FIREWORKS = [
  { x: 668, y: 520, radius: 132, fill: palette.creamWarm, delay: 0 },
  { x: 150, y: 506, radius: 112, fill: palette.rim, delay: 0.3 },
  { x: 924, y: 372, radius: 140, fill: palette.copper, delay: 0.55 },
  { x: 600, y: 310, radius: 96, fill: palette.creamWarm, delay: 0.8 },
] as const;

/** «Первые часы — эйфория.» The hours count up, the windows come on, fireworks open over the roofs. */
export const EuphoriaScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const lit = keys(t, [at("Первые") - 0.1, at("эйфория") + 0.9], [0.04, 1], easeInOut);
  const counted = keys(t, [at("Первые"), endOf("часы")], [0, 3]);
  const hours = Math.min(3, Math.floor(counted + 0.001));

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 46%">
      <Sky time="night" groundY={ground} />
      {/* behind the roofs */}
      {FIREWORKS.map((burst) => (
        <Firework
          key={burst.x}
          x={burst.x}
          y={burst.y}
          radius={burst.radius}
          fill={burst.fill}
          p={(t - (at("эйфория") - CUE + burst.delay)) / 1.25}
        />
      ))}
      <LitBlocks baseY={ground} lit={lit} />
      <TimerDisplay
        x={170}
        y={316}
        scale={1.25}
        value={`0${hours}:00`}
        colon={Math.floor(t * 2) % 2 === 0}
      />
    </SceneFrame>
  );
};

const EYES = [-42.5, 42.5] as const;

/** Tears running down a face. Units of the figure: head radius 100. */
const Tears: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly time: number;
  readonly amount: number;
}> = ({ x, y, scale, time, amount }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {EYES.map((eye, k) => {
      const phase = (time * 1.15 + k * 0.45) % 1;
      return (
        <Tear
          key={eye}
          x={eye + (k === 0 ? -6 : 6)}
          y={34 + phase * 52}
          scale={1.5}
          opacity={amount * Math.min(1, phase * 6) * (1 - phase * 0.85)}
        />
      );
    })}
  </g>
);

/** «Люди плачут на улицах.» Three people under a street lamp, the hero among them, crying with joy. */
export const StreetScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const cry = ramp(t, at("плачут") - CUE, 0.3);
  const cheer = ramp(t, at("Люди") - 0.1, 0.4, easeInOut);
  const people = [
    { x: 236, y: 634, scale: 0.62 },
    { x: 540, y: 620, scale: 0.66 },
    { x: 836, y: 640, scale: 0.61 },
  ] as const;

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Sky time="night" groundY={ground} />
      <LitBlocks baseY={ground} lit={0.9} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.5} />
      <PlatformLamp x={846} y={ground} scale={1.22} />
      <Character
        {...people[0]}
        view="front"
        expression="happy"
        sweater={CROWD[0]}
        blink={cry * 0.75}
        breath={breathe(frame, fps, 2.6)}
        armLeft={{ shoulder: 12 + 138 * cheer, elbow: 14 }}
        armRight={{ shoulder: 12 + 132 * cheer, elbow: 18 }}
      />
      <Character
        {...people[2]}
        view="front"
        expression="sad"
        sweater={CROWD[1]}
        headTilt={-5}
        breath={breathe(frame + 20, fps, 2.2)}
        armLeft={{ shoulder: 16, elbow: 134 * cry }}
        armRight={{ shoulder: 16, elbow: 134 * cry }}
      />
      <Character
        {...people[1]}
        view="front"
        expression="happy"
        blink={blinkAt(frame, fps, [0.5])}
        look={[0, -0.4]}
        breath={breathe(frame + 9, fps, 2.4)}
        armLeft={{ shoulder: 10 }}
        armRight={{ shoulder: 10 }}
      />
      {people.map((person) => (
        <Tears key={person.x} x={person.x} y={person.y} scale={person.scale} time={t} amount={cry} />
      ))}
    </SceneFrame>
  );
};

/** «Звонят родным.» The hero's phone: a call from home. */
export const CallScene: React.FC = () => {
  const t = useT();
  const shown = ramp(t, at("Звонят") - 0.1, 0.24);

  return (
    <SceneFrame from={{ scale: 1.02, y: 10 }} to={{ scale: 1.06, y: -14 }} origin="50% 40%">
      <Wall width={FRAME.width} height={FRAME.height} />
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.42} />
      <PhoneBig>
        <g {...riseIn(shown, 24)}>
          <IncomingCall name="МАМА" time={t} />
        </g>
      </PhoneBig>
    </SceneFrame>
  );
};

/** «Он живой. Он едет».» The hero listens: one bubble per sentence, relief on the second. */
export const AliveScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const alive = ramp(t, at("Он") - CUE, 0.24);
  const coming = ramp(t, at("Он", 2) - CUE, 0.24);
  const arrow = ramp(t, at("едет") - CUE, 0.4, easeInOut);
  const relief = ramp(t, at("едет") + 0.1, 0.3);
  const expression =
    t < at("живой") + 0.12 ? "neutral" : t < at("едет") + 0.1 ? "surprised" : "happy";

  const hero = { x: 372, y: 690, scale: 1.1 };
  const shoulder = 26;
  const elbow = 138;
  // forward kinematics of the rig's screen-right arm: where the hand ends up
  const rad = Math.PI / 180;
  const elbowX = 66 + 142 * Math.sin(shoulder * rad);
  const elbowY = 165 + 142 * Math.cos(shoulder * rad);
  const handX = elbowX + 165 * Math.sin((shoulder + elbow) * rad);
  const handY = elbowY + 165 * Math.cos((shoulder + elbow) * rad);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="44% 40%">
      <Stage lightX={0.4} />
      <Character
        {...hero}
        view="front"
        expression={expression}
        look={[0.5, -0.1]}
        faceTurn={0.3}
        headTilt={4}
        blink={relief * 0.7}
        breath={breathe(frame, fps, 3)}
        armLeft={{ shoulder: 9 }}
        armRight={{ shoulder, elbow }}
        legs={false}
      />
      <PhoneHand
        x={hero.x + hero.scale * (handX - 14)}
        y={hero.y + hero.scale * (handY - 86)}
        scale={1.34}
        on={0}
        rotate={-10}
      />
      <Tear
        x={hero.x - hero.scale * 50}
        y={hero.y + hero.scale * 46}
        scale={1.7}
        opacity={relief}
      />
      {/* the hero stands behind a sill, like in the last shot of the first film */}
      <StageFront />
      <rect x={0} y={FLOOR_Y - 8} width={FRAME.width} height={26} fill={palette.frame} />
      <g {...riseIn(alive, 22)}>
        <Bubble x={800} y={384} width={330} height={210} tail={[-150, 150]}>
          <SoldierIcon x={-70} y={4} scale={1.25} />
          <circle cx={74} cy={8} r={48} fill={palette.inkDeep} />
          <circle cx={78} cy={2} r={48} fill={palette.glassDeep} />
          <Check x={78} y={4} size={62} />
        </Bubble>
      </g>
      <g {...riseIn(coming, 22)}>
        <Bubble x={822} y={690} width={330} height={210} tail={[-160, 70]}>
          <DashArrow x={-128} y={4} length={130} p={arrow} fill={palette.ink} />
          <TrainIcon x={78} y={-2} scale={1.2} />
        </Bubble>
      </g>
    </SceneFrame>
  );
};
