import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { Glyph, Plate } from "../../art/part1/primitives";
import {
  DuffelBag,
  Entrance,
  GiftTag,
  Grenade,
  HouseWall,
  Magazine,
  Pistol,
  Shelf,
} from "../../art/warend/after";
import { Helmet } from "../../art/warend/front";
import { PlatformLamp, Rail, Train } from "../../art/warend/rail";
import { breathe } from "../../motion";
import { easeInOut, keys, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { FLOOR_Y, FRAME, Sky, Stage } from "../../part1/Stage";
import { palette } from "../../theme";
import { CONVICT } from "../../warend1/scenes/Act3";
import { at, CUE } from "../timing";

/**
 * Act 4, 31.9-39.6 s: the kit bags nobody looked into, the keepsake on the
 * shelf, and the entrance that opens part 3.
 */

const BAGS = [
  { x: 250, word: "И", nth: 2 },
  { x: 540, word: "самое", nth: 1 },
  { x: 830, word: "страшное", nth: 1 },
] as const;

/** «И самое страшное — никто не знает,» Three kit bags left on the platform by the train; the question on «никто». */
export const BagsScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const asked = ramp(t, at("никто") - CUE, 0.3);

  return (
    <SceneFrame from={{ scale: 1.01, x: 10 }} to={{ scale: 1.06, x: -10 }} origin="50% 46%">
      <Sky time="night" groundY={ground} />
      <Rail y={ground - 4} bed={0} />
      <Train x={1560} y={ground - 8} scale={2.5} cars={2} />
      <rect y={ground} width={FRAME.width} height={800} fill={palette.shadow} />
      <rect y={ground} width={FRAME.width} height={800} fill={palette.night} opacity={0.4} />
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.2 + 0.2 * asked} />
      <PlatformLamp x={90} y={ground + 6} scale={1.3} />
      {BAGS.map((bag, i) => {
        const shown = ramp(t, at(bag.word, bag.nth) - CUE - (i === 0 ? 0.1 : 0), 0.26);
        return (
          <g key={bag.x} {...riseIn(shown, 22)}>
            <DuffelBag x={bag.x} y={ground + 36} scale={1.15} rotate={i === 1 ? 0 : i === 0 ? -2 : 2} />
          </g>
        );
      })}
      <g {...riseIn(asked, 30)}>
        <Glyph x={540} y={600} size={340} text="?" fill={palette.accent} shadow={palette.inkDeep} />
      </g>
    </SceneFrame>
  );
};

const CONTENTS = {
  pistol: { x: -46, y: -60, scale: 0.44, rotate: -8 },
  grenade: { x: 40, y: -56, scale: 0.42 },
  magazine: { x: 88, y: -60, scale: 0.44, rotate: 14 },
} as const;

/** «сколько оружия приехало вместе с ними.» One bag up close: on «оружия» it shows what is inside; on «вместе с ними» so do the bags next to it. */
export const WeaponsScene: React.FC = () => {
  const t = useT();
  const inside = ramp(t, at("оружия") - CUE, 0.5, easeInOut);
  const others = ramp(t, at("вместе") - CUE, 0.5, easeInOut);
  const seen = palette.glassGlow;

  return (
    <SceneFrame from={{ scale: 1 }} to={{ scale: 1.06 }} origin="50% 42%">
      <Stage lightX={0.5} dim={0.46 + 0.14 * inside} />
      <DuffelBag x={-10} y={1060} scale={2.1} rotate={-3} xray={others}>
        <Grenade {...CONTENTS.grenade} x={56} fill={seen} />
        <Grenade {...CONTENTS.grenade} x={-6} fill={seen} />
      </DuffelBag>
      <DuffelBag x={1094} y={1060} scale={2.1} rotate={3} xray={others}>
        <Pistol {...CONTENTS.pistol} x={-40} fill={seen} />
      </DuffelBag>
      <DuffelBag x={540} y={1040} scale={3} xray={inside}>
        <Pistol {...CONTENTS.pistol} fill={seen} />
        <Grenade {...CONTENTS.grenade} fill={seen} />
        <Magazine {...CONTENTS.magazine} fill={seen} />
      </DuffelBag>
    </SceneFrame>
  );
};

/** ««На память».» A shelf at home: the helmet, a pistol, and the tag on it. */
export const SouvenirScene: React.FC = () => {
  const t = useT();
  const tag = ramp(t, at("На", 2) - 0.02, 0.2);
  const shelf = { x: 540, y: 836 };

  return (
    <SceneFrame from={{ scale: 1.02 }} to={{ scale: 1.06 }} origin="56% 42%">
      <Stage lightX={0.55} />
      <Shelf {...shelf} width={840} />
      <Helmet x={300} y={shelf.y} scale={1.2} />
      <Pistol x={660} y={shelf.y - 98} scale={1.5} />
      <g {...riseIn(tag, 16)}>
        <GiftTag x={690} y={shelf.y - 96} text="НА ПАМЯТЬ" />
      </g>
    </SceneFrame>
  );
};

/** «Продолжение — в третьей части.» The entrance at night, the lamp comes on over somebody waiting by the door; the plate of part 3. */
export const OutroScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const lamp = keys(t, [at("Продолжение") - 0.1, at("Продолжение") + 0.5], [0.15, 1], easeInOut);
  const part = ramp(t, at("в", 4) - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 42%">
      <HouseWall floorY={ground} lit={0.2} />
      <rect width={FRAME.width} height={FRAME.height} fill={palette.night} opacity={0.3 * (1 - lamp)} />
      <Entrance x={590} y={ground} scale={1.12} lamp={lamp} />
      <g opacity={0.35 + 0.65 * lamp}>
        <Character
          x={214}
          y={690}
          scale={0.62}
          view="front"
          tone="shadow"
          edge="right"
          sweater={CONVICT}
          breath={breathe(frame, fps, 4)}
          armLeft={{ shoulder: 8 }}
          armRight={{ shoulder: 8 }}
        />
      </g>
      <g {...riseIn(part, 24)}>
        <Plate x={590} y={880} text="ЧАСТЬ 3" size={72} />
      </g>
    </SceneFrame>
  );
};
