import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { CalendarLeaf } from "../../art/part1/power";
import { Bubble, Check, Glyph, Plate, TextBars } from "../../art/part1/primitives";
import { Lectern } from "../../art/part1/state";
import { Arm, Impact, Knife, Pistol, PoliceCap, TvSet } from "../../art/warend/after";
import { LitBlocks } from "../../art/warend/home";
import { PlatformLamp } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { clamp, easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { CastShadow, FLOOR_Y, FRAME, Sky, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CROWD } from "../../warend1/scenes/Act2";
import { CONVICT } from "../../warend1/scenes/Act3";
import { at, CUE } from "../timing";
import { POLICE } from "./Act1";

/**
 * Act 3, 20-31.9 s: fights within a week, then knives, then shots in the
 * yards; the police statement and the evening news that gets harder.
 */

/** «Первые драки появляются уже через неделю.» A shove under a yard lamp on «драки»; the leaf «НЕДЕЛЯ 1» on «через неделю». */
export const FightScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const shove = ramp(t, at("драки") - CUE, 0.2, easeInOut);
  const hit = ramp(t, at("драки") + 0.1, 0.16);
  const week = ramp(t, at("через") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 46%">
      <Sky time="night" groundY={ground} />
      <LitBlocks baseY={ground} lit={0.62} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.5} />
      <PlatformLamp x={96} y={ground} scale={1.22} />
      <Character
        x={724 + 26 * shove}
        y={640}
        scale={0.62}
        view="front"
        expression={shove > 0.5 ? "scared" : "neutral"}
        sweater={CROWD[1]}
        look={[-1, 0]}
        faceTurn={-0.7}
        lean={-7 * shove}
        breath={breathe(frame + 13, fps, 2.4)}
        armLeft={{ shoulder: 14 + 44 * shove, elbow: 50 * shove }}
        armRight={{ shoulder: 10 + 30 * shove }}
      />
      <Character
        x={388 + 16 * shove}
        y={640}
        scale={0.62}
        view="front"
        expression="angry"
        sweater={CONVICT}
        look={[1, 0]}
        faceTurn={0.8}
        lean={-5 * shove}
        breath={breathe(frame, fps, 2.2)}
        armLeft={{ shoulder: 12 }}
        armRight={{ shoulder: 14 + 62 * shove, elbow: 10 }}
      />
      <g {...riseIn(hit, 0)}>
        <Impact x={610} y={776} r={64} rotate={8} />
      </g>
      <g {...riseIn(week, 24)}>
        <CalendarLeaf
          x={850}
          y={430}
          scale={1.3}
          rotate={4}
          numeral="1"
          label="НЕДЕЛЯ"
          band={palette.accentDark}
        />
      </g>
    </SceneFrame>
  );
};

const GRIP = { x: 350, y: 700, scale: 1.6 } as const;
/** Centre of the closed fist of <Arm>, in its own units. */
const FIST_X = 44;

/** «Потом — поножовщина.» A fist with a knife comes in from the side; the light runs along the blade. */
export const KnifeScene: React.FC = () => {
  const t = useT();
  const slide = ramp(t, at("Потом") - 0.1, 0.45, easeInOut);
  const glint = ramp(t, at("поножовщина") + 0.06, 0.7, easeInOut);
  const knife = { x: GRIP.x + FIST_X * GRIP.scale + 14, y: GRIP.y, scale: 1.25 };

  return (
    <SceneFrame from={{ scale: 1 }} to={{ scale: 1.07 }} origin="60% 38%">
      <Stage lightX={0.62} dim={0.5} />
      <g transform={`translate(${((1 - slide) * -260).toFixed(2)} 0) rotate(-8 ${GRIP.x} ${GRIP.y})`}>
        {/* the blade's hard shadow on the wall */}
        <CastShadow
          opacity={0.45}
          points={[
            [knife.x + 60, knife.y + 30],
            [knife.x + 330, knife.y + 34],
            [knife.x + 450, knife.y + 72],
            [knife.x + 60, knife.y + 84],
          ]}
        />
        <Knife {...knife} glint={glint} />
        <Arm {...GRIP} sleeve={CONVICT.base} fist />
      </g>
    </SceneFrame>
  );
};

const SHOTS_FIRED = [
  { x: 430, y: 1010, r: 46, delay: 0 },
  { x: 676, y: 1046, r: 38, delay: 0.17 },
  { x: 296, y: 1062, r: 32, delay: 0.33 },
] as const;

/** «Потом — выстрелы во дворах.» Three flashes between the houses on «выстрелы»; the windows go dark one after another. */
export const ShotsScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const lit = keys(t, [at("выстрелы") + 0.2, at("дворах") + 0.7], [0.95, 0.1], easeInOut);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.06 }} origin="46% 50%">
      <Sky time="night" groundY={ground} />
      <LitBlocks baseY={ground} lit={lit} />
      <rect width={FRAME.width} height={ground} fill={palette.night} opacity={0.3} />
      <PlatformLamp x={812} y={ground} scale={1.1} glow={0.7} />
      {SHOTS_FIRED.map((shot) => {
        const since = t - (at("выстрелы") - CUE + shot.delay);
        const opacity = interpolate(since, [0, 0.05, 0.16, 0.36], [0, 1, 1, 0], clamp);
        return (
          <g key={shot.x} opacity={opacity}>
            <circle cx={shot.x} cy={shot.y} r={shot.r * 2.6} fill={palette.creamWarm} opacity={0.14} />
            <Impact x={shot.x} y={shot.y} r={shot.r} fill={palette.creamWarm} />
          </g>
        );
      })}
    </SceneFrame>
  );
};

