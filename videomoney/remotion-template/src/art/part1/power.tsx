import React from "react";
import { FONT, palette } from "../../theme";
import { roundedPath } from "../shapes";
import { Check, Glyph, Star, TextBars } from "./primitives";

/**
 * Props of power and procedure: doors, the leader's chair and desk, papers,
 * the Constitution, ballot box, calendar, scales and the icons of the three
 * groups. Pure SVG; origin at the base centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

export type DoorsProps = Placed & {
  /** Opening between the two leaves, px. 0 = shut. */
  readonly gap: number;
};

/** Tall double doors with warm light behind them. 660 x 880 units. */
export const Doors: React.FC<DoorsProps> = ({ gap, ...at }) => {
  const half = 260;
  const leaf = half - gap / 2;
  const open = Math.min(1, gap / 120);
  const panel = (x: number, w: number) => (
    <>
      <rect x={x + 30} y={-770} width={Math.max(0, w - 60)} height={330} rx={10} fill={palette.frameShade} />
      <rect x={x + 30} y={-390} width={Math.max(0, w - 60)} height={330} rx={10} fill={palette.frameShade} />
    </>
  );
  return (
    <g transform={place(at)}>
      {/* light that escapes onto the floor */}
      <polygon
        points={`${-gap / 2},0 ${gap / 2},0 ${gap / 2 + 110 * open},214 ${-gap / 2 - 110 * open},214`}
        fill={palette.creamWarm}
        opacity={0.26 * open}
      />
      <rect x={-330} y={-880} width={660} height={44} rx={8} fill={palette.frameDeep} />
      <rect x={-300} y={-840} width={600} height={840} fill={palette.metalLight} />
      <rect x={-half} y={-812} width={half * 2} height={812} fill={palette.creamWarm} />
      <g>
        <rect x={-half} y={-812} width={leaf} height={812} fill={palette.frame} />
        {panel(-half, leaf)}
        <rect x={-half + leaf - 7} y={-812} width={7} height={812} fill={palette.copper} opacity={0.35 + 0.65 * open} />
        <rect x={-half + leaf - 44} y={-440} width={14} height={74} rx={7} fill={palette.copper} />
      </g>
      <g>
        <rect x={half - leaf} y={-812} width={leaf} height={812} fill={palette.frame} />
        {panel(half - leaf, leaf)}
        <rect x={half - leaf} y={-812} width={7} height={812} fill={palette.copper} opacity={0.35 + 0.65 * open} />
        <rect x={half - leaf + 30} y={-440} width={14} height={74} rx={7} fill={palette.copper} />
      </g>
      {/* the line of light under shut doors */}
      <rect x={-half} y={-7} width={half * 2} height={7} fill={palette.creamWarm} opacity={0.85} />
    </g>
  );
};

/** High-backed leader's chair, front view. 340 x 540 units. */
export const Chair: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <path
      d={roundedPath([
        [-128, -534, 46],
        [116, -534, 46],
        [128, -180, 10],
        [-140, -180, 10],
      ])}
      fill={palette.frameDeep}
    />
    <path
      d={roundedPath([
        [-120, -540, 46],
        [124, -540, 46],
        [136, -186, 10],
        [-132, -186, 10],
      ])}
      fill={palette.frame}
    />
    <path
      d={roundedPath([
        [-86, -500, 30],
        [90, -500, 30],
        [100, -226, 8],
        [-96, -226, 8],
      ])}
      fill={palette.mauveDeep}
    />
    <rect x={-176} y={-262} width={58} height={36} rx={12} fill={palette.frameDeep} />
    <rect x={122} y={-262} width={58} height={36} rx={12} fill={palette.frameDeep} />
    <rect x={-162} y={-228} width={22} height={70} fill={palette.frame} />
    <rect x={144} y={-228} width={22} height={70} fill={palette.frame} />
    <rect x={-146} y={-196} width={296} height={22} rx={10} fill={palette.mauveDeep} />
    <rect x={-146} y={-180} width={296} height={48} rx={12} fill={palette.frameShade} />
    <rect x={-13} y={-134} width={30} height={92} fill={palette.metal} />
    <polygon points="-122,0 -100,-24 2,-54 104,-24 126,0 98,0 2,-30 -94,0" fill={palette.metal} />
  </g>
);

