import React, { useId } from "react";
import { FONT, palette } from "../../theme";
import { safeId } from "../shapes";
import { Cross, Glyph, Plate, TextBars } from "./primitives";

/**
 * Props of everyday life: the hero's phone, the messenger on its screen and
 * the bedroom window. Pure SVG, animated only through props.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed) =>
  `translate(${x} ${y}) scale(${scale})`;

export type WindowProps = Placed & {
  readonly width?: number;
  readonly height?: number;
  /** 0 = night, 1 = the sun is up. */
  readonly sun?: number;
};

/** Bedroom window with a rising sun over roofs. Origin: top-left of the frame. */
export const WindowMorning: React.FC<WindowProps> = ({
  width = 340,
  height = 380,
  sun = 1,
  ...at
}) => {
  const id = useId();
  const glass = safeId(id, "morning-glass");
  const clip = safeId(id, "morning-clip");
  const pad = 20;
  return (
    <g transform={place(at)}>
      <defs>
        <linearGradient id={glass} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor={palette.glass} />
          <stop offset={0.5} stopColor={palette.glassGlow} />
          <stop offset={0.92} stopColor={palette.creamWarm} />
        </linearGradient>
        <clipPath id={clip}>
          <rect x={pad} y={pad} width={width - pad * 2} height={height - pad * 2} />
        </clipPath>
      </defs>
      <rect x={-8} y={10} width={width} height={height} rx={8} fill={palette.frameDeep} />
      <rect width={width} height={height} rx={8} fill={palette.frame} />
      <rect x={pad} y={pad} width={width - pad * 2} height={height - pad * 2} fill={palette.glassDeep} />
      <g clipPath={`url(#${clip})`}>
        <rect
          x={pad}
          y={pad}
          width={width - pad * 2}
          height={height - pad * 2}
          fill={`url(#${glass})`}
          opacity={0.25 + 0.75 * sun}
        />
        <circle
          cx={width * 0.56}
          cy={height - pad - 24 - 70 * sun}
          r={58}
          fill={palette.creamWarm}
          opacity={sun}
        />
        {/* roofs on the horizon */}
        <polygon
          points={`${pad},${height - pad} ${pad},${height - 92} ${width * 0.3},${height - 92} ${width * 0.3},${height - 64} ${width * 0.52},${height - 64} ${width * 0.52},${height - 112} ${width * 0.74},${height - 112} ${width * 0.74},${height - 76} ${width - pad},${height - 76} ${width - pad},${height - pad}`}
          fill={palette.glassDeep}
        />
      </g>
      <rect x={width / 2 - 7} y={pad} width={14} height={height - pad * 2} fill={palette.frame} />
      <rect x={pad} y={height * 0.42} width={width - pad * 2} height={12} fill={palette.frame} />
      <rect x={-22} y={height - 4} width={width + 44} height={22} rx={5} fill={palette.frameShade} />
    </g>
  );
};

export type PhoneHandProps = Placed & {
  /** 0 = dark screen, 1 = lit. */
  readonly on?: number;
  /** Number of notification rows on the lit screen. */
  readonly rows?: number;
  readonly rotate?: number;
};

/** Phone held in a hand, screen towards the viewer. 96 x 176 units, origin: centre. */
export const PhoneHand: React.FC<PhoneHandProps> = ({
  on = 1,
  rows = 2,
  rotate = 0,
  ...at
}) => (
  <g transform={`${place(at)} rotate(${rotate})`}>
    <rect x={-53} y={-83} width={96} height={176} rx={17} fill={palette.inkDeep} />
    <rect x={-48} y={-88} width={96} height={176} rx={17} fill={palette.metal} />
    <rect x={-40} y={-78} width={80} height={156} rx={10} fill={palette.glassDeep} />
    <rect x={-40} y={-78} width={80} height={156} rx={10} fill={palette.glassGlow} opacity={on} />
    <g opacity={on}>
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} transform={`translate(0 ${-48 + i * 40})`}>
          <rect x={-32} y={-14} width={64} height={30} rx={8} fill={palette.porcelainLight} />
          <circle cx={-20} cy={1} r={7} fill={palette.glassDeep} />
          <rect x={-8} y={-4} width={32} height={9} rx={4.5} fill={palette.stone} />
        </g>
      ))}
    </g>
  </g>
);

/** Geometry of the big phone that fills the frame in the messenger shot. */
export const BIG_PHONE = {
  x: 176,
  y: 236,
  width: 728,
  height: 1330,
  bezel: 30,
} as const;

