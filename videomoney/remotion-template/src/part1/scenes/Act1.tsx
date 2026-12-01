import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Wall } from "../../art/Backdrop";
import { Character } from "../../art/Character";
import { StoneBox } from "../../art/Props";
import { TimerDisplay } from "../../art/TimerDisplay";
import {
  Blanket,
  BIG_PHONE,
  ChannelPost,
  PhoneBig,
  PhoneHand,
  WindowMorning,
} from "../../art/part1/daily";
import { Bubble } from "../../art/part1/primitives";
import {
  FlagPole,
  KremlinTower,
  KremlinWall,
  Lectern,
  Moon,
  Palace,
  SuitFront,
} from "../../art/part1/state";
import { breathe } from "../../motion";
import { palette } from "../../theme";
import { easeInOut, keys, lerp, ramp, riseIn } from "../anim";
import { SceneFrame } from "../SceneFrame";
import { useT } from "../Shot";
import { CastShadow, FLOOR_Y, FRAME, Sky, Stage } from "../Stage";
import { at, CUE } from "../timing";

/**
 * Act 1, 0-12 s: the hypothesis, the night, the morning phone, two
 * contradicting channels and the silent lectern.
 */

export const SUIT = { base: palette.mauveDeep, shade: palette.night } as const;

const LECTERN = { x: 540, y: FLOOR_Y + 2, scale: 1.24 } as const;
const FLAG = { x: 134, y: FLOOR_Y + 6, scale: 1.06 } as const;

const LecternShadow: React.FC = () => (
  <CastShadow
    points={[
      [410, FLOOR_Y],
      [720, FLOOR_Y - 6],
      [960, FLOOR_Y + 250],
      [560, FLOOR_Y + 270],
    ]}
  />
);

/** «Что будет, если Путин умрёт?» The figure at the state lectern fades away on the last word. */
export const HookScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gone = ramp(t, at("умрёт") - CUE, 0.45, easeInOut);
  const figure = { x: 540, y: 452, scale: 1.45 };

  return (
    <SceneFrame to={{ scale: 1.07 }} origin="50% 34%">
      <Stage lightX={0.5} dim={0.24 * gone} />
      <FlagPole {...FLAG} />
      <g opacity={1 - gone}>
        <Character
          {...figure}
          view="front"
          expression="none"
          sweater={SUIT}
          legs={false}
          armLeft={{ shoulder: 4, forearm: false }}
          armRight={{ shoulder: 4, forearm: false }}
          breath={breathe(frame, fps)}
        />
        <SuitFront {...figure} />
      </g>
      <LecternShadow />
      <Lectern {...LECTERN} micLength={64} />
    </SceneFrame>
  );
};

const STARS: readonly (readonly [number, number, number])[] = [
  [96, 286, 4],
  [420, 300, 3],
  [512, 452, 4],
  [878, 372, 4],
  [960, 566, 3],
  [990, 268, 4],
  [70, 560, 3],
  [392, 520, 3],
  [566, 300, 3],
];

/** «Допустим, этой ночью.» The Kremlin at 3 a.m.; the only lit window goes dark. */
export const NightScene: React.FC = () => {
  const t = useT();
  const off = ramp(t, at("ночью") - CUE, 0.16, easeInOut);
  const ground = FLOOR_Y + 4;

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Sky time="night" groundY={ground} />
      {STARS.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={palette.cream}
          opacity={0.55 + 0.3 * Math.sin(t * 1.7 + i * 1.9)}
        />
      ))}
      <Moon x={236} y={380} scale={1.15} />
      <Palace x={292} y={950} scale={1.12} light={1 - off} />
      <KremlinTower x={704} y={ground} scale={0.86} hour={3} minute={0} />
      <KremlinWall x={-20} y={ground} width={1120} height={210} />
    </SceneFrame>
  );
};

