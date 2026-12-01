import React from "react";
import { Character } from "../art/Character";
import { PhoneBig } from "../art/part1/daily";
import { CalendarLeaf, Sheet } from "../art/part1/power";
import { Helmet, SealMark, Smoke, StampTool, Tank } from "../art/warend/front";
import {
  Firework,
  FlatDoor,
  IncomingCall,
  LitBlocks,
  PanelHouse,
  SoldierIcon,
  Tear,
  TrainIcon,
} from "../art/warend/home";
import {
  Bystander,
  CarriageDoor,
  CarriageWindow,
  CellBars,
  PlatformLamp,
  Station,
  Train,
} from "../art/warend/rail";
import type { Sprite } from "../sprites";
import { palette } from "../theme";

/**
 * Drawings added for «Что будет, если война закончится завтра?», part 1, as
 * stand-alone sprites on a transparent canvas. Merged into SPRITES, so
 * `npm run export:svg` and `export:pngs we1-` write them next to the kit's
 * own. No Remotion imports here.
 */

const UNIFORM = { base: palette.stone, shade: palette.metalLight } as const;
const CONVICT = { base: palette.mauveDeep, shade: palette.night } as const;
const WINDOW = { x: 20, y: 18, width: 256, height: 310 } as const;

const leaf = (numeral: string, label: string, band?: string): Sprite => ({
  width: 230,
  height: 270,
  node: <CalendarLeaf x={118} y={142} numeral={numeral} label={label} band={band} />,
});

const figure = (node: React.ReactNode): Sprite => ({ width: 440, height: 920, node });

export const WAREND1_SPRITES: Record<string, Sprite> = {
  // the front and the decree
  "we1-tank": { width: 700, height: 270, node: <Tank x={300} y={262} /> },
  "we1-tank-gun-down": { width: 700, height: 270, node: <Tank x={300} y={262} barrel={5} /> },
  "we1-helmet": { width: 250, height: 150, node: <Helmet x={125} y={138} /> },
  "we1-smoke": { width: 260, height: 480, node: <Smoke x={70} y={476} /> },
  "we1-calendar-tomorrow": leaf("?", "ЗАВТРА", palette.accentDark),
  "we1-calendar-year": leaf("1", "ГОД"),
  "we1-calendar-day-1": leaf("1", "ДЕНЬ"),
  "we1-calendar-day-2": leaf("2", "ДЕНЬ"),
  "we1-calendar-day-3": leaf("3", "ДЕНЬ", palette.accentDark),
  "we1-sheet-decree-stamped": {
    width: 270,
    height: 340,
    node: (
      <>
        <Sheet x={140} y={166} width={230} height={300} title="УКАЗ" seal={false} />
        <SealMark x={88} y={260} scale={0.52} />
      </>
    ),
  },
  "we1-stamp": { width: 170, height: 260, node: <StampTool x={84} y={254} /> },
  "we1-seal": { width: 136, height: 136, node: <SealMark x={68} y={68} /> },

  // the first hours
  "we1-city-dark": { width: 1080, height: 790, node: <LitBlocks baseY={790} lit={0} /> },
  "we1-city-lit": { width: 1080, height: 790, node: <LitBlocks baseY={790} lit={1} /> },
  "we1-firework": { width: 330, height: 330, node: <Firework x={165} y={160} p={0.5} /> },
  "we1-tear": { width: 30, height: 40, node: <Tear x={15} y={20} scale={1.2} /> },
  "we1-phone-call": {
    width: 760,
    height: 1380,
    node: (
      <g transform="translate(-160 -212)">
        <PhoneBig>
          <IncomingCall name="МАМА" time={0.1} />
        </PhoneBig>
      </g>
    ),
  },
  "we1-icon-soldier": { width: 130, height: 130, node: <SoldierIcon x={65} y={68} /> },
  "we1-icon-train": { width: 130, height: 140, node: <TrainIcon x={65} y={66} /> },

  // the railway
  "we1-station": { width: 920, height: 630, node: <Station x={460} y={624} hour={6} minute={40} /> },
  "we1-bystander": { width: 100, height: 190, node: <Bystander x={50} y={34} tone={0} /> },
  "we1-train": { width: 1200, height: 170, node: <Train x={1196} y={160} cars={3} /> },
  "we1-platform-lamp": { width: 480, height: 740, node: <PlatformLamp x={140} y={734} /> },
  "we1-carriage-door": { width: 400, height: 610, node: <CarriageDoor x={196} y={588} /> },
  "we1-window-soldier": {
    width: 300,
    height: 350,
    node: (
      <CarriageWindow {...WINDOW}>
        <Character x={148} y={179} scale={0.66} view="front" expression="happy" sweater={UNIFORM} legs={false} />
      </CarriageWindow>
    ),
  },
  "we1-window-dark": {
    width: 300,
    height: 350,
    node: (
      <CarriageWindow {...WINDOW} light={0.06}>
        <Character x={148} y={179} scale={0.66} view="front" tone="shadow" edge="left" sweater={CONVICT} legs={false} />
      </CarriageWindow>
    ),
  },
  "we1-window-bars": {
    width: 300,
    height: 350,
    node: (
      <CarriageWindow {...WINDOW} light={0.06}>
        <Character x={148} y={179} scale={0.66} view="front" tone="shadow" edge="left" sweater={CONVICT} legs={false} />
        <CellBars {...WINDOW} />
      </CarriageWindow>
    ),
  },

  // people
  "we1-soldier": figure(
    <Character x={220} y={118} view="front" expression="happy" sweater={UNIFORM} />,
  ),
  "we1-returnee-front": figure(
    <Character x={220} y={118} view="front" tone="shadow" edge="left" sweater={CONVICT} />,
  ),
  "we1-returnee-back": figure(
    <Character x={220} y={118} view="back" edge="right" sweater={CONVICT} />,
  ),

  // home
  "we1-panel-house": { width: 820, height: 1010, node: <PanelHouse x={410} y={856} lit={0.2} watcher={[4, 2]} /> },
  "we1-panel-house-open": { width: 820, height: 1010, node: <PanelHouse x={410} y={856} lit={0.3} door={1} watcher={[4, 2]} /> },
  "we1-flat-door": { width: 460, height: 950, node: <FlatDoor x={234} y={886} peep={1} /> },
};