/** The hero's phone as the whole picture: body and an empty, dark screen. */
export const PhoneBig: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => {
  const id = useId();
  const screen = safeId(id, "phone-screen");
  const clip = safeId(id, "phone-clip");
  const { x, y, width, height, bezel } = BIG_PHONE;
  return (
    <g>
      <defs>
        <linearGradient id={screen} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor={palette.glassDeep} />
          <stop offset={0.55} stopColor="#31445a" />
          <stop offset={1} stopColor={palette.night} />
        </linearGradient>
        <clipPath id={clip}>
          <rect x={x + bezel} y={y + bezel} width={width - bezel * 2} height={height - bezel * 2} rx={46} />
        </clipPath>
      </defs>
      <rect x={x - 12} y={y + 14} width={width} height={height} rx={78} fill={palette.inkDeep} />
      <rect x={x} y={y} width={width} height={height} rx={78} fill={palette.metal} />
      <rect
        x={x + bezel}
        y={y + bezel}
        width={width - bezel * 2}
        height={height - bezel * 2}
        rx={46}
        fill={`url(#${screen})`}
      />
      <g clipPath={`url(#${clip})`}>{children}</g>
      <rect x={x + width / 2 - 78} y={y + bezel + 16} width={156} height={30} rx={15} fill={palette.metal} />
    </g>
  );
};

export type PortraitThumbProps = Placed & {
  readonly size?: number;
  /** 0..1, black mourning ribbon across the corner. */
  readonly ribbon?: number;
  /** 0..1, cross over the picture. */
  readonly crossed?: number;
};

/** Square news picture: an anonymous head and shoulders. Origin: top-left. */
export const PortraitThumb: React.FC<PortraitThumbProps> = ({
  size = 170,
  ribbon = 0,
  crossed = 0,
  ...at
}) => {
  const id = useId();
  const clip = safeId(id, "thumb");
  return (
    <g transform={place(at)}>
      <defs>
        <clipPath id={clip}>
          <rect width={size} height={size} rx={20} />
        </clipPath>
      </defs>
      <rect width={size} height={size} rx={20} fill={palette.glassDeep} />
      <g clipPath={`url(#${clip})`}>
        <circle cx={size / 2} cy={size * 0.4} r={size * 0.2} fill={palette.ink} />
        <path
          d={`M${size * 0.14} ${size}Q${size * 0.14} ${size * 0.66} ${size / 2} ${size * 0.66}Q${size * 0.86} ${size * 0.66} ${size * 0.86} ${size}Z`}
          fill={palette.ink}
        />
        {/* mourning ribbon wipes in from the corner */}
        <polygon
          points={`${size * (1 - 0.52 * ribbon)},${size} ${size * (1 - 0.3 * ribbon)},${size} ${size},${size * (1 - 0.3 * ribbon)} ${size},${size * (1 - 0.52 * ribbon)}`}
          fill={palette.inkDeep}
          opacity={ribbon > 0 ? 1 : 0}
        />
      </g>
      {crossed > 0 ? (
        <g opacity={crossed} transform={`translate(${size / 2} ${size / 2}) scale(${1.5 - 0.5 * crossed})`}>
          <Cross x={0} y={0} size={size * 0.92} fill={palette.cream} />
        </g>
      ) : null}
    </g>
  );
};

export type ChannelPostProps = Placed & {
  readonly avatar: string;
  /** Channel title drawn as a bar of this width. */
  readonly nameWidth: number;
  /** 0..1 entrance of the message bubble. */
  readonly message: number;
  readonly tag: string;
  readonly tagFill: string;
  readonly ribbon?: number;
  readonly crossed?: number;
  /** 0..1 entrance of the tag. */
  readonly tagIn?: number;
};

/** One channel in the messenger: avatar, title and a message card. 620 x 330 units. */
export const ChannelPost: React.FC<ChannelPostProps> = ({
  avatar,
  nameWidth,
  message,
  tag,
  tagFill,
  ribbon = 0,
  crossed = 0,
  tagIn = 1,
  ...at
}) => (
  <g transform={place(at)}>
    <circle cx={40} cy={40} r={40} fill={avatar} />
    <circle cx={40} cy={32} r={13} fill={palette.glassDeep} opacity={0.75} />
    <path d="M16 66Q16 48 40 48Q64 48 64 66Q52 78 40 78Q28 78 16 66Z" fill={palette.glassDeep} opacity={0.75} />
    <rect x={100} y={12} width={nameWidth} height={24} rx={12} fill={palette.cream} />
    <rect x={100} y={50} width={132} height={15} rx={7.5} fill={palette.glassLight} opacity={0.8} />
    <g
      opacity={message}
      transform={`translate(310 ${212 + (1 - message) * 26}) scale(${0.94 + 0.06 * message}) translate(-310 -212)`}
    >
      <rect x={-8} y={106} width={620} height={222} rx={34} fill={palette.inkDeep} />
      <rect x={0} y={98} width={620} height={222} rx={34} fill={palette.porcelainLight} />
      <PortraitThumb x={26} y={124} size={170} ribbon={ribbon} crossed={crossed} />
      <g opacity={tagIn} transform={`translate(0 ${(1 - tagIn) * 10})`}>
        <Plate
          x={224 + (tag.length * 34 * 0.67 + 51) / 2}
          y={160}
          text={tag}
          size={34}
          fill={tagFill}
          edge={palette.inkDeep}
        />
      </g>
      <TextBars x={224} y={214} widths={[350, 300, 196]} height={15} gap={16} fill={palette.stone} />
    </g>
  </g>
);

