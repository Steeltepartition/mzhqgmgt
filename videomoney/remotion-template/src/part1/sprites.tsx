import React from "react";
import { Character } from "../art/Character";
import {
  Briefcase,
  ChannelPost,
  CityBlocks,
  MetroSign,
  NamePlate,
  PhoneBig,
  PhoneHand,
  PortraitFrame,
  PriceTag,
  WindowMorning,
} from "../art/part1/daily";
import {
  Badge,
  Balance,
  Ballot,
  BallotBox,
  Book,
  CalendarLeaf,
  Chair,
  DashArrow,
  Desk,
  Doors,
  Forearm,
  GovIcon,
  Hourglass,
  Key,
  MapIcon,
  NotEqual,
  Sheet,
  ShieldIcon,
  Weight,
} from "../art/part1/power";
import { Bubble, Check, Cross, Glyph, Star } from "../art/part1/primitives";
import {
  FlagPole,
  KremlinTower,
  KremlinWall,
  Lectern,
  Moon,
  Palace,
  SuitFront,
} from "../art/part1/state";
import type { Sprite } from "../sprites";
import { palette } from "../theme";

/**
 * Drawings added for Part 1, as stand-alone sprites on a transparent canvas.
 * Merged into SPRITES, so `npm run export:svg` and `export:sprites` write them
 * next to the kit's own. No Remotion imports here.
 */

const SUIT = { base: palette.mauveDeep, shade: palette.night } as const;

const sheet = (title: string, unsigned = false): Sprite => ({
  width: 270,
  height: 340,
  node: <Sheet x={140} y={166} width={230} height={300} title={title} unsigned={unsigned} />,
});

const leaf = (numeral: string, band?: string): Sprite => ({
  width: 230,
  height: 270,
  node: <CalendarLeaf x={118} y={142} numeral={numeral} band={band} />,
});

const badge = (icon: React.ReactNode): Sprite => ({
  width: 190,
  height: 190,
  node: (
    <Badge x={98} y={93} r={84}>
      {icon}
    </Badge>
  ),
});