/** Office desk, front view. Origin: centre of the top edge. */
export const Desk: React.FC<
  Placed & { readonly width?: number; readonly height?: number }
> = ({ width = 760, height = 250, ...at }) => (
  <g transform={place(at)}>
    <rect x={-width / 2 + 18} y={22} width={width - 36} height={height - 22} fill={palette.frame} />
    <polygon
      points={`${width / 2 - 18},22 ${width / 2 + 14},22 ${width / 2 + 14},${height} ${width / 2 - 18},${height}`}
      fill={palette.frameDeep}
    />
    <rect
      x={-width / 2 + 62}
      y={62}
      width={width - 160}
      height={height - 62}
      fill={palette.frameShade}
    />
    <rect x={-width / 2 - 14} y={-2} width={width + 34} height={30} rx={6} fill={palette.frameDeep} />
    <rect x={-width / 2 - 8} y={-8} width={width + 28} height={28} rx={6} fill={palette.porcelainDeep} />
  </g>
);

export type SheetProps = Placed & {
  readonly width?: number;
  readonly height?: number;
  readonly rotate?: number;
  readonly title?: string;
  /** Round seal at the bottom left. */
  readonly seal?: boolean;
  /** Empty signature line with a question mark. */
  readonly unsigned?: boolean;
};

/** Official paper: sheet with a folded corner, a title, text bars and a seal. Origin: centre. */
export const Sheet: React.FC<SheetProps> = ({
  width = 230,
  height = 300,
  rotate = 0,
  title,
  seal = true,
  unsigned = false,
  ...at
}) => {
  const w = width;
  const h = height;
  const fold = w * 0.2;
  return (
    <g transform={place(at, rotate)}>
      <rect x={-w / 2 - 9} y={-h / 2 + 11} width={w} height={h} rx={10} fill={palette.porcelainDeep} />
      <path
        d={`M${-w / 2 + 10} ${-h / 2}L${w / 2 - fold} ${-h / 2}L${w / 2} ${-h / 2 + fold}L${w / 2} ${h / 2 - 10}Q${w / 2} ${h / 2} ${w / 2 - 10} ${h / 2}L${-w / 2 + 10} ${h / 2}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 10}L${-w / 2} ${-h / 2 + 10}Q${-w / 2} ${-h / 2} ${-w / 2 + 10} ${-h / 2}Z`}
        fill={palette.porcelainLight}
      />
      <polygon
        points={`${w / 2 - fold},${-h / 2} ${w / 2},${-h / 2 + fold} ${w / 2 - fold},${-h / 2 + fold}`}
        fill={palette.porcelain}
      />
      {title ? (
        <text
          x={-w / 2 + w * 0.11}
          y={-h / 2 + h * 0.17}
          fontFamily={FONT.display}
          fontWeight={800}
          fontSize={Math.min(w * 0.135, (w * 0.9) / title.length)}
          letterSpacing={w * 0.004}
          dominantBaseline="central"
          fill={palette.ink}
        >
          {title}
        </text>
      ) : null}
      <TextBars
        x={-w / 2 + w * 0.11}
        y={-h / 2 + h * (title ? 0.3 : 0.16)}
        widths={[w * 0.74, w * 0.78, w * 0.6, w * 0.7]}
        height={h * 0.04}
        gap={h * 0.05}
        fill={palette.stone}
        opacity={0.8}
      />
      {seal ? (
        <g transform={`translate(${-w / 2 + w * 0.27} ${h / 2 - h * 0.17})`}>
          <circle r={w * 0.14} fill={palette.accentDark} />
          <circle r={w * 0.095} fill={palette.porcelainLight} />
          <Star x={0} y={0} r={w * 0.07} fill={palette.accentDark} />
        </g>
      ) : null}
      {unsigned ? (
        <>
          <rect x={w * 0.02} y={h / 2 - h * 0.13} width={w * 0.38} height={h * 0.025} rx={3} fill={palette.stone} />
          <Glyph x={w * 0.21} y={h / 2 - h * 0.22} size={h * 0.2} text="?" fill={palette.accentDark} shadow="none" />
        </>
      ) : null}
    </g>
  );
};

