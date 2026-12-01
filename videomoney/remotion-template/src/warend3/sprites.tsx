import type { ReactNode } from "react";
import { Character } from "../art/Character";
import { MIRROR_ROOM, MirrorRoom } from "../art/MirrorRoom";
import { CalendarLeaf, Sheet } from "../art/part1/power";
import { Arm } from "../art/warend/after";
import {
  Barrack,
  BedCover,
  BedTop,
  Bird,
  CellWindow,
  Hospital,
  PaperPile,
  Pen,
  PhotoFrame,
  PrisonFence,
  Watchtower,
} from "../art/warend/aftermath";
import { SealMark } from "../art/warend/front";
import type { Sprite } from "../sprites";
import { palette } from "../theme";

/**
 * Drawings added for «Что будет, если война закончится завтра?», part 3, as
 * stand-alone sprites on a transparent canvas. Merged into SPRITES, so
 * `npm run export:svg` and `export:pngs we3-` write them next to the kit's
 * own. No Remotion imports here.
 */

const UNIFORM = { base: palette.stone, shade: palette.metalLight } as const;
const CONVICT = { base: palette.mauveDeep, shade: palette.night } as const;
const CELL = { x: 40, y: 34, width: 310, height: 400 } as const;

const inmate = (
  <Character x={195} y={248} scale={0.8} view="front" tone="shadow" edge="right" sweater={CONVICT} legs={false} />
);

const sheet = (title: string, extra?: ReactNode, unsigned = false): Sprite => ({
  width: 270,
  height: 340,
  node: (
    <>
      <Sheet x={140} y={166} width={230} height={300} title={title} seal={false} unsigned={unsigned} />
      {extra}
    </>
  ),
});

const leaf = (numeral: string, label: string, band?: string): Sprite => ({
  width: 230,
  height: 270,
  node: <CalendarLeaf x={118} y={142} numeral={numeral} label={label} band={band} />,
});

const shadowFigure = (x: number, y: number, scale: number, edge: "left" | "right") => (
  <Character x={x} y={y} scale={scale} view="front" tone="shadow" edge={edge} sweater={CONVICT} legs={false} />
);

export const WAREND3_SPRITES: Record<string, Sprite> = {
  // the war is over
  "we3-bird": { width: 110, height: 70, node: <Bird x={54} y={62} /> },
  "we3-bird-flying": { width: 110, height: 100, node: <Bird x={54} y={92} wing={1} /> },

  // sentence into contract
  "we3-cell-window-bars": {
    width: 400,
    height: 490,
    node: <CellWindow {...CELL}>{inmate}</CellWindow>,
  },
  "we3-cell-window-open": {
    width: 400,
    height: 490,
    node: (
      <CellWindow {...CELL} bars={0}>
        {inmate}
      </CellWindow>
    ),
  },
  "we3-sheet-term": sheet("СРОК"),
  "we3-sheet-contract": sheet("КОНТРАКТ", <SealMark x={88} y={260} scale={0.52} />),
  "we3-sheet-problem": sheet("ПРОБЛЕМА", undefined, true),
  "we3-watchtower": { width: 290, height: 600, node: <Watchtower x={150} y={594} /> },
  "we3-prison-fence": { width: 1080, height: 400, node: <PrisonFence y={396} height={340} /> },
  "we3-barrack": { width: 660, height: 260, node: <Barrack x={330} y={256} /> },

  // the family and the man who comes back
  "we3-photo-frame": {
    width: 290,
    height: 350,
    node: (
      <PhotoFrame x={150} y={168}>
        <Character x={0} y={-30} scale={0.6} view="front" expression="happy" sweater={UNIFORM} legs={false} />
      </PhotoFrame>
    ),
  },
  "we3-bed-top": {
    width: 1080,
    height: 1700,
    node: (
      <>
        <BedTop />
        <BedCover />
      </>
    ),
  },

  // the state
  "we3-paper-pile": { width: 230, height: 190, node: <PaperPile x={118} y={182} sheets={11} /> },
  "we3-hospital": { width: 920, height: 590, node: <Hospital x={460} y={584} /> },
  "we3-arm-pen": {
    width: 760,
    height: 170,
    node: (
      <>
        <Pen x={548} y={66} />
        <Arm x={548} y={66} sleeve={palette.mauveDeep} fist />
      </>
    ),
  },

  // one day, years
  "we3-calendar-one-day": leaf("1", "ДЕНЬ", palette.accentDark),
  "we3-calendar-year-1": leaf("1", "ГОД", palette.accentDark),
  "we3-calendar-year-2": leaf("2", "ГОД"),
  "we3-calendar-year-3": leaf("3", "ГОД"),

  // the last frame
  "we3-scene-mirror-final": {
    width: MIRROR_ROOM.width,
    height: MIRROR_ROOM.height,
    node: (
      <MirrorRoom
        timer="00:00:00"
        look={[-0.9, 0]}
        reflections={
          <>
            {shadowFigure(206, 612, 0.6, "right")}
            {shadowFigure(446, 604, 0.62, "left")}
          </>
        }
      />
    ),
  },
};
