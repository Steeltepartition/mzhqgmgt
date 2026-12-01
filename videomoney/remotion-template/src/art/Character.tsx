import React, { useId } from "react";
import { palette } from "../theme";
import { mix, roundedPath, safeId, type P } from "./shapes";

/**
 * The round-headed figure of the style. Pure SVG, no hooks into the timeline:
 * scenes animate it by passing props.
 *
 * Local units: head radius = 100, origin = head centre. Proportions are
 * measured on the reference (figure is ~4.4 head diameters tall).
 */

export type Expression =
  | "none"
  | "neutral"
  | "scared"
  | "surprised"
  | "sad"
  | "angry"
  | "happy";

/** Degrees. 0 = arm hanging straight down, positive = away from the body. */
export type ArmPose = {
  readonly shoulder?: number;
  readonly elbow?: number;
  readonly wrist?: number;
  /** false draws the upper arm only: the forearm is in front of the body, seen from behind. */
  readonly forearm?: boolean;
};

export type CharacterProps = {
  /** Head centre in parent units. */
  readonly x: number;
  readonly y: number;
  /** 1 = head radius of 100 parent units. */
  readonly scale?: number;
  readonly view?: "front" | "back";
  /** lit: faces the light. shadow: dark silhouette with a warm rim light. */
  readonly tone?: "lit" | "shadow";
  /** Side of the head/body that gets the edge accent (shade crescent or rim light). */
  readonly edge?: "left" | "right" | "none";
  readonly flip?: boolean;
  readonly expression?: Expression;
  /** 0 = open, 1 = closed. */
  readonly blink?: number;
  /** Pupil offset, each axis -1..1. */
  readonly look?: readonly [number, number];
  /** -1..1, slides the face across the head to suggest a turn. */
  readonly faceTurn?: number;
  /** Head shift relative to the body, local units. */
  readonly head?: readonly [number, number];
  readonly headTilt?: number;
  /** Body axis shift relative to the head centre, local units. */
  readonly bodyShift?: number;
  /** Degrees, positive leans the body to the right going down. */
  readonly lean?: number;
  /** 0..1 breathing phase. */
  readonly breath?: number;
  /** Arm on the left / right of the screen. */
  readonly armLeft?: ArmPose;
  readonly armRight?: ArmPose;
  readonly legs?: boolean;
  /** Replaces the accent colours, e.g. for a second character. */
  readonly sweater?: { readonly base: string; readonly shade: string };
};

type Face = {
  readonly eyeR: number;
  readonly pupilR: number;
  /** lift: gap above the eye. tilt: + raises the inner end. arch: curvature. */
  readonly brow: null | {
    readonly lift: number;
    readonly tilt: number;
    readonly arch: number;
  };
  readonly mouth: "frown" | "smile" | "flat" | "open";
};

const FACES: Record<Exclude<Expression, "none">, Face> = {
  neutral: { eyeR: 20, pupilR: 7, brow: null, mouth: "flat" },
  // the face in the reference frame
  scared: {
    eyeR: 24,
    pupilR: 6.5,
    brow: { lift: 17, tilt: 6, arch: 13 },
    mouth: "frown",
  },
  surprised: {
    eyeR: 25,
    pupilR: 6,
    brow: { lift: 24, tilt: 0, arch: 12 },
    mouth: "open",
  },
  sad: {
    eyeR: 20,
    pupilR: 7.5,
    brow: { lift: 13, tilt: 18, arch: 3 },
    mouth: "frown",
  },
  angry: {
    eyeR: 19,
    pupilR: 7,
    brow: { lift: 5, tilt: -20, arch: 0 },
    mouth: "flat",
  },
  happy: {
    eyeR: 21,
    pupilR: 8,
    brow: { lift: 16, tilt: 0, arch: 10 },
    mouth: "smile",
  },
};

const EYE_DX = 42.5;
const EYE_Y = -6;
const UPPER_ARM = 142;
const FOREARM = 103;
const SHOULDER_X = 66;
const SHOULDER_Y = 165;

const TORSO: readonly P[] = [
  [-27, 110, 6],
  [27, 110, 6],
  [80, 126, 30],
  [88, 170, 10],
  [84, 392, 26],
  [75, 434, 9],
  [-75, 434, 9],
  [-84, 392, 26],
  [-88, 170, 10],
  [-80, 126, 30],
];

const LEGS: readonly P[] = [
  [-73, 416],
  [73, 416],
  [106, 760],
  [67, 760],
  [13, 481, 7],
  [-13, 481, 7],
  [-67, 760],
  [-106, 760],
];

// Mitten with two pointed fingers, wrist at the origin, pointing down.
const HAND: readonly P[] = [
  [-9, -6],
  [-8, 12, 3],
  [-20, 47, 12],
  [-19, 58, 9],
  [-3, 94, 4],
  [3, 95, 3],
  [-3, 70, 5],
  [1, 67, 2],
  [11, 76, 3],
  [13, 74, 2],
  [4, 54, 9],
  [14, 16, 9],
  [8, -6],
];