/** The Constitution: dark red hardback with a gold crest. 250 x 330 units, origin: centre. */
export const Book: React.FC<Placed & { readonly rotate?: number }> = ({ rotate = 0, ...at }) => (
  <g transform={place(at, rotate)}>
    <rect x={-133} y={-155} width={250} height={330} rx={10} fill={palette.inkDeep} />
    <rect x={-113} y={-158} width={242} height={330} rx={6} fill={palette.porcelainLight} />
    <rect x={-125} y={-165} width={242} height={326} rx={8} fill={palette.accentDeep} />
    <rect x={-125} y={-165} width={28} height={326} rx={8} fill={palette.accentNight} />
    {/* crest: two heads, wings, shield */}
    <g transform="translate(10 -62)" fill={palette.rim}>
      <polygon points="-10,-26 -70,-52 -54,-4 -12,6" />
      <polygon points="10,-26 70,-52 54,-4 12,6" />
      <circle cx={-17} cy={-48} r={12} />
      <circle cx={17} cy={-48} r={12} />
      <rect x={-9} y={-76} width={18} height={14} rx={3} />
      <path d="M-24 -30L24 -30L24 4Q24 32 0 44Q-24 32 -24 4Z" />
      <path d="M-13 -19L13 -19L13 3Q13 20 0 28Q-13 20 -13 3Z" fill={palette.accentDeep} />
    </g>
    <text
      x={10}
      y={50}
      fontFamily={FONT.display}
      fontWeight={800}
      fontSize={25}
      letterSpacing={1}
      textAnchor="middle"
      dominantBaseline="central"
      fill={palette.rim}
    >
      КОНСТИТУЦИЯ
    </text>
    <rect x={-52} y={80} width={124} height={8} rx={4} fill={palette.rim} opacity={0.7} />
    <rect x={-30} y={98} width={80} height={8} rx={4} fill={palette.rim} opacity={0.7} />
  </g>
);

/** Hourglass, sand runs with p = 0..1. 110 x 180 units, origin: centre. */
export const Hourglass: React.FC<Placed & { readonly p: number }> = ({ p, ...at }) => {
  const top = 46 * (1 - p);
  const pile = 14 + 34 * p;
  return (
    <g transform={place(at)}>
      <rect x={-56} y={-82} width={104} height={18} rx={6} fill={palette.inkDeep} />
      <rect x={-56} y={74} width={104} height={18} rx={6} fill={palette.inkDeep} />
      <polygon points="-40,-72 40,-72 7,0 40,72 -40,72 -7,0" fill={palette.glassGlow} />
      <polygon points={`${-7 - top * 0.66},${-top - 4} ${7 + top * 0.66},${-top - 4} 5,-2 -5,-2`} fill={palette.creamWarm} />
      <rect x={-2.5} y={-2} width={5} height={74 - pile} fill={palette.creamWarm} />
      <polygon points={`-36,72 36,72 0,${72 - pile}`} fill={palette.creamWarm} />
      <rect x={-52} y={-90} width={104} height={18} rx={6} fill={palette.frame} />
      <rect x={-52} y={72} width={104} height={18} rx={6} fill={palette.frame} />
    </g>
  );
};

/** Dashed arrow that grows from left to right with p = 0..1. Origin: its tail. */
export const DashArrow: React.FC<
  Placed & { readonly length: number; readonly p: number; readonly fill?: string }
> = ({ length, p, fill = palette.cream, ...at }) => {
  const dash = 34;
  const gap = 18;
  const reach = (length - 46) * p;
  const count = Math.floor(reach / (dash + gap));
  return (
    <g transform={place(at)} opacity={Math.min(1, p * 6)}>
      {Array.from({ length: count + 1 }, (_, i) => {
        const x = i * (dash + gap);
        const w = Math.min(dash, reach - x);
        return w > 2 ? <rect key={i} x={x} y={-8} width={w} height={16} rx={8} fill={fill} /> : null;
      })}
      <polygon points={`${reach + 2},-30 ${reach + 46},0 ${reach + 2},30`} fill={fill} />
    </g>
  );
};

