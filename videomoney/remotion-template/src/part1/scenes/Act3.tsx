import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../art/Character";
import {
  Badge,
  Balance,
  Desk,
  Forearm,
  GovIcon,
  Key,
  MapIcon,
  NotEqual,
  Sheet,
  ShieldIcon,
  Weight,
} from "../../art/part1/power";
import { Check, Cross, Glyph, Plate, Star } from "../../art/part1/primitives";
import { KremlinTower, SuitFront } from "../../art/part1/state";
import { breathe } from "../../motion";
import { palette } from "../../theme";
import { easeInOut, keys, lerp, ramp, riseIn } from "../anim";
import { SceneFrame } from "../SceneFrame";
import { useT } from "../Shot";
import { CastShadow, FLOOR_Y, Stage, StageFront } from "../Stage";
import { at, CUE } from "../timing";
import { SUIT } from "./Act1";

/**
 * Act 3, 27-48 s: formal powers against real power, the chain of command,
 * the three groups, the handover, the deal and the scales.
 */

/** Muted clothes of the three groups: the orange stays with the hero. */
const GROUPS = [
  { base: palette.mauve, shade: palette.mauveDeep },
  { base: palette.stone, shade: palette.metalLight },
  { base: palette.glass, shade: palette.glassDeep },
] as const;

const GROUP_ICONS = [ShieldIcon, GovIcon, MapIcon] as const;
const COLUMNS = [230, 540, 850] as const;

/** «Но получить полномочия ещё не значит получить бесспорную власть.» Paper on the left, the Kremlin on the right, "not equal" between. */
export const PowersScene: React.FC = () => {
  const t = useT();
  // the paper is already on its way in when the shot opens on «Но»
  const paper = ramp(t, at("Но", 2) - 0.14, 0.5);
  const unequal = ramp(t, at("ещё") - CUE, 0.24);
  const power = ramp(t, at("бесспорную") - CUE, 0.36);

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Stage lightX={0.5} />
      <g opacity={paper} transform={`translate(${((1 - paper) * -90).toFixed(2)} 0)`}>
        <Sheet x={292} y={690} width={268} height={350} rotate={-5} title="ПОЛНОМОЧИЯ" />
        <Forearm x={112} y={770} scale={1.1} sleeve={palette.mauveDeep} />
      </g>
      <g {...riseIn(unequal, 16)}>
        <NotEqual x={566} y={724} scale={0.94} />
      </g>
      <g {...riseIn(power, 26)}>
        <CastShadow
          points={[
            [790, FLOOR_Y + 2],
            [924, FLOOR_Y - 2],
            [1080, FLOOR_Y + 150],
            [900, FLOOR_Y + 190],
          ]}
        />
        <KremlinTower x={852} y={FLOOR_Y + 4} scale={0.66} />
      </g>
    </SceneFrame>
  );
};

/** «Нужно, чтобы решения нового руководителя выполняли,» A decision goes down the chain to three executors. */
export const DecisionsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const order = ramp(t, at("решения") - CUE, 0.3);
  const named = ramp(t, at("нового") - CUE, 0.28);
  const flow = ramp(t, at("выполняли") - CUE, 0.5, easeInOut);
  const done = [0.3, 0.44, 0.58].map((delay) =>
    ramp(t, at("выполняли") + delay, 0.2),
  );
  const leader = { x: 540, y: 392, scale: 0.8 };
  const trunk = Math.min(1, flow * 3);
  const spread = Math.min(1, Math.max(0, flow * 3 - 1));
  const drop = Math.min(1, Math.max(0, flow * 3 - 2));

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 42%">
      <Stage lightX={0.5} />
      <Character
        {...leader}
        view="front"
        expression="none"
        sweater={SUIT}
        legs={false}
        armLeft={{ shoulder: 4, forearm: false }}
        armRight={{ shoulder: 4, forearm: false }}
        breath={breathe(frame, fps)}
      />
      <SuitFront {...leader} />
      <Desk x={540} y={628} width={600} height={132} />
      <g {...riseIn(named, 10)}>
        <Plate x={540} y={706} text="НОВЫЙ РУКОВОДИТЕЛЬ" size={29} />
      </g>
      <g {...riseIn(order, 20)}>
        <Sheet x={772} y={520} width={168} height={216} rotate={6} title="РЕШЕНИЕ" />
      </g>
      {/* the chain of command */}
      <g fill={palette.cream} opacity={0.85}>
        <rect x={534} y={760} width={12} height={64 * trunk} />
        <rect x={540 - 310 * spread} y={818} width={620 * spread} height={12} />
        {COLUMNS.map((x) => (
          <rect key={x} x={x - 6} y={824} width={12} height={34 * drop} />
        ))}
      </g>
      {COLUMNS.map((x, i) => (
        <g key={x}>
          <Character
            x={x}
            y={996}
            scale={0.62}
            view="front"
            expression="none"
            sweater={GROUPS[i]}
            legs={false}
            armLeft={{ shoulder: 3 }}
            armRight={{ shoulder: 3 }}
          />
          <g opacity={drop}>
            <circle cx={x - 3} cy={881} r={38} fill={palette.inkDeep} />
            <circle cx={x} cy={878} r={38} fill={palette.glassLight} />
            <g opacity={done[i]} transform={`translate(${x} 878) scale(${(1.3 - 0.3 * done[i]).toFixed(3)})`}>
              <Check x={0} y={0} size={46} fill={palette.ink} />
            </g>
          </g>
        </g>
      ))}
      <StageFront />
    </SceneFrame>
  );
};