const OFFICER = { x: 470, y: 458, scale: 1.42 } as const;

/** «Полиция говорит, что «ситуация под контролем».» An officer at the lectern, a tick in his speech bubble, the plate on the quote. */
export const PoliceScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const says = ramp(t, at("говорит") - CUE, 0.24);
  const quote = ramp(t, at("ситуация") - CUE, 0.26);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 34%">
      <Stage lightX={0.5} />
      <Character
        {...OFFICER}
        view="front"
        expression="neutral"
        sweater={POLICE}
        legs={false}
        armLeft={{ shoulder: 4, forearm: false }}
        armRight={{ shoulder: 4, forearm: false }}
        breath={breathe(frame, fps)}
      />
      <PoliceCap {...OFFICER} />
      <CastShadow
        points={[
          [340, FLOOR_Y],
          [650, FLOOR_Y - 6],
          [890, FLOOR_Y + 250],
          [490, FLOOR_Y + 270],
        ]}
      />
      <Lectern x={OFFICER.x} y={FLOOR_Y + 2} scale={1.24} micLength={64} />
      <g {...riseIn(says, 20)}>
        <Bubble x={850} y={356} width={290} height={180} tail={[-100, 142]}>
          <circle cx={-76} cy={8} r={46} fill={palette.inkDeep} />
          <circle cx={-72} cy={2} r={46} fill={palette.glassDeep} />
          <Check x={-72} y={4} size={60} />
          <TextBars x={-4} y={-34} widths={[112, 92, 64]} height={14} gap={14} />
        </Bubble>
      </g>
      <g {...riseIn(quote, 20)}>
        <Plate x={OFFICER.x} y={1036} text="ПОД КОНТРОЛЕМ" size={40} />
      </g>
    </SceneFrame>
  );
};

const TV = { x: 540, y: 560, width: 800, height: 480 } as const;
const BARS = [
  [300, 260, 200],
  [330, 300, 280, 220],
  [340, 330, 320, 300, 250],
] as const;

/** «Но каждый вечер новости становятся жёстче.» The hero in front of the television: three evenings, each bulletin longer and darker. */
export const NewsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const second = at("новости") - 0.03;
  const third = at("жёстче") - 0.03;
  const evening = t < second ? 0 : t < third ? 1 : 2;
  const since = t - (evening === 0 ? at("Но") - 0.2 : evening === 1 ? second : third);
  const fresh = interpolate(since, [0, 0.14], [0.25, 1], clamp);
  const hard = evening === 2;

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 36%">
      <Stage lightX={0.5} dim={0.56} />
      <TvSet {...TV} glow={0.7 + 0.3 * fresh}>
        <rect x={-400} y={-240} width={800} height={480} fill={hard ? palette.accentNight : palette.glassDeep} />
        <rect x={-400} y={-240} width={800} height={96} fill={hard ? palette.accentDeep : palette.night} />
        <Glyph x={-350} y={-180} size={42} text="НОВОСТИ" anchor="start" weight={800} shadow="none" />
        {[0, 1, 2].map((day) => (
          <rect
            key={day}
            x={196 + day * 56}
            y={-194}
            width={44}
            height={28}
            rx={8}
            fill={day === evening ? palette.cream : day < evening ? palette.glass : palette.mauveDeep}
          />
        ))}
        <g opacity={fresh}>
          <rect x={-350} y={-124} width={290} height={236} rx={12} fill={palette.night} />
          {evening === 0 ? <Impact x={-205} y={-6} r={70} /> : null}
          {evening === 1 ? <Knife x={-282} y={36} scale={0.52} rotate={-28} /> : null}
          {evening === 2 ? <Pistol x={-200} y={-12} scale={1.15} fill={palette.cream} /> : null}
          <TextBars
            x={-26}
            y={-118}
            widths={BARS[evening]}
            height={18}
            gap={20}
            fill={hard ? palette.creamWarm : palette.glassGlow}
          />
          {evening > 0 ? (
            <Plate
              x={250}
              y={76}
              text="СРОЧНО"
              size={30}
              fill={hard ? palette.accentDark : palette.panel}
            />
          ) : null}
        </g>
        <rect x={-400} y={150} width={800} height={90} fill={hard ? palette.accentDark : palette.glass} />
        <TextBars x={-350} y={176} widths={[620]} height={16} fill={palette.cream} opacity={0.8} />
      </TvSet>
      {/* the hero on the sofa, his back to us */}
      <Character
        x={540}
        y={1010}
        scale={0.9}
        view="back"
        edge="right"
        legs={false}
        breath={breathe(frame, fps, 3.6)}
        armLeft={{ shoulder: 8, forearm: false }}
        armRight={{ shoulder: 8, forearm: false }}
      />
      <rect x={96} y={1168} width={888} height={760} rx={44} fill={palette.inkDeep} />
      <rect x={110} y={1156} width={860} height={760} rx={44} fill={palette.frameDeep} />
      <rect x={110} y={1156} width={860} height={30} rx={15} fill={palette.frame} />
    </SceneFrame>
  );
};