/** Blanket edge that hides the lower body of a figure sitting up in bed. */
export const Blanket: React.FC<{ readonly y: number; readonly height?: number }> = ({
  y,
  height = 190,
}) => (
  <g>
    <polygon
      points={`60,${y + 26} 1020,${y - 6} 1080,${y + height} 0,${y + height}`}
      fill={palette.glass}
    />
    <polygon
      points={`60,${y + 26} 1020,${y - 6} 1026,${y + 30} 54,${y + 64}`}
      fill={palette.glassLight}
    />
  </g>
);

/** Heading font shortcut for scene labels drawn inside SVG. */
export const svgFont = { fontFamily: FONT.display } as const;

/** Metro sign on a pole. Origin: foot of the pole. About 200 x 740 units. */
export const MetroSign: React.FC<Placed & { readonly glow?: number }> = ({ glow = 0, ...at }) => (
  <g transform={place(at)}>
    <circle cx={2} cy={-636} r={176} fill={palette.creamWarm} opacity={0.16 * glow} />
    <rect x={-8} y={-560} width={16} height={560} fill={palette.metal} />
    <rect x={-8} y={-560} width={6} height={560} fill={palette.metalLight} />
    <rect x={-106} y={-726} width={200} height={200} rx={38} fill={palette.inkDeep} />
    <rect x={-98} y={-736} width={200} height={200} rx={38} fill={palette.accentDark} />
    <Glyph x={2} y={-630} size={152} text="М" fill={palette.cream} shadow={palette.accentNight} />
  </g>
);

const BLOCKS: readonly {
  readonly x: number;
  readonly width: number;
  readonly height: number;
  readonly fill: string;
  readonly side: string;
  readonly cols: number;
  readonly rows: number;
  /** Lit windows as row * cols + col. */
  readonly lit: readonly number[];
}[] = [
  { x: 40, width: 250, height: 470, fill: palette.mauveDeep, side: palette.night, cols: 4, rows: 6, lit: [5, 14] },
  { x: 268, width: 290, height: 720, fill: palette.glassDeep, side: palette.night, cols: 5, rows: 10, lit: [2, 6, 8, 12, 16, 19, 23, 27, 31, 33, 38, 41] },
  { x: 548, width: 200, height: 400, fill: palette.mauveDeep, side: palette.night, cols: 3, rows: 5, lit: [4] },
  { x: 860, width: 260, height: 560, fill: palette.glassDeep, side: palette.night, cols: 4, rows: 7, lit: [1, 10, 15] },
];

/** City blocks behind the street; the tall office is the one with its lights on. */
export const CityBlocks: React.FC<{ readonly baseY: number; readonly lit?: number }> = ({
  baseY,
  lit = 1,
}) => (
  <g>
    {BLOCKS.map((block) => {
      const pad = 26;
      const cellW = (block.width - pad * 2) / block.cols;
      const cellH = Math.min(62, (block.height - pad * 2) / block.rows);
      return (
        <g key={block.x} transform={`translate(${block.x} ${baseY - block.height})`}>
          <rect width={block.width} height={block.height} fill={block.fill} />
          <rect x={block.width - 34} width={34} height={block.height} fill={block.side} opacity={0.55} />
          <rect width={block.width} height={12} fill={palette.mauve} opacity={0.6} />
          {Array.from({ length: block.cols * block.rows }, (_, i) => {
            const col = i % block.cols;
            const row = Math.floor(i / block.cols);
            const on = block.lit.indexOf(i) >= 0;
            return (
              <rect
                key={i}
                x={pad + col * cellW + cellW * 0.16}
                y={pad + row * cellH + cellH * 0.18}
                width={cellW * 0.68}
                height={cellH * 0.64}
                rx={3}
                fill={on ? palette.creamWarm : palette.night}
                opacity={on ? 0.35 + 0.65 * lit : 0.8}
              />
            );
          })}
        </g>
      );
    })}
  </g>
);

