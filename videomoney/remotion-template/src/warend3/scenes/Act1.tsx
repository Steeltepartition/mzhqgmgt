import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import { TimerDisplay } from "../../art/TimerDisplay";
import { Sheet } from "../../art/part1/power";
import { Plate } from "../../art/part1/primitives";
import { Entrance, HouseWall } from "../../art/warend/after";
import {
  Barrack,
  Bird,
  CellWindow,
  PrisonFence,
  Watchtower,
} from "../../art/warend/aftermath";
import { Helmet, SealMark, Smoke, StampTool, Tank } from "../../art/warend/front";
import { FlatDoor } from "../../art/warend/home";
import { breathe } from "../../motion";
import { easeInOut, keys, lerp, ramp, riseIn } from "../../part1/anim";
import { SceneFrame } from "../../part1/SceneFrame";
import { useT } from "../../part1/Shot";
import { CastShadow, FLOOR_Y, Sky, Stage } from "../../part1/Stage";
import { CROWD } from "../../warend1/scenes/Act2";
import { CONVICT } from "../../warend1/scenes/Act3";
import { at, CUE } from "../timing";

/**
 * Act 1, 0-13.2 s: the war is over, the peace has not started, and the men
 * whose sentence became a contract: yesterday, today, tomorrow.
 */

/** Where a bird can sit on the lowered gun of the tank below. */
const PERCH = { x: 756, y: 951 } as const;

/** «Война закончилась.» The front of part 1 at dawn: the gun is down, the smoke thins, a bird lands on the barrel. */
export const PeaceScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const land = at("закончилась") + 0.5;
  const flight = ramp(t, land - 0.8, 0.8, easeInOut);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="46% 46%">
      <Sky time="dawn" groundY={ground} />
      <Smoke x={930} y={ground} scale={1.1} phase={t * 0.5} fade={0.6 + 0.3 * flight} />
      <Tank x={410} y={ground + 8} scale={1.08} barrel={5} />
      <Helmet x={846} y={ground + 14} scale={0.95} rotate={-9} />
      <Bird
        x={lerp(1010, PERCH.x, flight)}
        y={lerp(500, PERCH.y, flight) - Math.sin(flight * Math.PI) * 60}
        scale={1.25}
        wing={flight < 1 ? Math.sin(t * 24) : 0}
      />
    </SceneFrame>
  );
};

/** «Но мир ещё не начался.» The hero looks at a counter named «МИР»: it stands at zero and does not start. */
export const NotBegunScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const label = ramp(t, at("мир") - CUE, 0.24);
  const panel = ramp(t, at("ещё") - CUE, 0.24);
  const stalled = ramp(t, at("начался") - CUE, 0.4, easeInOut);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 34%">
      <Stage lightX={0.5} dim={0.2 + 0.2 * stalled} />
      <g {...riseIn(label, 20)}>
        <Plate x={540} y={330} text="МИР" size={70} />
      </g>
      <g {...riseIn(panel, 20)}>
        <TimerDisplay
          x={540}
          y={530}
          scale={2.5}
          value="00:00:00"
          colon={stalled > 0.5 || Math.floor(t * 2.5) % 2 === 0}
          glow={1 - 0.45 * stalled}
        />
      </g>
      <Character
        x={540}
        y={842}
        scale={0.62}
        view="back"
        edge="right"
        head={[0, -6]}
        breath={breathe(frame, fps, 4)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
    </SceneFrame>
  );
};

const CELL = { x: 96, y: 400, width: 310, height: 400 } as const;
const PAPER = { x: 760, y: 640, scale: 1.55 } as const;
/** Lower left of the contract, where the seal goes. */
const SEAL = { x: PAPER.x - 56, y: PAPER.y + 160 } as const;

/** «Бывшие заключённые, которым срок заменили контрактом,» A man behind bars; the sheet «СРОК» is covered by «КОНТРАКТ», it is stamped and the bars go up. */
export const ContractScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const term = ramp(t, at("которым") - CUE, 0.26);
  const swap = ramp(t, at("заменили") - CUE, 0.36, easeInOut);
  const hit = at("контрактом") + 0.12;
  const press = keys(t, [hit - 0.3, hit, hit + 0.16, hit + 0.5], [0, 1, 1, 0], easeInOut);
  const shown = keys(t, [hit - 0.3, hit - 0.2], [0, 1]);
  const free = ramp(t, hit + 0.08, 0.5, easeInOut);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.6} dim={0.26} />
      <CellWindow {...CELL} bars={1 - free}>
        <Character
          x={CELL.x + CELL.width / 2}
          y={CELL.y + 214}
          scale={0.8}
          view="front"
          tone="shadow"
          edge="right"
          sweater={CONVICT}
          legs={false}
          breath={breathe(frame, fps, 4)}
        />
      </CellWindow>
      <g {...riseIn(term, 22)}>
        <Sheet {...PAPER} rotate={-5} title="СРОК" seal={false} />
      </g>
      <g
        opacity={Math.min(1, swap * 3)}
        transform={`translate(${((1 - swap) * 380).toFixed(2)} 0) rotate(3 ${PAPER.x} ${PAPER.y})`}
      >
        <Sheet x={PAPER.x + 24} y={PAPER.y + 14} scale={PAPER.scale} title="КОНТРАКТ" seal={false} />
        <g opacity={t >= hit ? 1 : 0}>
          <SealMark {...SEAL} scale={0.8} />
        </g>
      </g>
      <g opacity={shown}>
        <StampTool
          x={lerp(SEAL.x + 150, SEAL.x, press)}
          y={lerp(SEAL.y - 300, SEAL.y + 6, press)}
          scale={1.05}
          rotate={lerp(16, -3, press)}
        />
      </g>
    </SceneFrame>
  );
};