/** Ballot box: three planes and a slot in the lid. 300 x 290 units. */
export const BallotBox: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <polygon points="-140,-250 110,-250 150,-286 -100,-286" fill={palette.porcelainLight} />
    <polygon points="110,-250 150,-286 150,-30 110,0" fill={palette.porcelainDeep} />
    <rect x={-140} y={-250} width={250} height={250} fill={palette.porcelain} />
    <polygon points="-72,-262 58,-262 72,-274 -58,-274" fill={palette.ink} />
    <rect x={-66} y={-176} width={102} height={102} rx={16} fill={palette.glassDeep} />
    <Check x={-15} y={-125} size={74} />
  </g>
);

/** Ballot paper with a ticked box. 120 x 150 units, origin: centre. */
export const Ballot: React.FC<Placed & { readonly rotate?: number }> = ({ rotate = 0, ...at }) => (
  <g transform={place(at, rotate)}>
    <rect x={-66} y={-68} width={120} height={150} rx={8} fill={palette.porcelainDeep} />
    <rect x={-60} y={-75} width={120} height={150} rx={8} fill={palette.cream} />
    <rect x={-42} y={-55} width={34} height={34} rx={6} fill={palette.glassDeep} />
    <Check x={-25} y={-38} size={26} />
    <TextBars x={4} y={-50} widths={[40, 30]} height={8} gap={8} fill={palette.stone} />
    <TextBars x={-42} y={-4} widths={[84, 84, 60]} height={8} gap={10} fill={palette.stone} opacity={0.7} />
  </g>
);

/** Tear-off calendar leaf with a big numeral. 200 x 236 units, origin: centre. */
export const CalendarLeaf: React.FC<
  Placed & {
    readonly numeral: string;
    readonly rotate?: number;
    readonly band?: string;
    readonly label?: string;
  }
> = ({ numeral, rotate = 0, band = palette.glassDeep, label = "МЕСЯЦ", ...at }) => (
  <g transform={place(at, rotate)}>
    <rect x={-108} y={-108} width={200} height={236} rx={20} fill={palette.inkDeep} />
    <rect x={-100} y={-118} width={200} height={236} rx={20} fill={palette.porcelainLight} />
    <path d="M-100 -52L-100 -98Q-100 -118 -80 -118L80 -118Q100 -118 100 -98L100 -52Z" fill={band} />
    <rect x={-58} y={-134} width={14} height={36} rx={7} fill={palette.metal} />
    <rect x={44} y={-134} width={14} height={36} rx={7} fill={palette.metal} />
    <text
      x={0}
      y={-83}
      fontFamily={FONT.display}
      fontWeight={700}
      fontSize={27}
      letterSpacing={3}
      textAnchor="middle"
      dominantBaseline="central"
      fill={palette.cream}
    >
      {label}
    </text>
    <text
      x={0}
      y={38}
      fontFamily={FONT.display}
      fontWeight={900}
      fontSize={138}
      textAnchor="middle"
      dominantBaseline="central"
      fill={palette.ink}
    >
      {numeral}
    </text>
  </g>
);

/** "Is not equal": three filled bars with the hard offset shadow. Origin: centre. */
export const NotEqual: React.FC<Placed> = (at) => {
  const bars = (fill: string) => (
    <g fill={fill}>
      <rect x={-84} y={-52} width={168} height={38} rx={10} />
      <rect x={-84} y={14} width={168} height={38} rx={10} />
      <rect x={-19} y={-104} width={38} height={208} rx={10} transform="rotate(28)" />
    </g>
  );
  return (
    <g transform={place(at)}>
      <g transform="translate(-9 11)">{bars(palette.ink)}</g>
      {bars(palette.cream)}
    </g>
  );
};

