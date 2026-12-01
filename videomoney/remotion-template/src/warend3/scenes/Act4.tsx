import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { MirrorRoom } from "../../art/MirrorRoom";
import { CalendarLeaf, Sheet } from "../../art/part1/power";
import { Glyph } from "../../art/part1/primitives";
import { PictureCard } from "../../art/warend/aftermath";
import { Helmet, SealMark, Tank } from "../../art/warend/front";
import { PanelHouse } from "../../art/warend/home";
import { blinkAt, breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, Sky, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CrossBadge } from "../../warend1/scenes/Act1";
import { CONVICT } from "../../warend1/scenes/Act3";
import { at, CUE } from "../timing";

/**
 * Act 4, 31.1-42.9 s: one day against years, the question that replaces the
 * one the film began with, and the hero at the mirror of the style's
 * reference frame.
 */

const DECREE = { x: 320, y: 630, scale: 1.7 } as const;

/** «Война закончилась за один день.» The stamped decree of part 1 and a single leaf of the calendar. */
export const OneDayScene: React.FC = () => {
  const t = useT();
  const day = ramp(t, at("за") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} />
      <g transform={`rotate(-4 ${DECREE.x} ${DECREE.y})`}>
        <Sheet {...DECREE} title="УКАЗ" seal={false} />
        <SealMark x={DECREE.x - 90} y={DECREE.y + 168} scale={0.9} />
      </g>
      <g {...riseIn(day, 24)}>
        <CalendarLeaf
          x={790}
          y={610}
          scale={1.7}
          rotate={4}
          numeral="1"
          label="ДЕНЬ"
          band={palette.accentDark}
        />
      </g>
    </SceneFrame>
  );
};

const COMERS = [
  { x: 236, y: 742, scale: 0.6, word: "то", nth: 1, edge: "right" },
  { x: 852, y: 758, scale: 0.58, word: "что", nth: 3, edge: "left" },
  { x: 566, y: 850, scale: 0.38, word: "начнётся", nth: 1, edge: "left" },
] as const;

/** «А то, что начнётся после неё…» The house of part 1 again: the men now stand in its yard, facing us, and its windows go dark. */
export const AfterScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const lit = keys(t, [at("А", 3), at("неё") + 0.5], [0.6, 0.04], easeInOut);

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="50% 50%">
      <Sky time="night" groundY={ground} />
      <PanelHouse x={540} y={ground} lit={lit} watcher={[4, 2]} />
      {COMERS.map((man, i) => (
        <g key={man.word} {...riseIn(ramp(t, at(man.word, man.nth) - CUE, 0.36, easeInOut), 30)}>
          <Character
            x={man.x}
            y={man.y}
            scale={man.scale}
            view="front"
            tone="shadow"
            edge={man.edge}
            sweater={CONVICT}
            breath={breathe(frame + i * 19, fps, 4)}
            armLeft={{ shoulder: 9 }}
            armRight={{ shoulder: 9 }}
          />
        </g>
      ))}
    </SceneFrame>
  );
};

const YEARS = [
  { x: 226, y: 640, scale: 1.5, opacity: 1 },
  { x: 500, y: 576, scale: 1.14, opacity: 0.92 },
  { x: 704, y: 530, scale: 0.88, opacity: 0.8 },
  { x: 858, y: 496, scale: 0.68, opacity: 0.66 },
  { x: 974, y: 470, scale: 0.52, opacity: 0.5 },
] as const;