/** The three days of the triad sit in the same corner. */
const DAY = { x: 250, y: 300, size: 46 } as const;

/** «вчера сидели в колонии.» Three men behind the fence of a colony; the searchlight of the tower sweeps over them. */
export const ColonyScene: React.FC = () => {
  const t = useT();
  const ground = FLOOR_Y + 4;
  const sweep = Math.sin((t - at("вчера")) * 1.7);

  return (
    <SceneFrame from={{ scale: 1.02, x: 10 }} to={{ scale: 1.06, x: -10 }} origin="50% 46%">
      <Sky time="night" groundY={ground} />
      <Barrack x={356} y={ground} scale={1.05} />
      <Watchtower x={900} y={ground} scale={1.12} beam={sweep * 0.5} />
      {[196, 372, 548].map((x) => (
        <Character
          key={x}
          x={x}
          y={782}
          scale={0.46}
          view="front"
          tone="shadow"
          edge="right"
          sweater={CONVICT}
          armLeft={{ shoulder: 6 }}
          armRight={{ shoulder: 6 }}
        />
      ))}
      <PrisonFence y={ground + 26} height={470} />
      <Plate {...DAY} text="ВЧЕРА" />
    </SceneFrame>
  );
};

const WAITING = [
  { x: 150, y: 668, scale: 0.6 },
  { x: 330, y: 634, scale: 0.66 },
] as const;

/** «Сегодня — стоят в твоём подъезде.» The landing outside the hero's flat: two men by the door, the peephole lights up. */
export const LandingScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const peep = ramp(t, at("твоём") - CUE, 0.3);

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="56% 40%">
      <Stage lightX={0.62} dim={0.38} />
      <CastShadow
        points={[
          [490, FLOOR_Y + 4],
          [910, FLOOR_Y + 4],
          [1080, FLOOR_Y + 260],
          [700, FLOOR_Y + 300],
        ]}
      />
      <FlatDoor x={700} y={FLOOR_Y + 6} peep={peep} />
      {WAITING.map((man, i) => (
        <g key={man.x} opacity={ramp(t, at("стоят") - CUE + i * 0.14, 0.3)}>
          <Character
            {...man}
            view="front"
            tone="shadow"
            edge="right"
            sweater={CONVICT}
            breath={breathe(frame + i * 21, fps, 4)}
            armLeft={{ shoulder: 8 }}
            armRight={{ shoulder: 8 }}
          />
        </g>
      ))}
      <Plate {...DAY} text="СЕГОДНЯ" />
    </SceneFrame>
  );
};

/** «Завтра — могут решать, кто здесь главный.» One of them on the steps of the entrance, hands on hips; the neighbours step aside. */
export const BossScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ground = FLOOR_Y + 4;
  const claim = ramp(t, at("решать") - CUE, 0.4, easeInOut);
  const aside = ramp(t, at("главный") - CUE, 0.5, easeInOut);
  const akimbo = { shoulder: 8 + 34 * claim, elbow: -100 * claim };

  return (
    <SceneFrame from={{ scale: 1.01 }} to={{ scale: 1.07 }} origin="54% 46%">
      <HouseWall floorY={ground} lit={0.3} />
      <Entrance x={600} y={ground} scale={1.12} lamp={0.4 + 0.6 * claim} />
      <Character
        x={600}
        y={622}
        scale={0.62}
        view="front"
        tone="shadow"
        edge="left"
        sweater={CONVICT}
        breath={breathe(frame, fps, 4)}
        armLeft={akimbo}
        armRight={akimbo}
      />
      <Character
        x={196 - 34 * aside}
        y={752}
        scale={0.54}
        view="back"
        edge="right"
        sweater={CROWD[1]}
        head={[0, 12 * aside]}
        breath={breathe(frame + 9, fps, 3)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
      <Character
        x={950 + 30 * aside}
        y={764}
        scale={0.52}
        view="back"
        edge="left"
        sweater={CROWD[0]}
        head={[0, 12 * aside]}
        breath={breathe(frame + 20, fps, 3)}
        armLeft={{ shoulder: 8 }}
        armRight={{ shoulder: 8 }}
      />
      <Plate {...DAY} text="ЗАВТРА" />
    </SceneFrame>
  );
};