export const PART1_SPRITES: Record<string, Sprite> = {
  // the state
  "p1-lectern": { width: 340, height: 520, node: <Lectern x={168} y={514} /> },
  "p1-flag": { width: 290, height: 840, node: <FlagPole x={42} y={834} /> },
  "p1-official": {
    width: 440,
    height: 920,
    node: (
      <>
        <Character x={220} y={118} view="front" expression="none" sweater={SUIT} />
        <SuitFront x={220} y={118} />
      </>
    ),
  },
  "p1-kremlin-tower": { width: 250, height: 1050, node: <KremlinTower x={122} y={1044} /> },
  "p1-kremlin-wall": { width: 668, height: 262, node: <KremlinWall x={0} y={258} width={668} /> },
  "p1-palace-lit": { width: 400, height: 460, node: <Palace x={200} y={454} /> },
  "p1-palace-dark": { width: 400, height: 460, node: <Palace x={200} y={454} light={0} /> },
  "p1-palace-argument": { width: 400, height: 460, node: <Palace x={200} y={454} people /> },
  "p1-moon": { width: 140, height: 140, node: <Moon x={74} y={70} /> },
  "p1-doors-ajar": { width: 680, height: 1110, node: <Doors x={340} y={886} gap={150} /> },
  "p1-doors-shut": { width: 680, height: 900, node: <Doors x={340} y={886} gap={0} /> },
  "p1-chair": { width: 380, height: 556, node: <Chair x={190} y={550} /> },
  "p1-desk": { width: 900, height: 280, node: <Desk x={446} y={12} width={840} height={260} /> },
  "p1-constitution": { width: 280, height: 360, node: <Book x={146} y={176} /> },
  "p1-sheet-order": sheet("ПРИКАЗ", true),
  "p1-sheet-powers": sheet("ПОЛНОМОЧИЯ"),
  "p1-sheet-decision": sheet("РЕШЕНИЕ"),
  "p1-sheet-decree": sheet("УКАЗ"),
  "p1-hourglass": { width: 124, height: 194, node: <Hourglass x={66} y={96} p={0.4} /> },
  "p1-arrow-dashed": { width: 320, height: 70, node: <DashArrow x={6} y={35} length={300} p={1} /> },
  "p1-ballot-box": { width: 310, height: 300, node: <BallotBox x={148} y={294} /> },
  "p1-ballot": { width: 140, height: 170, node: <Ballot x={74} y={82} /> },
  "p1-calendar-1": leaf("1"),
  "p1-calendar-2": leaf("2"),
  "p1-calendar-3-deadline": leaf("3", palette.accentDark),
  "p1-not-equal": { width: 220, height: 240, node: <NotEqual x={114} y={116} /> },
  "p1-key": { width: 250, height: 110, node: <Key x={126} y={52} /> },
  "p1-forearm-fist": {
    width: 660,
    height: 150,
    node: <Forearm x={540} y={70} sleeve={palette.mauveDeep} />,
  },
  "p1-forearm-open": {
    width: 690,
    height: 150,
    node: <Forearm x={540} y={70} sleeve={palette.stone} open />,
  },
  "p1-balance": { width: 760, height: 880, node: <Balance x={380} y={870} angle={8} /> },
  "p1-weight": {
    width: 130,
    height: 136,
    node: (
      <Weight x={64} y={130}>
        <Star x={0} y={0} r={20} />
      </Weight>
    ),
  },
  // the three groups
  "p1-icon-forces": { width: 150, height: 170, node: <ShieldIcon x={78} y={84} /> },
  "p1-icon-apparatus": { width: 200, height: 180, node: <GovIcon x={100} y={100} /> },
  "p1-icon-regions": { width: 200, height: 130, node: <MapIcon x={100} y={64} /> },
  "p1-badge-forces": badge(<ShieldIcon x={0} y={-2} scale={0.84} />),
  "p1-badge-apparatus": badge(<GovIcon x={0} y={4} scale={0.84} />),
  "p1-badge-regions": badge(<MapIcon x={0} y={4} scale={0.84} />),
  "p1-badge-check": {
    width: 190,
    height: 190,
    node: (
      <Badge x={98} y={93} r={84} fill={palette.glassDeep}>
        <Check x={0} y={0} size={98} />
      </Badge>
    ),
  },
  "p1-badge-cross": {
    width: 120,
    height: 120,
    node: (
      <g transform="translate(62 58)">
        <circle cx={-4} cy={4} r={50} fill={palette.inkDeep} />
        <circle r={50} fill={palette.accentDark} />
        <Cross x={0} y={0} size={56} />
      </g>
    ),
  },
  "p1-question": {
    width: 300,
    height: 460,
    node: <Glyph x={156} y={226} size={440} text="?" />,
  },
  "p1-question-accent": {
    width: 300,
    height: 460,
    node: <Glyph x={156} y={226} size={440} text="?" fill={palette.accent} />,
  },
  // everyday life
  "p1-window-morning": { width: 400, height: 420, node: <WindowMorning x={30} y={8} /> },
  "p1-phone-hand": { width: 116, height: 196, node: <PhoneHand x={60} y={96} /> },
  "p1-phone-messenger": {
    width: 760,
    height: 1370,
    node: (
      <g transform="translate(-158 -220)">
        <PhoneBig>
          <ChannelPost
            x={230}
            y={404}
            avatar={palette.mauve}
            nameWidth={262}
            message={1}
            tag="СРОЧНО"
            tagFill={palette.accentDark}
            ribbon={1}
          />
          <ChannelPost
            x={230}
            y={780}
            avatar={palette.stone}
            nameWidth={196}
            message={1}
            tag="ФЕЙК"
            tagFill={palette.panel}
            crossed={1}
          />
        </PhoneBig>
      </g>
    ),
  },
  "p1-post-urgent": {
    width: 640,
    height: 340,
    node: (
      <ChannelPost
        x={12}
        y={4}
        avatar={palette.mauve}
        nameWidth={262}
        message={1}
        tag="СРОЧНО"
        tagFill={palette.accentDark}
        ribbon={1}
      />
    ),
  },
  "p1-post-denial": {
    width: 640,
    height: 340,
    node: (
      <ChannelPost
        x={12}
        y={4}
        avatar={palette.stone}
        nameWidth={196}
        message={1}
        tag="ФЕЙК"
        tagFill={palette.panel}
        crossed={1}
      />
    ),
  },
  "p1-bubble-typing": {
    width: 470,
    height: 320,
    node: (
      <Bubble x={240} y={112} width={440} height={214} tail={[-48, 172]}>
        {[-100, 0, 100].map((dx) => (
          <circle key={dx} cx={dx} r={23} fill={palette.stone} opacity={dx === 0 ? 1 : 0.5} />
        ))}
      </Bubble>
    ),
  },
  "p1-metro-sign": { width: 220, height: 750, node: <MetroSign x={112} y={744} /> },
  "p1-city": { width: 1160, height: 730, node: <CityBlocks baseY={726} /> },
  "p1-briefcase": { width: 170, height: 150, node: <Briefcase x={86} y={4} /> },
  "p1-portrait": { width: 320, height: 400, node: <PortraitFrame x={164} y={196} /> },
  "p1-nameplate": { width: 320, height: 90, node: <NamePlate x={160} y={42} letters="?????" /> },
  "p1-price-tag": { width: 350, height: 570, node: <PriceTag x={176} y={468} price="149 ₽" /> },
};