/** Briefcase carried in a hand. Origin: top of the handle. About 150 x 140 units. */
export const Briefcase: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <path
      fillRule="evenodd"
      d="M-34 34L-34 10Q-34 0 -24 0L24 0Q34 0 34 10L34 34ZM-20 34L-20 14L20 14L20 34Z"
      fill={palette.inkDeep}
    />
    <rect x={-80} y={36} width={150} height={106} rx={14} fill={palette.inkDeep} />
    <rect x={-74} y={30} width={150} height={106} rx={14} fill={palette.frame} />
    <rect x={-74} y={30} width={150} height={30} rx={14} fill={palette.metalLight} />
    <rect x={-12} y={52} width={26} height={20} rx={5} fill={palette.copper} />
  </g>
);

/** Official portrait in a frame: an anonymous figure in a suit. 300 x 380 units, origin: centre. */
export const PortraitFrame: React.FC<Placed> = (at) => {
  const id = useId();
  const clip = safeId(id, "portrait");
  return (
    <g transform={place(at)}>
      <defs>
        <clipPath id={clip}>
          <rect x={-120} y={-160} width={240} height={320} />
        </clipPath>
      </defs>
      <rect x={-159} y={-180} width={300} height={380} rx={8} fill={palette.frameDeep} />
      <rect x={-150} y={-190} width={300} height={380} rx={8} fill={palette.frame} />
      <rect x={-130} y={-170} width={260} height={340} fill={palette.copper} />
      <rect x={-120} y={-160} width={240} height={320} fill={palette.glassDeep} />
      <g clipPath={`url(#${clip})`}>
        <rect x={-120} y={-160} width={240} height={150} fill={palette.glass} opacity={0.5} />
        <path d="M-118 160Q-118 46 0 46Q118 46 118 160Z" fill={palette.mauveDeep} />
        <polygon points="-26,46 26,46 0,128" fill={palette.porcelainLight} />
        <polygon points="-8,54 8,54 11,112 0,128 -11,112" fill={palette.accentDark} />
        <rect x={-18} y={10} width={36} height={44} fill={palette.inkLit} />
        <circle cx={-3} cy={-38} r={66} fill={palette.inkShade} />
        <circle cx={3} cy={-38} r={64} fill={palette.inkLit} />
      </g>
    </g>
  );
};

/** Name plate under the portrait: one character per cell. Origin: centre. */
export const NamePlate: React.FC<Placed & { readonly letters: string }> = ({ letters, ...at }) => {
  const cell = 52;
  const w = letters.length * cell + 36;
  return (
    <g transform={place(at)}>
      <rect x={-w / 2 - 6} y={-34} width={w} height={76} rx={16} fill={palette.creamWarm} />
      <rect x={-w / 2} y={-38} width={w} height={76} rx={16} fill={palette.panel} />
      {letters.split("").map((char, i) => (
        <text
          key={i}
          x={(i - (letters.length - 1) / 2) * cell}
          y={2}
          fontFamily={FONT.display}
          fontWeight={800}
          fontSize={46}
          textAnchor="middle"
          dominantBaseline="central"
          fill={palette.cream}
        >
          {char}
        </text>
      ))}
    </g>
  );
};

/** Price tag on a string. About 330 x 190 units, origin: centre. */
export const PriceTag: React.FC<Placed & { readonly price: string; readonly rotate?: number }> = ({
  price,
  rotate = 0,
  ...at
}) => {
  const body = "M-164 0L-104 -92L150 -92Q164 -92 164 -78L164 78Q164 92 150 92L-104 92Z";
  return (
    <g transform={`${place(at)} rotate(${rotate} -108 -460)`}>
      <rect x={-112} y={-460} width={8} height={460} fill={palette.copper} />
      <path d={body} fill={palette.porcelainDeep} transform="translate(-8 10)" />
      <path d={body} fill={palette.porcelainLight} />
      <circle cx={-108} cy={0} r={15} fill={palette.stone} />
      <text
        x={36}
        y={-4}
        fontFamily={FONT.display}
        fontWeight={900}
        fontSize={100}
        textAnchor="middle"
        dominantBaseline="central"
        fill={palette.ink}
      >
        {price}
      </text>
      <rect x={-56} y={58} width={184} height={10} rx={5} fill={palette.stone} opacity={0.6} />
    </g>
  );
};