type ArmPaint = { readonly upper: string; readonly lower: string };

type Paint = {
  readonly torso: string;
  /** Upper arm and forearm fills; they differ only when the upper arm carries a gradient. */
  readonly armLeft: ArmPaint;
  readonly armRight: ArmPaint;
  /** "none" hides the part, used by the rim layer. */
  readonly ink: string;
  readonly neck: string;
};

const Arm: React.FC<{
  readonly pose: ArmPose;
  readonly sleeve: ArmPaint;
  readonly hand: string;
}> = ({ pose, sleeve, hand }) => {
  const { shoulder = 11, elbow = 0, wrist = 0, forearm = true } = pose;
  return (
    <g transform={`rotate(${shoulder})`}>
      <circle r={29} fill={sleeve.upper} />
      <path
        d={`M-29 0L29 0L23 ${UPPER_ARM}L-23 ${UPPER_ARM}Z`}
        fill={sleeve.upper}
      />
      <g transform={`translate(0 ${UPPER_ARM}) rotate(${elbow})`}>
        {hand === "none" || !forearm ? null : (
          <g transform={`translate(0 ${FOREARM}) rotate(${wrist})`}>
            <path d={roundedPath(HAND)} fill={hand} transform="scale(1.12)" />
          </g>
        )}
        <circle r={23} fill={sleeve.lower} />
        {forearm ? (
          <path
            d={`M-23 0L23 0L16.5 ${FOREARM}L-16.5 ${FOREARM}Z`}
            fill={sleeve.lower}
          />
        ) : null}
      </g>
    </g>
  );
};

const Body: React.FC<{
  readonly paint: Paint;
  readonly view: "front" | "back";
  readonly armLeft: ArmPose;
  readonly armRight: ArmPose;
  readonly legs: boolean;
}> = ({ paint, view, armLeft, armRight, legs }) => {
  const neck =
    view === "front" ? (
      <path d="M-19 70L19 70L19 110A19 19 0 0 1 -19 110Z" fill={paint.neck} />
    ) : (
      <rect x={-22.5} y={70} width={45} height={50} fill={paint.neck} />
    );

  return (
    <>
      {legs && paint.ink !== "none" ? (
        <>
          <rect
            x={-120}
            y={750}
            width={62}
            height={32}
            rx={13}
            fill={paint.ink}
          />
          <rect
            x={58}
            y={750}
            width={62}
            height={32}
            rx={13}
            fill={paint.ink}
          />
          <path d={roundedPath(LEGS)} fill={paint.ink} />
        </>
      ) : null}
      {view === "back" && paint.neck !== "none" ? neck : null}
      <path d={roundedPath(TORSO)} fill={paint.torso} />
      <g transform={`translate(${-SHOULDER_X} ${SHOULDER_Y})`}>
        <Arm pose={armLeft} sleeve={paint.armLeft} hand={paint.ink} />
      </g>
      <g transform={`translate(${SHOULDER_X} ${SHOULDER_Y}) scale(-1 1)`}>
        <Arm pose={armRight} sleeve={paint.armRight} hand={paint.ink} />
      </g>
      {view === "front" && paint.neck !== "none" ? neck : null}
    </>
  );
};

const FaceArt: React.FC<{
  readonly face: Face;
  readonly blink: number;
  readonly look: readonly [number, number];
}> = ({ face, blink, look }) => {
  const { eyeR, pupilR, brow, mouth } = face;
  const travel = eyeR - pupilR - 4;
  const lid = 1 - 0.93 * Math.min(1, Math.max(0, blink));

  const eye = (side: -1 | 1) => {
    const cx = side * EYE_DX;
    const browY = EYE_Y - eyeR - (brow?.lift ?? 0);
    const tilt = brow?.tilt ?? 0;
    // outer end sits lower than the inner end when tilt > 0
    const outer = [cx + side * 19, browY + tilt / 2] as const;
    const inner = [cx - side * 15, browY - tilt / 2] as const;
    return (
      <g key={side}>
        <g transform={`translate(${cx} ${EYE_Y}) scale(1 ${lid})`}>
          <circle r={eyeR} fill={palette.cream} />
          <circle
            cx={look[0] * travel}
            cy={look[1] * travel}
            r={pupilR}
            fill={palette.inkShade}
          />
        </g>
        {brow ? (
          <path
            d={`M${outer[0]} ${outer[1]}Q${cx + side * 2} ${browY - brow.arch} ${inner[0]} ${inner[1]}`}
            stroke={palette.cream}
            strokeWidth={8}
            strokeLinecap="round"
            fill="none"
          />
        ) : null}
      </g>
    );
  };

  return (
    <>
      {eye(-1)}
      {eye(1)}
      {mouth === "frown" ? (
        <path
          d="M-14 69Q-14 54 0 54Q14 54 14 69Q0 63 -14 69Z"
          fill={palette.cream}
        />
      ) : null}
      {mouth === "smile" ? (
        <path d="M-17 56Q0 76 17 56Q0 64 -17 56Z" fill={palette.cream} />
      ) : null}
      {mouth === "flat" ? (
        <path
          d="M-12 62L12 62"
          stroke={palette.cream}
          strokeWidth={6}
          strokeLinecap="round"
        />
      ) : null}
      {mouth === "open" ? (
        <ellipse cy={64} rx={9.5} ry={12} fill={palette.cream} />
      ) : null}
    </>
  );
};