/** Security forces: shield with a star. About 120 x 140 units, origin: centre. */
export const ShieldIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <path d="M-58 -62L50 -62L50 8Q50 56 -4 78Q-58 56 -58 8Z" fill={palette.inkDeep} />
    <path d="M-54 -68L54 -68L54 2Q54 50 0 72Q-54 50 -54 2Z" fill={palette.glassLight} />
    <path d="M0 -68L54 -68L54 2Q54 50 0 72Z" fill={palette.glass} />
    <Star x={0} y={-6} r={34} fill={palette.cream} />
  </g>
);

/** State apparatus: building with columns and a flag. About 170 x 150 units, origin: centre. */
export const GovIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <rect x={-3} y={-92} width={6} height={36} fill={palette.copper} />
    <polygon points="3,-92 34,-88 34,-70 3,-74" fill={palette.accentDark} />
    <polygon points="-78,-26 0,-62 78,-26" fill={palette.porcelainLight} />
    <rect x={-78} y={-26} width={156} height={14} fill={palette.porcelainDeep} />
    {[-62, -26, 10, 46].map((x) => (
      <rect key={x} x={x} y={-12} width={17} height={56} fill={palette.porcelainLight} />
    ))}
    <rect x={-62} y={-12} width={125} height={56} fill={palette.stone} opacity={0.35} />
    {[-62, -26, 10, 46].map((x) => (
      <rect key={`c${x}`} x={x} y={-12} width={17} height={56} fill={palette.porcelainLight} />
    ))}
    <rect x={-84} y={44} width={168} height={13} fill={palette.porcelain} />
    <rect x={-92} y={57} width={184} height={13} fill={palette.porcelainDeep} />
  </g>
);

/** Regions: a map cut into territories, with three pins. About 180 x 120 units, origin: centre. */
export const MapIcon: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <g transform="translate(-5 7)" fill={palette.inkDeep}>
      <polygon points="-88,-6 -70,-34 -46,-24 -30,-44 -8,-36 12,-52 38,-42 62,-50 88,-30 80,-8 90,8 68,12 58,34 40,22 24,38 2,28 -18,40 -38,26 -58,34 -74,16" />
    </g>
    <polygon points="-88,-6 -70,-34 -46,-24 -30,-44 -24,-10 -30,22 -38,26 -58,34 -74,16" fill={palette.glassLight} />
    <polygon points="-30,-44 -8,-36 12,-52 26,-12 24,38 2,28 -18,40 -38,26 -30,22 -24,-10" fill={palette.glassGlow} />
    <polygon points="12,-52 38,-42 62,-50 88,-30 80,-8 90,8 68,12 58,34 40,22 24,38 26,-12" fill={palette.glass} />
    {[
      [-54, -2],
      [0, -6],
      [56, -14],
    ].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M0 22L-12 2A14 14 0 1 1 12 2Z" fill={palette.cream} />
        <circle cy={-6} r={5} fill={palette.ink} />
      </g>
    ))}
  </g>
);

/** Round dark badge with the lit edge of the timer panel; holds an icon. Origin: centre. */
export const Badge: React.FC<
  Placed & { readonly r?: number; readonly fill?: string; readonly children?: React.ReactNode }
> = ({ r = 84, fill = palette.panel, children, ...at }) => (
  <g transform={place(at)}>
    <circle cx={-6} cy={5} r={r} fill={palette.creamWarm} />
    <circle r={r} fill={fill} />
    {children}
  </g>
);

/** Gold key. About 220 x 90 units, origin: centre, bow on the left. */
export const Key: React.FC<Placed & { readonly rotate?: number }> = ({ rotate = 0, ...at }) => {
  const shape = (fill: string) => (
    <g fill={fill}>
      <path
        fillRule="evenodd"
        d="M-66 -42A42 42 0 1 0 -66 42A42 42 0 1 0 -66 -42ZM-66 -17A17 17 0 1 1 -66 17A17 17 0 1 1 -66 -17Z"
      />
      <rect x={-28} y={-10} width={136} height={20} rx={6} />
      <rect x={62} y={6} width={16} height={30} rx={4} />
      <rect x={90} y={6} width={16} height={22} rx={4} />
    </g>
  );
  return (
    <g transform={place(at, rotate)}>
      <g transform="translate(-6 7)">{shape(palette.frameDeep)}</g>
      {shape(palette.rim)}
    </g>
  );
};

