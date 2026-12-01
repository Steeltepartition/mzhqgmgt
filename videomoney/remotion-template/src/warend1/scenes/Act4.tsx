import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { Glyph, Plate } from "../../art/part1/primitives";
import { FlatDoor, PanelHouse } from "../../art/warend/home";
import { CarriageDoor, CarriageSide, PlatformLamp, Rail, Train } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { CastShadow, FLOOR_Y, Sky, Stage, StageFront } from "../../part1/Stage";
import { palette } from "../../theme";
import { at, CUE } from "../timing";
import { CROWD } from "./Act2";
import { CONVICT, UNIFORM } from "./Act3";

/**
 * Act 4, 25.4-34.7 s: embraces on the platform, the question nobody asks,
 * the house they are going back to, and the door that opens part 2.
 */

/** «И пока все обнимаются на перронах…» The hero holds a soldier by the train; another couple behind them. */
export const PlatformScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const hug = ramp(t, at("обнимаются") - 0.2, 0.5, easeInOut);
  const soldier = { x: 366, y: 612, scale: 0.62 };
  const hero = { x: 452 - 46 * (1 - hug), y: 664, scale: 0.62 };

  return (
    <SceneFrame from={{ scale: 1.02, x: -14 }} to={{ scale: 1.07, x: 12 }} origin="42% 46%">
      <Sky time="dawn" groundY={ground} />
      <Rail y={ground - 4} bed={0} />
      <Train x={1560} y={ground - 8} scale={2.5} cars={2} />
      <rect y={ground} width={1080} height={800} fill={palette.shadow} />
      <rect y={ground} width={1080} height={800} fill={palette.night} opacity={0.4} />
      <PlatformLamp x={90} y={ground + 6} scale={1.3} />
      {/* the couple further down the platform */}
      <Character
        x={846 - 22 * hug}
        y={724}
        scale={0.5}
        view="front"
        expression="happy"
        blink={hug}
        sweater={UNIFORM}
        lean={-4 * hug}
        headTilt={-9 * hug}
        breath={breathe(frame + 12, fps, 3)}
        armLeft={{ shoulder: 10 + 24 * hug, elbow: 16 * hug }}
        armRight={{ shoulder: 8 }}
      />
      <Character
        x={712 + 22 * hug}
        y={736}
        scale={0.48}
        view="front"
        expression="happy"
        blink={hug}
        sweater={CROWD[0]}
        lean={4 * hug}
        headTilt={9 * hug}
        breath={breathe(frame, fps, 3)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 10 + 24 * hug, elbow: 16 * hug }}
      />
      {/* the soldier faces us, the hero has his back to the camera */}
      <Character
        {...soldier}
        view="front"
        expression="happy"
        blink={0.2 + 0.8 * hug}
        sweater={UNIFORM}
        headTilt={7 * hug}
        lean={-3 * hug}
        breath={breathe(frame + 5, fps, 3.4)}
        armLeft={{ shoulder: 10 }}
        armRight={{ shoulder: 24 * hug, forearm: false }}
      />
      <Character
        {...hero}
        view="back"
        edge="right"
        lean={3 * hug}
        headTilt={-6 * hug}
        breath={breathe(frame, fps, 3.4)}
        armLeft={{ shoulder: 12 + 26 * hug, forearm: false }}
        armRight={{ shoulder: 12, forearm: false }}
      />
      {/* the soldier's hands on the hero's back */}
      <g opacity={hug} fill={palette.ink}>
        <ellipse cx={hero.x - 38} cy={hero.y + 182} rx={27} ry={19} transform={`rotate(20 ${hero.x - 38} ${hero.y + 182})`} />
        <ellipse cx={hero.x + 50} cy={hero.y + 130} rx={27} ry={19} transform={`rotate(-24 ${hero.x + 50} ${hero.y + 130})`} />
      </g>
    </SceneFrame>
  );
};

const DOORWAY = { x: 540, y: 1040, scale: 1.24 } as const;

/** «никто не задаёт главный вопрос.» A lone figure in the carriage door; the question appears on «главный вопрос». */
export const QuestionScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const arrive = ramp(t, at("никто") - 0.1, 0.5, easeInOut);
  const asked = ramp(t, at("главный") - CUE, 0.3);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.36} />
      <CarriageSide floorY={FLOOR_Y} />
      <CarriageDoor {...DOORWAY} />
      <g opacity={arrive}>
        <Character
          x={DOORWAY.x}
          y={590}
          scale={0.56}
          view="front"
          tone="shadow"
          edge="left"
          sweater={CONVICT}
          breath={breathe(frame, fps, 4)}
          armLeft={{ shoulder: 8 }}
          armRight={{ shoulder: 8 }}
        />
      </g>
      <StageFront floorY={FLOOR_Y + 40} />
      <CastShadow
        opacity={0.5 * arrive}
        points={[
          [470, FLOOR_Y + 40],
          [610, FLOOR_Y + 40],
          [760, FLOOR_Y + 330],
          [420, FLOOR_Y + 330],
        ]}
      />
      <g {...riseIn(asked, 30)}>
        <Glyph x={876} y={560} size={330} text="?" fill={palette.accent} shadow={palette.inkDeep} />
      </g>
    </SceneFrame>
  );
};

const VISITORS = [
  { x: 248, y: 742, scale: 0.6, sweater: CONVICT, word: "когда" },
  { x: 846, y: 760, scale: 0.58, sweater: UNIFORM, word: "эти" },
  { x: 610, y: 842, scale: 0.4, sweater: CONVICT, word: "люди" },
] as const;

/** «Что будет, когда эти люди окажутся дома?» Three figures walk up to a panel house; the hero watches from a window, the entrance opens on «дома». */
export const HomeScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const door = ramp(t, at("дома") - CUE, 0.5, easeInOut);
  const lit = keys(t, [at("Что", 2), at("дома") + 0.6], [0.12, 0.3]);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 50%">
      <Sky time="night" groundY={ground} />
      <PanelHouse x={540} y={ground} lit={lit} door={door} watcher={[4, 2]} />
      {VISITORS.map((visitor, i) => {
        const shown = ramp(t, at(visitor.word) - CUE, 0.4, easeInOut);
        return (
          <g key={visitor.word} {...riseIn(shown, 36)}>
            <Character
              x={visitor.x}
              y={visitor.y}
              scale={visitor.scale}
              view="back"
              edge={i === 0 ? "right" : "left"}
              sweater={visitor.sweater}
              breath={breathe(frame + i * 19, fps, 4)}
              armLeft={{ shoulder: 9 }}
              armRight={{ shoulder: 9 }}
            />
          </g>
        );
      })}
    </SceneFrame>
  );
};

/** «Продолжение — во второй части.» The door of a flat, someone behind the peephole; the plate of part 2. */
export const OutroScene: React.FC = () => {
  const t = useT();
  const peep = keys(t, [at("Продолжение") - 0.1, at("Продолжение") + 0.5], [0, 1], easeInOut);
  const part = ramp(t, at("во") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 38%">
      <Stage lightX={0.5} dim={0.34} />
      <CastShadow
        points={[
          [330, FLOOR_Y + 4],
          [750, FLOOR_Y + 4],
          [960, FLOOR_Y + 300],
          [560, FLOOR_Y + 320],
        ]}
      />
      <FlatDoor x={540} y={FLOOR_Y + 6} scale={1} peep={peep} />
      <g {...riseIn(part, 24)}>
        <Plate x={540} y={880} text="ЧАСТЬ 2" size={72} />
      </g>
    </SceneFrame>
  );
};