/** «чтобы его признали те, кто контролирует силовые структуры, государственный аппарат и регионы.» Three pillars light up under the new leader. */
export const PillarsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const solid = ramp(t, at("кто", 2) - CUE, 0.4);
  const lit = [
    ramp(t, at("силовые") - CUE, 0.3),
    ramp(t, at("государственный") - CUE, 0.3),
    ramp(t, at("и") - CUE, 0.3),
  ];
  const leader = { x: 540, y: 392, scale: 0.78 };

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Stage lightX={0.5} />
      <Character
        {...leader}
        view="front"
        expression="none"
        sweater={SUIT}
        legs={false}
        armLeft={{ shoulder: 4, forearm: false }}
        armRight={{ shoulder: 4, forearm: false }}
        breath={breathe(frame, fps)}
      />
      <SuitFront {...leader} />
      <rect x={96} y={604} width={888} height={50} rx={6} fill={palette.stone} />
      <rect x={96} y={592} width={888} height={24} rx={6} fill={palette.stoneLight} />
      {COLUMNS.map((x, i) => {
        const Icon = GROUP_ICONS[i];
        return (
          <g key={x}>
            {/* unlit pillar: a dark ghost with a question */}
            <g opacity={0.34 + 0.66 * solid} fill={palette.mauveDeep}>
              <rect x={x - 112} y={654} width={224} height={34} />
              <rect x={x - 90} y={688} width={180} height={404} />
              <rect x={x - 112} y={1092} width={224} height={34} />
            </g>
            <g opacity={(1 - lit[i]) * 0.6}>
              <Glyph x={x} y={884} size={150} text="?" shadow="none" />
            </g>
            <g opacity={lit[i]}>
              <rect x={x - 112} y={654} width={224} height={34} fill={palette.stoneLight} />
              <rect x={x - 90} y={688} width={180} height={404} fill={palette.stone} />
              <rect x={x - 90} y={688} width={52} height={404} fill={palette.stoneLight} opacity={0.5} />
              <rect x={x - 112} y={1092} width={224} height={34} fill={palette.stoneLight} />
              <g transform={`translate(0 ${((1 - lit[i]) * 16).toFixed(2)})`}>
                <Badge x={x} y={884} r={82}>
                  <Icon x={0} y={i === 0 ? -2 : 4} scale={0.84} />
                </Badge>
              </g>
            </g>
          </g>
        );
      })}
    </SceneFrame>
  );
};

/** «Передача власти может пройти спокойно,» A key passes from one hand to the other without a jolt. */
export const HandoverScene: React.FC = () => {
  const t = useT();
  const approach = ramp(t, at("Передача") - 0.2, 0.56, easeInOut);
  const pass = ramp(t, at("может") - CUE, 0.5, easeInOut);
  const retreat = ramp(t, at("пройти") + 0.16, 0.5, easeInOut);
  const calm = ramp(t, at("спокойно") - CUE, 0.26);
  const leftX = lerp(60, 250, approach) - 90 * retreat;
  const rightX = lerp(1020, 830, approach);
  const keyX = lerp(lerp(310, 500, approach), 600, pass);
  const y = 740;

  return (
    <SceneFrame to={{ scale: 1.06 }} origin="50% 40%">
      <Stage lightX={0.5} />
      <CastShadow
        points={[
          [330, FLOOR_Y],
          [760, FLOOR_Y - 6],
          [900, FLOOR_Y + 150],
          [420, FLOOR_Y + 170],
        ]}
        opacity={0.32}
      />
      <Forearm x={leftX} y={y} scale={1.7} sleeve={palette.mauveDeep} />
      <Key x={keyX} y={y - 6} scale={1.8} />
      <Forearm x={rightX} y={y} scale={1.7} sleeve={palette.stone} flip open={pass < 0.7} />
      <g {...riseIn(calm, 16)}>
        <Badge x={540} y={436} r={88} fill={palette.glassDeep}>
          <Check x={0} y={0} size={104} />
        </Badge>
      </g>
    </SceneFrame>
  );
};