/** Forearm reaching in from a side of the frame. Origin: the wrist; the hand points to +x. */
export const Forearm: React.FC<
  Placed & { readonly sleeve: string; readonly flip?: boolean; readonly length?: number; readonly open?: boolean }
> = ({ sleeve, flip = false, length = 520, open = false, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
    <polygon points={`${-length},-52 -26,-40 -26,40 ${-length},64`} fill={sleeve} />
    <rect x={-30} y={-42} width={30} height={84} rx={6} fill={palette.porcelainLight} />
    <path
      d={
        open
          ? roundedPath([
              [0, -30],
              [58, -34, 14],
              [128, -22, 12],
              [130, -4, 8],
              [70, 4, 8],
              [112, 26, 10],
              [102, 42, 10],
              [40, 40, 14],
              [0, 30],
            ])
          : roundedPath([
              [0, -30],
              [62, -36, 16],
              [104, -18, 16],
              [106, 18, 16],
              [62, 38, 16],
              [0, 30],
            ])
      }
      fill={palette.ink}
    />
  </g>
);

export type BalanceProps = Placed & {
  /** Beam angle in degrees; positive lowers the right pan. */
  readonly angle: number;
  readonly left?: React.ReactNode;
  readonly right?: React.ReactNode;
};

/** Balance scale. Origin: base centre; the pivot is 600 units above it, pans hang 330 either side. */
export const Balance: React.FC<BalanceProps> = ({ angle, left, right, ...at }) => {
  const arm = 330;
  const rad = (angle * Math.PI) / 180;
  const pan = (side: -1 | 1, content: React.ReactNode) => {
    const x = side * arm * Math.cos(rad);
    const y = -600 + side * arm * Math.sin(rad);
    return (
      <g transform={`translate(${x} ${y})`}>
        <polygon points="-4,0 4,0 -112,170 -124,170" fill={palette.metalLight} />
        <polygon points="-4,0 4,0 124,170 112,170" fill={palette.metalLight} />
        <g transform="translate(0 170)">{content}</g>
        <path d="M-136 170L128 170Q120 216 -4 220Q-128 216 -136 170Z" fill={palette.frameDeep} />
        <path d="M-132 164L132 164Q124 210 0 214Q-124 210 -132 164Z" fill={palette.copper} />
      </g>
    );
  };
  return (
    <g transform={place(at)}>
      <polygon points="-150,0 150,0 96,-40 -96,-40" fill={palette.metal} />
      <polygon points="-96,-40 96,-40 70,-58 -70,-58" fill={palette.metalLight} />
      <rect x={-15} y={-610} width={30} height={556} fill={palette.metal} />
      <rect x={-15} y={-610} width={11} height={556} fill={palette.metalLight} />
      <g transform={`translate(0 -600) rotate(${angle})`}>
        <rect x={-arm - 16} y={-13} width={arm * 2 + 32} height={26} rx={13} fill={palette.frameDeep} />
        <rect x={-arm - 16} y={-17} width={arm * 2 + 32} height={24} rx={12} fill={palette.copper} />
      </g>
      {pan(-1, left)}
      {pan(1, right)}
      <circle cx={0} cy={-600} r={26} fill={palette.frameDeep} />
      <circle cx={2} cy={-603} r={22} fill={palette.rim} />
    </g>
  );
};

/** Iron weight that carries a small icon. Origin: base centre. 110 x 120 units. */
export const Weight: React.FC<Placed & { readonly children?: React.ReactNode }> = ({ children, ...at }) => (
  <g transform={place(at)}>
    <rect x={-17} y={-122} width={34} height={30} rx={10} fill={palette.metalLight} />
    <polygon points="-40,-98 40,-98 56,0 -56,0" fill={palette.metal} />
    <polygon points="-40,-98 -14,-98 -24,0 -56,0" fill={palette.metalLight} />
    <g transform="translate(4 -46)">{children}</g>
  </g>
);