/** «будет длиться годами.» Calendar leaves «ГОД» 1, 2, 3… going off into the distance. */
export const YearsScene: React.FC = () => {
  const t = useT();
  const shown = [
    ramp(t, at("будет") - 0.14, 0.22),
    ramp(t, at("длиться") - CUE, 0.22),
    ramp(t, at("годами") - CUE, 0.22),
    ramp(t, at("годами") + 0.1, 0.22),
    ramp(t, at("годами") + 0.26, 0.22),
  ];

  return (
    <SceneFrame from={{ scale: 1, x: 14 }} to={{ scale: 1.06, x: -24 }} origin="60% 40%">
      <Stage lightX={0.4} dim={0.24} />
      {/* far leaves first, so the near ones overlap them */}
      {YEARS.map((_, k) => {
        const i = YEARS.length - 1 - k;
        const year = YEARS[i];
        return (
          <g key={i} {...riseIn(shown[i], 22)}>
            <g opacity={year.opacity}>
              <CalendarLeaf
                x={year.x}
                y={year.y}
                scale={year.scale}
                rotate={i % 2 === 0 ? -3 : 3}
                numeral={String(i + 1)}
                label="ГОД"
                band={i === 0 ? palette.accentDark : palette.glassDeep}
              />
            </g>
          </g>
        );
      })}
    </SceneFrame>
  );
};

const CARD = { x: 690, y: 640, width: 520, height: 600 } as const;
const MINI = 0.54;

/** «И главный вопрос теперь не «когда закончится война».» The question mark; the first frame of part 1 comes back as a picture and is crossed out. */
export const QuestionScene: React.FC = () => {
  const t = useT();
  const asked = ramp(t, at("главный", 2) - CUE, 0.3);
  const old = ramp(t, at("теперь") - CUE, 0.3);
  const no = ramp(t, at("война", 3) - CUE, 0.22);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.4} />
      <g {...riseIn(asked, 30)}>
        <Glyph x={214} y={600} size={340} text="?" fill={palette.accent} shadow={palette.inkDeep} />
      </g>
      <g {...riseIn(old, 24)}>
        <PictureCard {...CARD}>
          <g
            opacity={1 - 0.4 * no}
            transform={`translate(${CARD.x - 540 * MINI} ${CARD.y - 640 * MINI}) scale(${MINI})`}
          >
            <Sky time="night" groundY={FLOOR_Y + 4} />
            <Tank x={410} y={FLOOR_Y + 12} scale={1.08} barrel={-15} />
            <Helmet x={846} y={FLOOR_Y + 18} scale={0.95} rotate={-9} />
            <CalendarLeaf
              x={770}
              y={520}
              scale={1.5}
              rotate={5}
              numeral="?"
              label="ЗАВТРА"
              band={palette.accentDark}
            />
          </g>
        </PictureCard>
        <CrossBadge x={CARD.x - 30} y={CARD.y + 30} r={104} p={no} />
      </g>
    </SceneFrame>
  );
};

/** The kit's reference frame is 720 x 1280; this fits it over the 1080 x 1920 canvas, a little high. */
const ROOM = "translate(-22 -70) scale(1.56)";

/** «А «сможем ли мы пережить то, что придёт вместо неё».» The hero at the mirror; the counter still stands at zero, and on «придёт» they are in the glass behind him. */
export const MirrorFinalScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const come = ramp(t, at("придёт") - CUE, 0.6, easeInOut);
  const seen = ramp(t, at("придёт") + 0.3, 0.3, easeInOut);
  const drift = keys(t, [at("А", 4), at("неё", 2) + 0.5], [-10, 10]);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="44% 38%">
      <g transform={ROOM}>
        <MirrorRoom
          timer="00:00:00"
          colon={Math.floor(t * 2) % 2 === 0}
          look={[lerp(0.25, -0.9, seen), 0]}
          blink={blinkAt(frame, fps, [1.0])}
          breath={breathe(frame, fps)}
          beamShift={drift}
          reflections={
            <g opacity={come}>
              <Character
                x={206}
                y={612 + 14 * (1 - come)}
                scale={0.6}
                view="front"
                tone="shadow"
                edge="right"
                sweater={CONVICT}
                legs={false}
              />
              <Character
                x={446}
                y={604 + 14 * (1 - come)}
                scale={0.62}
                view="front"
                tone="shadow"
                edge="left"
                sweater={CONVICT}
                legs={false}
              />
            </g>
          }
        />
      </g>
    </SceneFrame>
  );
};