/** «если ключевые группы договорятся. Но если договорённости нет,» Three groups shake hands, then let go. */
export const GroupsScene: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = COLUMNS.map((_, i) => ramp(t, at("если", 2) - 0.2 + i * 0.1, 0.3));
  const broken = ramp(t, at("нет", 2) - CUE, 0.3, easeInOut);
  const shake = ramp(t, at("договорятся") - CUE, 0.4, easeInOut) * (1 - broken);
  const reach = { shoulder: lerp(11, 47, shake), elbow: lerp(0, 22, shake) };
  const rest = { shoulder: 9 };
  const drift = [-30, 0, 30];

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Stage lightX={0.5} dim={0.2 * broken} />
      {COLUMNS.map((x, i) => {
        const Icon = GROUP_ICONS[i];
        const cx = x + drift[i] * broken;
        return (
          <g key={x} {...riseIn(enter[i], 22)}>
            <Badge x={cx} y={372} r={70}>
              <Icon x={0} y={i === 0 ? -2 : 4} scale={0.72} />
            </Badge>
            <Character
              x={cx}
              y={610}
              scale={0.64}
              view="front"
              expression="none"
              sweater={GROUPS[i]}
              breath={breathe(frame + i * 23, fps)}
              armLeft={i === 0 ? rest : reach}
              armRight={i === 2 ? rest : reach}
            />
          </g>
        );
      })}
      {[385, 695].map((x) => (
        <g key={x} opacity={broken} transform={`translate(${x} 812) scale(${(1.35 - 0.35 * broken).toFixed(3)})`}>
          <circle cx={-4} cy={4} r={50} fill={palette.inkDeep} />
          <circle r={50} fill={palette.accentDark} />
          <Cross x={0} y={0} size={56} />
        </g>
      ))}
    </SceneFrame>
  );
};

/** «одного официального назначения может оказаться недостаточно.» One decree against three weights. */
export const ScaleScene: React.FC = () => {
  const t = useT();
  const decree = ramp(t, at("одного") - CUE, 0.46, easeInOut);
  const starts = [at("может", 2) - 0.04, at("оказаться") - 0.02, at("оказаться") + 0.28];
  const falls = starts.map((start) => ramp(t, start, 0.26, (n) => n * n));
  const angle = keys(
    t,
    [
      at("одного") + 0.3,
      at("одного") + 0.7,
      starts[0] + 0.24,
      starts[0] + 0.54,
      starts[1] + 0.24,
      starts[1] + 0.54,
      starts[2] + 0.24,
      at("недостаточно") + 0.5,
    ],
    [0, -7, -7, -1, -1, 6, 6, 14],
    easeInOut,
  );

  return (
    <SceneFrame to={{ scale: 1.05 }} origin="50% 44%">
      <Stage lightX={0.5} />
      <CastShadow
        points={[
          [410, FLOOR_Y + 2],
          [680, FLOOR_Y - 4],
          [900, FLOOR_Y + 190],
          [560, FLOOR_Y + 210],
        ]}
        opacity={0.4}
      />
      <Balance
        x={526}
        y={FLOOR_Y + 8}
        scale={0.88}
        angle={angle}
        left={
          <g opacity={decree} transform={`translate(0 ${((1 - decree) * -240).toFixed(2)})`}>
            <Sheet x={0} y={-112} width={170} height={216} rotate={-3} title="УКАЗ" />
          </g>
        }
        right={
          <>
            {[-70, 2, 74].map((x, i) => (
              <g
                key={x}
                opacity={falls[i] > 0 ? 1 : 0}
                transform={`translate(0 ${((1 - falls[i]) * -300).toFixed(2)})`}
              >
                <Weight x={x} y={-2} scale={0.68}>
                  {i === 0 ? <Star x={0} y={0} r={20} /> : null}
                  {i === 1 ? (
                    <g fill={palette.cream}>
                      <polygon points="-20,-10 0,-22 20,-10" />
                      <rect x={-16} y={-6} width={7} height={20} />
                      <rect x={-3.5} y={-6} width={7} height={20} />
                      <rect x={9} y={-6} width={7} height={20} />
                      <rect x={-20} y={14} width={40} height={6} />
                    </g>
                  ) : null}
                  {i === 2 ? (
                    <g>
                      <path d="M0 22L-13 0A15 15 0 1 1 13 0Z" fill={palette.cream} />
                      <circle cy={-8} r={5.5} fill={palette.metal} />
                    </g>
                  ) : null}
                </Weight>
              </g>
            ))}
          </>
        }
      />
    </SceneFrame>
  );
};