/** «Утром ты откроешь телефон.» Alarm flips to 07:00, the hero opens his eyes and lifts the phone. */
export const MorningScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sun = keys(t, [at("Утром") - 0.3, at("Утром") + 0.7], [0.5, 1], easeInOut);
  const awake = ramp(t, at("ты") - CUE, 0.14);
  const lift = ramp(t, at("откроешь") - CUE, 0.44, easeInOut);
  const on = ramp(t, at("телефон") - CUE, 0.12);
  const startled = t > at("телефон") + 0.3;

  const hero = { x: 500, y: 600, scale: 1.12 };
  const shoulder = lerp(12, 24, lift);
  const elbow = lerp(18, 128, lift);
  // forward kinematics of the rig's screen-right arm: where the hand ends up
  const rad = Math.PI / 180;
  const reach = (shoulder + elbow) * rad;
  const elbowX = 66 + 142 * Math.sin(shoulder * rad);
  const elbowY = 165 + 142 * Math.cos(shoulder * rad);
  const handX = elbowX + 165 * Math.sin(reach);
  const handY = elbowY + 165 * Math.cos(reach);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="56% 40%">
      <Stage lightX={0.62} />
      <WindowMorning x={646} y={246} width={340} height={360} sun={sun} />
      {/* morning light across the wall */}
      <polygon
        points="666,628 966,628 800,1124 330,1124"
        fill={palette.cream}
        opacity={0.1 * sun}
      />
      <StoneBox x={62} y={946} width={228} height={190} />
      <TimerDisplay
        x={176}
        y={896}
        scale={1.32}
        value={t < at("Утром") - 0.03 ? "06:59" : "07:00"}
        colon={Math.floor(t * 2) % 2 === 0}
      />
      <rect x={292} y={810} width={660} height={250} rx={24} fill={palette.frameDeep} />
      <rect x={300} y={800} width={660} height={250} rx={24} fill={palette.frame} />
      <Character
        {...hero}
        view="front"
        expression={startled ? "surprised" : "neutral"}
        blink={1 - awake}
        look={[0.8 * lift, 0.3 * lift]}
        faceTurn={0.55 * lift}
        lean={-1.5}
        breath={breathe(frame, fps)}
        armRight={{ shoulder, elbow }}
        legs={false}
      />
      <PhoneHand
        x={hero.x + hero.scale * handX}
        y={hero.y + hero.scale * handY}
        scale={1.5}
        on={on}
        rotate={180 - (shoulder + elbow)}
      />
      <Blanket y={1036} />
    </SceneFrame>
  );
};

/** «В одном канале сообщение о смерти, в другом — опровержение.» Two channels on the phone contradict each other. */
export const ChannelsScene: React.FC = () => {
  const t = useT();
  const first = ramp(t, at("В") - 0.18, 0.3);
  const message1 = ramp(t, at("сообщение") - CUE, 0.24);
  const tag1 = ramp(t, at("сообщение") + 0.12, 0.2);
  const ribbon = ramp(t, at("смерти") - CUE, 0.26, easeInOut);
  const second = ramp(t, at("в", 2) - CUE, 0.3);
  const message2 = ramp(t, at("опровержение") - CUE, 0.24);
  const crossed = ramp(t, at("опровержение") + 0.16, 0.16);
  const tag2 = ramp(t, at("опровержение") + 0.3, 0.2);
  const left = BIG_PHONE.x + 54;

  return (
    <SceneFrame from={{ scale: 1.02, y: 14 }} to={{ scale: 1.07, y: -26 }} origin="50% 40%">
      <Wall width={FRAME.width} height={FRAME.height} />
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.42} />
      <PhoneBig>
        <g {...riseIn(first, 30)}>
          <ChannelPost
            x={left}
            y={404}
            avatar={palette.mauve}
            nameWidth={262}
            message={message1}
            tag="СРОЧНО"
            tagFill={palette.accentDark}
            tagIn={tag1}
            ribbon={ribbon}
          />
        </g>
        <g {...riseIn(second, 30)}>
          <ChannelPost
            x={left}
            y={780}
            avatar={palette.stone}
            nameWidth={196}
            message={message2}
            tag="ФЕЙК"
            tagFill={palette.panel}
            tagIn={tag2}
            crossed={crossed}
          />
        </g>
      </PhoneBig>
    </SceneFrame>
  );
};

/** «Официального заявления пока нет.» The lectern stands empty; the speech bubble never fills. */
export const NoStatementScene: React.FC = () => {
  const t = useT();
  const appear = ramp(t, at("Официального") - 0.16, 0.26);
  const typing = t < at("пока");
  const gone = ramp(t, at("нет") - CUE, 0.32, easeInOut);

  return (
    <SceneFrame from={{ scale: 1.07 }} to={{ scale: 1 }} origin="50% 42%">
      <Stage lightX={0.5} />
      <FlagPole {...FLAG} />
      <LecternShadow />
      <Lectern {...LECTERN} />
      <g
        opacity={appear * (1 - gone)}
        transform={`translate(0 ${((1 - appear) * 18 + gone * 16).toFixed(2)})`}
      >
        <Bubble x={588} y={352} width={440} height={214} tail={[-48, 172]}>
          {[-100, 0, 100].map((dx, i) => {
            const phase = (t * 2.4 - i * 0.22) % 1;
            const pulse = typing ? Math.max(0, Math.sin(phase * Math.PI * 2)) : 0;
            return (
              <circle
                key={dx}
                cx={dx}
                cy={-pulse * 10}
                r={23}
                fill={palette.stone}
                opacity={0.4 + 0.6 * pulse}
              />
            );
          })}
        </Bubble>
      </g>
    </SceneFrame>
  );
};
