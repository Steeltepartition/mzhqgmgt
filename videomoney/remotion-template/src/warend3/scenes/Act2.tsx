import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Wall } from "../../art/Backdrop";
import { Character } from "../../art/Character";
import { TimerDisplay } from "../../art/TimerDisplay";
import { NotEqual } from "../../art/part1/power";
import { Bubble } from "../../art/part1/primitives";
import { Doorway, Impact } from "../../art/warend/after";
import { BedCover, BedTop, PhotoFrame } from "../../art/warend/aftermath";
import { breathe } from "../../motion";
import { clamp, easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CROWD } from "../../warend1/scenes/Act2";
import { UNIFORM } from "../../warend1/scenes/Act3";
import { at, CUE } from "../timing";

/**
 * Act 2, 13.2-22.3 s: the man the family waits for and the man who comes
 * back, who cannot sleep in the quiet and snaps at any bang.
 */

/** The photo on the wall: the man as the family remembers him. */
export const SMILING = (
  <Character
    x={0}
    y={-30}
    scale={0.6}
    view="front"
    expression="happy"
    sweater={UNIFORM}
    legs={false}
  />
);

/** «Семьи ждут одного человека.» The wife and the child look at his photo on the wall. */
export const WaitingScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const one = ramp(t, at("одного") - CUE, 0.4, easeInOut);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="40% 40%">
      <Stage lightX={0.34} />
      <circle cx={300} cy={540} r={330} fill={palette.creamWarm} opacity={0.1 * one} />
      <PhotoFrame x={300} y={540} scale={1.25 + 0.06 * one}>
        {SMILING}
      </PhotoFrame>
      <Character
        x={716}
        y={640}
        scale={0.64}
        view="front"
        expression="happy"
        sweater={CROWD[0]}
        look={[-0.9, -0.2]}
        faceTurn={-0.5}
        breath={breathe(frame, fps, 3)}
        armLeft={{ shoulder: 10 }}
        armRight={{ shoulder: 10 }}
      />
      <Character
        x={900}
        y={806}
        scale={0.4}
        view="front"
        expression="happy"
        sweater={CROWD[1]}
        look={[-0.9, -0.5]}
        faceTurn={-0.5}
        breath={breathe(frame + 11, fps, 2.4)}
        armLeft={{ shoulder: 12 }}
        armRight={{ shoulder: 12 }}
      />
    </SceneFrame>
  );
};

/** «А возвращается совсем другой.» The door opens: a dark figure against the light, next to the smiling photo. */
export const AnotherScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = ramp(t, at("возвращается") - 0.1, 0.5, easeInOut);
  const differs = ramp(t, at("другой") - CUE, 0.24);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="58% 42%">
      <Stage lightX={0.62} dim={0.34 - 0.1 * open} />
      <PhotoFrame x={212} y={560}>
        {SMILING}
      </PhotoFrame>
      <Doorway x={716} y={FLOOR_Y + 6} open={open}>
        <Character
          x={0}
          y={-566}
          scale={0.68}
          view="front"
          tone="shadow"
          edge="left"
          sweater={UNIFORM}
          breath={breathe(frame, fps, 4)}
          armLeft={{ shoulder: 8 }}
          armRight={{ shoulder: 8 }}
        />
      </Doorway>
      <g {...riseIn(differs, 0)}>
        <NotEqual x={420} y={560} scale={0.6} />
      </g>
    </SceneFrame>
  );
};

const BANGS = [
  { x: -68, y: -8, r: 46, delay: 0 },
  { x: 44, y: 20, r: 36, delay: 0.16 },
  { x: 88, y: -42, r: 25, delay: 0.3 },
] as const;

/** «Тот, кто не может спать без звука выстрелов.» Three in the morning, eyes wide open; the sound he is missing shows in a thought. */
export const SleeplessScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eyes = keys(
    t,
    [at("Тот"), at("не", 2), at("спать"), at("без"), at("выстрелов") + 0.5],
    [-0.6, 0.7, -0.5, 0.7, 0.9],
    easeInOut,
  );
  const thought = ramp(t, at("без") - CUE, 0.24);
  const clock = {
    x: 548,
    y: 304,
    scale: 1.14,
    value: t < at("спать") ? "03:17" : "03:18",
    colon: Math.floor(t * 2) % 2 === 0,
  };

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 32%">
      <Wall width={FRAME.width} height={FRAME.height} />
      <BedTop />
      <Character
        x={548}
        y={560}
        scale={1.12}
        view="front"
        expression="surprised"
        sweater={UNIFORM}
        look={[eyes, -0.2]}
        breath={breathe(frame, fps, 2.2)}
        legs={false}
      />
      <BedCover />
      {/* night over the room; the clock and the thought stay bright */}
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.46} />
      <polygon points="0,250 400,250 760,1300 160,1300" fill={palette.glassGlow} opacity={0.07} />
      <TimerDisplay {...clock} />
      <g {...riseIn(thought, 16)}>
        <Bubble x={864} y={520} width={290} height={190} tail={[-112, 150]}>
          {BANGS.map((bang) => (
            <g
              key={bang.x}
              opacity={interpolate(
                t - (at("выстрелов") - CUE + bang.delay),
                [0, 0.06, 0.32, 0.6],
                [0, 1, 1, 0.4],
                clamp,
              )}
            >
              <Impact x={bang.x} y={bang.y} r={bang.r} fill={palette.accentDark} />
            </g>
          ))}
        </Bubble>
      </g>
    </SceneFrame>
  );
};

/** «Тот, кто срывается от любого громкого хлопка.» A door slams in the draught on «громкого»; he flinches, then turns on it with a raised fist. */
export const SnapScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = at("громкого") - CUE;
  const draught = keys(t, [at("Тот", 2), slam - 0.05], [0.4, 0.62]);
  const open = draught * (1 - ramp(t, slam, 0.07));
  const flinch = keys(
    t,
    [slam + 0.03, slam + 0.15, at("хлопка") + 0.2, at("хлопка") + 0.45],
    [0, 1, 1, 0],
    easeInOut,
  );
  const rage = ramp(t, at("хлопка") + 0.22, 0.25, easeInOut);
  const bang = interpolate(t - slam, [0.04, 0.1, 0.45, 0.8], [0, 1, 1, 0], clamp);
  const expression = t < slam + 0.05 ? "neutral" : rage > 0.5 ? "angry" : "scared";

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="44% 42%">
      <Stage lightX={0.4} dim={0.14 + 0.2 * rage} />
      <Doorway x={800} y={FLOOR_Y + 6} scale={0.94} open={open} />
      <g opacity={bang}>
        <Impact x={616} y={540} r={92} rotate={-6} />
        <Impact x={640} y={356} r={40} rotate={12} />
        <Impact x={648} y={770} r={48} rotate={20} />
      </g>
      <Character
        x={290}
        y={640}
        scale={0.66}
        view="front"
        expression={expression}
        sweater={UNIFORM}
        look={[0.9 * Math.max(flinch, rage), 0]}
        faceTurn={0.75 * rage}
        lean={-6 * flinch + 4 * rage}
        head={[0, -8 * flinch]}
        breath={breathe(frame, fps, 2.4)}
        armLeft={{ shoulder: 10 + 50 * flinch, elbow: 80 * flinch }}
        armRight={{
          shoulder: 10 + 50 * flinch + 64 * rage,
          elbow: 80 * flinch + 36 * rage,
        }}
      />
    </SceneFrame>
  );
};
