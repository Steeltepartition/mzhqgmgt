import { Character } from "../art/Character";
import { CalendarLeaf } from "../art/part1/power";
import {
  Arm,
  Bulb,
  CashStack,
  Doorway,
  DuffelBag,
  Entrance,
  GiftTag,
  Grenade,
  Impact,
  Knife,
  Magazine,
  Pistol,
  PoliceCap,
  Shelf,
  TvSet,
} from "../art/warend/after";
import type { Sprite } from "../sprites";
import { palette } from "../theme";

/**
 * Drawings added for «Что будет, если война закончится завтра?», part 2, as
 * stand-alone sprites on a transparent canvas. Merged into SPRITES, so
 * `npm run export:svg` and `export:pngs we2-` write them next to the kit's
 * own. No Remotion imports here.
 */

const UNIFORM = { base: palette.stone, shade: palette.metalLight } as const;
const POLICE = { base: palette.inkShade, shade: palette.inkDeep } as const;
const WIFE = { base: palette.mauve, shade: palette.mauveDeep } as const;
const CHILD = { base: palette.glass, shade: palette.glassDeep } as const;
const seen = palette.glassGlow;

export const WAREND2_SPRITES: Record<string, Sprite> = {
  // the way home
  "we2-duffel-bag": { width: 260, height: 184, node: <DuffelBag x={134} y={174} /> },
  "we2-duffel-bag-xray": {
    width: 260,
    height: 184,
    node: (
      <DuffelBag x={134} y={174} xray={1}>
        <Pistol x={-46} y={-60} scale={0.44} rotate={-8} fill={seen} />
        <Grenade x={40} y={-56} scale={0.42} fill={seen} />
        <Magazine x={88} y={-60} scale={0.44} rotate={14} fill={seen} />
      </DuffelBag>
    ),
  },
  "we2-soldier-back": {
    width: 440,
    height: 920,
    node: <Character x={220} y={118} view="back" edge="right" sweater={UNIFORM} />,
  },
  "we2-doorway-open": { width: 600, height: 1050, node: <Doorway x={260} y={886} open={1} /> },
  "we2-doorway-family": {
    width: 600,
    height: 1050,
    node: (
      <Doorway x={260} y={886} open={1}>
        <Character x={-72} y={-496} scale={0.62} view="front" expression="happy" sweater={WIFE} />
        <Character
          x={72}
          y={-296}
          scale={0.37}
          view="front"
          expression="happy"
          sweater={CHILD}
          armLeft={{ shoulder: 150, elbow: 12 }}
          armRight={{ shoulder: 146, elbow: 12 }}
        />
      </Doorway>
    ),
  },
  "we2-bulb": { width: 400, height: 660, node: <Bulb x={200} y={0} reach={340} spread={180} /> },
  "we2-entrance": { width: 640, height: 740, node: <Entrance x={320} y={716} /> },
  "we2-police-cap": { width: 290, height: 160, node: <PoliceCap x={145} y={172} /> },
  "we2-policeman": {
    width: 440,
    height: 940,
    node: (
      <>
        <Character x={220} y={170} view="front" expression="neutral" sweater={POLICE} />
        <PoliceCap x={220} y={170} />
      </>
    ),
  },

  // money and work
  "we2-cash-home": { width: 210, height: 100, node: <CashStack x={108} y={88} bundles={2} /> },
  "we2-cash-front": { width: 210, height: 340, node: <CashStack x={108} y={328} bundles={8} /> },
  "we2-arm-open": { width: 700, height: 140, node: <Arm x={548} y={66} sleeve={UNIFORM.base} /> },
  "we2-arm-fist": { width: 700, height: 140, node: <Arm x={548} y={66} sleeve={UNIFORM.base} fist /> },

  // the yards
  "we2-impact": { width: 200, height: 200, node: <Impact x={104} y={98} r={88} /> },
  "we2-knife": { width: 480, height: 80, node: <Knife x={82} y={40} /> },
  "we2-calendar-week": {
    width: 230,
    height: 270,
    node: <CalendarLeaf x={118} y={142} numeral="1" label="НЕДЕЛЯ" band={palette.accentDark} />,
  },
  "we2-tv": { width: 860, height: 560, node: <TvSet x={430} y={250} glow={0} /> },

  // what came with them
  "we2-pistol": { width: 200, height: 140, node: <Pistol x={100} y={62} /> },
  "we2-grenade": { width: 120, height: 160, node: <Grenade x={64} y={88} /> },
  "we2-magazine": { width: 76, height: 140, node: <Magazine x={36} y={70} /> },
  "we2-shelf": { width: 900, height: 136, node: <Shelf x={404} y={4} width={800} /> },
  "we2-tag-souvenir": { width: 340, height: 170, node: <GiftTag x={176} y={8} text="НА ПАМЯТЬ" /> },
};