export type HeadProps = {
  readonly tone?: "lit" | "shadow";
  readonly edge?: "left" | "right" | "none";
  readonly expression?: Expression;
  readonly blink?: number;
  readonly look?: readonly [number, number];
  readonly faceTurn?: number;
};

/** The head alone: radius 100, centred on the origin. Place it with a <g transform>. */
export const Head: React.FC<HeadProps> = ({
  tone = "lit",
  edge = "left",
  expression = "neutral",
  blink = 0,
  look = [0, 0],
  faceTurn = 0,
}) => {
  const dir = edge === "right" ? -1 : 1;
  const face = expression === "none" ? null : FACES[expression];
  return (
    <>
      {tone === "lit" ? (
        <>
          {edge === "none" ? null : (
            <circle cx={-3 * dir} r={97} fill={palette.inkShade} />
          )}
          <circle
            cx={edge === "none" ? 0 : 4 * dir}
            r={96}
            fill={palette.inkLit}
          />
        </>
      ) : (
        <>
          {edge === "none" ? null : (
            <circle cx={-2.5 * dir} r={99} fill={palette.rim} />
          )}
          <circle cx={edge === "none" ? 0 : dir} r={99} fill={palette.ink} />
        </>
      )}
      {face ? (
        <g transform={`translate(${faceTurn * 20} 0)`}>
          <FaceArt face={face} blink={blink} look={look} />
        </g>
      ) : null}
    </>
  );
};

export const Character: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  view = "front",
  tone = view === "front" ? "lit" : "shadow",
  edge = "left",
  flip = false,
  expression = view === "front" ? "neutral" : "none",
  blink = 0,
  look = [0, 0],
  faceTurn = 0,
  head = [0, 0],
  headTilt = 0,
  bodyShift = 0,
  lean = 0,
  breath = 0,
  armLeft = {},
  armRight = {},
  legs = true,
  sweater,
}) => {
  const id = useId();
  const gradient = safeId(id, "sweater");
  const farArm = safeId(id, "far-arm");
  const dir = edge === "right" ? -1 : 1;
  const lit = tone === "lit";
  const base = sweater?.base ?? (lit ? palette.accent : palette.accentDark);
  const shade =
    sweater?.shade ?? (lit ? palette.accentShade : palette.accentDeep);
  const night = sweater ? shade : palette.accentNight;

  // A lit figure shades the arm on its accent side; a silhouette darkens away from the rim.
  const flat = (color: string): ArmPaint => ({ upper: color, lower: color });
  const nearEdge = flat(lit ? shade : base);
  const farEdge = lit
    ? flat(base)
    : { upper: `url(#${farArm})`, lower: mix(base, night, 0.71) };
  const paint: Paint = {
    torso: lit ? base : `url(#${gradient})`,
    armLeft: dir === 1 ? nearEdge : farEdge,
    armRight: dir === 1 ? farEdge : nearEdge,
    ink: lit ? palette.ink : palette.inkDeep,
    neck: lit ? palette.inkLit : palette.ink,
  };
  const rimPaint: Paint = {
    torso: palette.rimWarm,
    armLeft: flat(palette.rimWarm),
    armRight: flat(palette.rimWarm),
    ink: "none",
    neck: "none",
  };
  const showRim = !lit && edge !== "none";
  const body = { view, armLeft, armRight, legs };

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
    >
      <defs>
        <linearGradient
          id={gradient}
          gradientUnits="userSpaceOnUse"
          x1={dir * -90}
          y1={120}
          x2={dir * 100}
          y2={420}
        >
          <stop offset={0} stopColor={base} />
          <stop offset={1} stopColor={night} />
        </linearGradient>
        {/* continues the torso gradient along the arm that is away from the light */}
        <linearGradient
          id={farArm}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={0}
          y2={UPPER_ARM}
        >
          <stop offset={0} stopColor={mix(base, night, 0.34)} />
          <stop offset={1} stopColor={mix(base, night, 0.71)} />
        </linearGradient>
      </defs>

      <g
        transform={`translate(${bodyShift} ${-1.5 * breath}) rotate(${-lean} 0 110) scale(${1 + 0.012 * breath} 1)`}
      >
        {showRim ? (
          <g transform={`translate(${-3 * dir} -1.5)`}>
            <Body paint={rimPaint} {...body} />
          </g>
        ) : null}
        <Body paint={paint} {...body} />
      </g>

      <g transform={`translate(${head[0]} ${head[1]}) rotate(${headTilt})`}>
        <Head
          tone={tone}
          edge={edge}
          expression={view === "back" ? "none" : expression}
          blink={blink}
          look={look}
          faceTurn={faceTurn}
        />
      </g>
    </g>
  );
};
