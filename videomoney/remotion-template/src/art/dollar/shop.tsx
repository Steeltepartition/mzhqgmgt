import React, { useId } from "react";
import { FONT, palette } from "../../theme";
import { mix, roundedPath, safeId } from "../shapes";
import { TextBars } from "../part1/primitives";

/**
 * Props of shopping: the three things that suddenly cost next to nothing
 * (phone, car, flight), price tags, the shop front with its shutter, goods
 * on a shelf, the cart, the till, and the holiday in somebody's head.
 * Pure SVG; origin at the centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const APPS = [
  palette.glassLight,
  palette.mauve,
  palette.porcelain,
  palette.glass,
  palette.stoneLight,
  palette.glassGlow,
  palette.mauve,
  palette.porcelainLight,
  palette.glass,
] as const;

/** New smartphone, screen on. 190 x 380 units. */
export const Smartphone: React.FC<Placed & { readonly rotate?: number }> = ({ rotate = 0, ...at }) => (
  <g transform={place(at, rotate)}>
    <rect x={-104} y={-180} width={190} height={380} rx={36} fill={palette.inkDeep} opacity={0.7} />
    <rect x={-95} y={-190} width={190} height={380} rx={36} fill={palette.ink} />
    <rect x={95} y={-96} width={6} height={56} rx={3} fill={palette.metalLight} />
    <rect x={-84} y={-179} width={168} height={358} rx={27} fill={palette.glassDeep} />
    <rect x={-84} y={-179} width={168} height={150} rx={27} fill={palette.glass} opacity={0.55} />
    <rect x={-30} y={-170} width={60} height={18} rx={9} fill={palette.ink} />
    {APPS.map((fill, i) => (
      <rect
        key={i}
        x={-66 + (i % 3) * 48}
        y={-118 + Math.floor(i / 3) * 56}
        width={36}
        height={36}
        rx={10}
        fill={fill}
      />
    ))}
    <rect x={-70} y={104} width={140} height={54} rx={20} fill={palette.night} opacity={0.6} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-58 + i * 44} y={113} width={36} height={36} rx={10} fill={palette.cream} opacity={0.75} />
    ))}
    <polygon points="20,-179 62,-179 -40,179 -82,179" fill={palette.cream} opacity={0.06} />
  </g>
);

/** Car in profile, facing right. Origin: the ground under its middle; about 600 x 210 units. */
export const Car: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <polygon points="-300,0 300,0 330,16 -270,16" fill={palette.inkDeep} opacity={0.45} />
    <path
      d={roundedPath([
        [-294, -38, 16],
        [-286, -112, 30],
        [-158, -130, 20],
        [-92, -204, 44],
        [108, -204, 44],
        [196, -130, 26],
        [282, -112, 34],
        [298, -38, 16],
      ])}
      fill={palette.glass}
    />
    <path
      d={roundedPath([
        [-286, -112, 30],
        [-158, -130, 20],
        [196, -130, 26],
        [282, -112, 34],
        [284, -98, 6],
        [-288, -98, 6],
      ])}
      fill={palette.glassLight}
    />
    <rect x={-262} y={-52} width={524} height={16} rx={6} fill={palette.metal} />
    <polygon points="-84,-188 -12,-188 -12,-134 -134,-134" fill={palette.night} />
    <polygon points="10,-188 98,-188 164,-134 10,-134" fill={palette.night} />
    <polygon points="-52,-188 -30,-188 -78,-134 -100,-134" fill={palette.cream} opacity={0.14} />
    <polygon points="60,-188 82,-188 110,-134 88,-134" fill={palette.cream} opacity={0.14} />
    <rect x={-3} y={-130} width={5} height={84} fill={palette.night} opacity={0.4} />
    <rect x={22} y={-116} width={36} height={8} rx={4} fill={palette.night} opacity={0.5} />
    <rect x={-120} y={-116} width={36} height={8} rx={4} fill={palette.night} opacity={0.5} />
    <rect x={254} y={-112} width={36} height={18} rx={8} fill={palette.creamWarm} />
    <rect x={-294} y={-110} width={16} height={22} rx={6} fill={palette.accentDark} />
    {[-172, 178].map((x) => (
      <g key={x} transform={`translate(${x} -46)`}>
        <circle r={62} fill={palette.frameDeep} />
        <circle r={50} fill={palette.ink} />
        <circle r={24} fill={palette.metalLight} />
        <circle r={9} fill={palette.ink} />
      </g>
    ))}
  </g>
);

/** Airliner in profile, flying to the right. About 560 x 210 units. */
export const Plane: React.FC<Placed & { readonly rotate?: number }> = ({ rotate = 0, ...at }) => (
  <g transform={place(at, rotate)}>
    <polygon points="-236,-20 -266,-112 -214,-112 -150,-34" fill={palette.glassDeep} />
    <polygon points="-232,-6 -292,-30 -262,-36 -180,-12" fill={palette.glass} />
    <path
      d={roundedPath([
        [-244, -8, 20],
        [-204, -34, 20],
        [172, -34, 34],
        [256, 0, 30],
        [172, 30, 30],
        [-184, 30, 20],
      ])}
      fill={palette.porcelainLight}
    />
    <polygon points="-196,12 214,12 172,30 -184,30" fill={palette.porcelain} />
    <rect x={-200} y={2} width={410} height={6} fill={palette.glassDeep} />
    <polygon points="188,-24 226,-10 190,-6" fill={palette.night} />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={-130 + i * 32} y={-22} width={15} height={14} rx={5} fill={palette.glassDeep} />
    ))}
    <polygon points="-34,10 60,10 -44,96 -96,96" fill={palette.porcelainDeep} />
    <rect x={-22} y={44} width={66} height={28} rx={12} fill={palette.metalLight} />
    <rect x={30} y={48} width={14} height={20} rx={6} fill={palette.ink} />
  </g>
);

/** Boarding pass. 380 x 160 units. */
export const Ticket: React.FC<Placed & { readonly rotate?: number }> = ({ rotate = 0, ...at }) => (
  <g transform={place(at, rotate)}>
    <rect x={-198} y={-70} width={380} height={160} rx={16} fill={palette.inkDeep} opacity={0.7} />
    <rect x={-190} y={-80} width={380} height={160} rx={16} fill={palette.porcelainLight} />
    <path d="M-190 -36L-190 -64Q-190 -80 -174 -80L174 -80Q190 -80 190 -64L190 -36Z" fill={palette.glassDeep} />
    <text
      x={-166}
      y={-57}
      fontFamily={FONT.display}
      fontWeight={800}
      fontSize={26}
      letterSpacing={3}
      dominantBaseline="central"
      fill={palette.cream}
    >
      БИЛЕТ
    </text>
    <polygon points="-152,22 -92,10 -68,22 -92,28" fill={palette.ink} />
    <polygon points="-118,18 -98,18 -124,50 -134,50" fill={palette.ink} />
    <polygon points="-146,20 -136,20 -150,-2 -156,-2" fill={palette.ink} />
    <TextBars x={-46} y={-14} widths={[112, 84]} height={14} gap={12} fill={palette.stone} />
    <rect x={-46} y={44} width={66} height={14} rx={7} fill={palette.porcelainDeep} />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={96} cy={-66 + i * 17} r={4} fill={palette.stone} />
    ))}
    {[0, 9, 15, 27, 34, 46, 52, 63].map((dx, i) => (
      <rect key={dx} x={112 + dx} y={-18} width={i % 3 === 0 ? 6 : 3} height={74} fill={palette.ink} />
    ))}
  </g>
);

/** Price sticker. Origin: centre; 84 units tall, as wide as its text needs. `sale` paints it in the dark accent. */
export const SaleTag: React.FC<
  Placed & { readonly text: string; readonly rotate?: number; readonly sale?: boolean }
> = ({ text, rotate = 0, sale = false, ...at }) => {
  const w = Math.max(150, text.length * 29 + 76);
  return (
    <g transform={place(at, rotate)}>
      <rect x={-w / 2 - 7} y={-33} width={w} height={84} rx={18} fill={palette.inkDeep} />
      <rect x={-w / 2} y={-42} width={w} height={84} rx={18} fill={sale ? palette.accentDark : palette.porcelainLight} />
      <circle cx={-w / 2 + 28} cy={0} r={10} fill={sale ? palette.accentNight : palette.stone} />
      <text
        x={18}
        y={3}
        fontFamily={FONT.display}
        fontWeight={900}
        fontSize={48}
        textAnchor="middle"
        dominantBaseline="central"
        fill={sale ? palette.cream : palette.ink}
      >
        {text}
      </text>
    </g>
  );
};

const BOX_TONES = [
  { front: palette.glass, top: palette.glassLight, side: palette.glassDeep },
  { front: palette.porcelain, top: palette.porcelainLight, side: palette.porcelainDeep },
  { front: palette.mauve, top: palette.wallLight, side: palette.mauveDeep },
  { front: palette.stone, top: palette.stoneLight, side: palette.metalLight },
] as const;

/** Box of goods: light lid, front, dark side and a label. Origin: base centre. */
export const ProductBox: React.FC<
  Placed & { readonly width?: number; readonly height?: number; readonly tone?: number }
> = ({ width = 150, height = 170, tone = 0, ...at }) => {
  const c = BOX_TONES[tone % BOX_TONES.length];
  const w = width;
  const h = height;
  return (
    <g transform={place(at)}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c.front} />
      <rect x={w / 2 - w * 0.16} y={-h} width={w * 0.16} height={h} fill={c.side} />
      <rect x={-w / 2} y={-h} width={w} height={h * 0.1} fill={c.top} />
      <rect x={-w * 0.36} y={-h * 0.68} width={w * 0.56} height={h * 0.34} rx={6} fill={palette.cream} opacity={0.85} />
      <TextBars x={-w * 0.3} y={-h * 0.6} widths={[w * 0.42, w * 0.3]} height={h * 0.05} gap={h * 0.05} fill={palette.stone} />
    </g>
  );
};

/** Shopping cart, handle to the left. Origin: the ground under it; about 420 x 330 units. Children are the goods in it. */
export const ShoppingCart: React.FC<Placed & { readonly children?: React.ReactNode }> = ({
  children,
  ...at
}) => (
  <g transform={place(at)}>
    <polygon points="-170,0 190,0 214,14 -146,14" fill={palette.inkDeep} opacity={0.4} />
    {children}
    <polygon points="-176,-256 176,-256 136,-74 -136,-74" fill={palette.metal} />
    {[-214, -170, -126].map((y) => (
      <rect key={y} x={-170 - (y + 256) * 0.2} y={y} width={340 + (y + 256) * 0.4} height={9} fill={palette.glassLight} />
    ))}
    {Array.from({ length: 7 }, (_, i) => {
      const t = i / 6;
      const top = -164 + t * 328;
      const bottom = -126 + t * 252;
      return (
        <polygon
          key={i}
          points={`${top - 4},-256 ${top + 4},-256 ${bottom + 4},-74 ${bottom - 4},-74`}
          fill={palette.glassLight}
        />
      );
    })}
    <rect x={-184} y={-266} width={368} height={16} rx={8} fill={palette.glassGlow} />
    <polygon points="-180,-262 -232,-318 -216,-328 -164,-266" fill={palette.metalLight} />
    <rect x={-250} y={-336} width={52} height={20} rx={10} fill={palette.frame} />
    <polygon points="-128,-74 128,-74 112,-40 -112,-40" fill={palette.metalLight} />
    {[-104, 104].map((x) => (
      <g key={x} transform={`translate(${x} -24)`}>
        <circle r={24} fill={palette.ink} />
        <circle r={9} fill={palette.metalLight} />
      </g>
    ))}
  </g>
);

export type ShopFrontProps = Placed & {
  readonly sign?: string;
  /** 0..1, light in the window and the door. */
  readonly lit?: number;
  /** 0..1, the roller shutters come down. */
  readonly shutter?: number;
};

const WINDOW = { x: -386, y: -520, width: 470, height: 400 } as const;
const DOOR = { x: 150, y: -520, width: 230, height: 520 } as const;

/** Shop front: sign, awning, a window with goods, a door, roller shutters. Origin: base centre; 860 x 800 units. */
export const ShopFront: React.FC<ShopFrontProps> = ({
  sign = "МАГАЗИН",
  lit = 1,
  shutter = 0,
  ...at
}) => {
  const id = useId();
  const glass = mix(palette.night, palette.creamWarm, 0.2 + 0.8 * lit);
  const slats = (opening: { x: number; y: number; width: number; height: number }, name: string) => {
    const clip = safeId(id, name);
    const h = opening.height * clamp01(shutter);
    return (
      <g>
        <defs>
          <clipPath id={clip}>
            <rect x={opening.x} y={opening.y} width={opening.width} height={h} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <g transform={`translate(0 ${(h - opening.height).toFixed(2)})`}>
            {Array.from({ length: Math.ceil(opening.height / 26) }, (_, i) => (
              <rect
                key={i}
                x={opening.x}
                y={opening.y + i * 26}
                width={opening.width}
                height={26}
                fill={i % 2 === 0 ? palette.metalLight : palette.frame}
              />
            ))}
          </g>
        </g>
        {h > 4 ? (
          <rect x={opening.x - 6} y={opening.y + h - 10} width={opening.width + 12} height={16} rx={6} fill={palette.metal} />
        ) : null}
      </g>
    );
  };
  return (
    <g transform={place(at)}>
      <rect x={-430} y={-800} width={860} height={800} fill={palette.mauveDeep} />
      <rect x={386} y={-800} width={44} height={800} fill={palette.night} opacity={0.55} />
      <rect x={-446} y={-816} width={892} height={22} fill={palette.mauve} />
      {/* sign */}
      <rect x={-318} y={-766} width={620} height={112} rx={22} fill={palette.creamWarm} />
      <rect x={-310} y={-776} width={620} height={112} rx={22} fill={palette.panel} />
      <text
        x={0}
        y={-718}
        fontFamily={FONT.display}
        fontWeight={800}
        fontSize={64}
        letterSpacing={6}
        textAnchor="middle"
        dominantBaseline="central"
        fill={palette.cream}
      >
        {sign}
      </text>
      {/* window with goods on two shelves */}
      <rect x={WINDOW.x - 14} y={WINDOW.y - 14} width={WINDOW.width + 28} height={WINDOW.height + 28} fill={palette.metal} />
      <rect {...WINDOW} fill={glass} />
      {[-340, -150].map((y, row) => (
        <g key={y}>
          {[0, 1, 2, 3].map((i) => (
            <ProductBox
              key={i}
              x={WINDOW.x + 70 + i * 110}
              y={y}
              width={78 - ((i + row) % 2) * 14}
              height={96 + ((i * 3 + row) % 3) * 22}
              tone={i + row}
            />
          ))}
          <rect x={WINDOW.x} y={y} width={WINDOW.width} height={12} fill={palette.frame} />
        </g>
      ))}
      <polygon
        points={`${WINDOW.x + 250},${WINDOW.y} ${WINDOW.x + 350},${WINDOW.y} ${WINDOW.x + 150},${WINDOW.y + WINDOW.height} ${WINDOW.x + 50},${WINDOW.y + WINDOW.height}`}
        fill={palette.cream}
        opacity={0.1}
      />
      {/* door */}
      <rect x={DOOR.x - 14} y={DOOR.y - 14} width={DOOR.width + 28} height={DOOR.height + 14} fill={palette.metal} />
      <rect {...DOOR} fill={palette.frame} />
      <rect x={DOOR.x + 24} y={DOOR.y + 26} width={DOOR.width - 48} height={300} rx={8} fill={glass} />
      <rect x={DOOR.x + DOOR.width - 46} y={DOOR.y + 250} width={14} height={90} rx={7} fill={palette.rim} />
      {slats(WINDOW, "shutter-window")}
      {slats(DOOR, "shutter-door")}
      {/* awning */}
      {Array.from({ length: 9 }, (_, i) => {
        const x0 = -414 + i * 92;
        return (
          <polygon
            key={i}
            points={`${x0 + 6},-640 ${x0 + 92 + 6 - (i === 8 ? 12 : 0)},-640 ${x0 + 92},-556 ${x0},-556`}
            fill={i % 2 === 0 ? palette.porcelainLight : palette.glassDeep}
          />
        );
      })}
      <rect x={-414} y={-556} width={828} height={12} fill={palette.night} opacity={0.4} />
      <rect x={-430} y={-14} width={860} height={14} fill={palette.night} opacity={0.5} />
    </g>
  );
};

/** Till on a counter: body, keys and a display on a stalk. Origin: base centre; about 280 x 270 units. */
export const CashRegister: React.FC<Placed & { readonly value: string }> = ({ value, ...at }) => (
  <g transform={place(at)}>
    <rect x={-10} y={-218} width={20} height={70} fill={palette.metal} />
    <rect x={-104} y={-270} width={200} height={72} rx={12} fill={palette.inkDeep} />
    <rect x={-98} y={-276} width={200} height={72} rx={12} fill={palette.panel} />
    <text
      x={86}
      y={-238}
      fontFamily={FONT.digits}
      fontWeight={700}
      fontSize={42}
      textAnchor="end"
      dominantBaseline="central"
      fill={palette.cream}
    >
      {value}
    </text>
    <path d={roundedPath([[-140, 0], [-140, -70, 14], [-110, -150, 20], [110, -150, 20], [140, -70, 14], [140, 0]])} fill={palette.frame} />
    <polygon points="-140,-70 140,-70 140,-58 -140,-58" fill={palette.frameDeep} />
    {Array.from({ length: 12 }, (_, i) => (
      <rect
        key={i}
        x={-86 + (i % 4) * 46}
        y={-136 + Math.floor(i / 4) * 22}
        width={36}
        height={15}
        rx={5}
        fill={i === 11 ? palette.accentDark : palette.porcelain}
      />
    ))}
    <rect x={-112} y={-44} width={224} height={34} rx={6} fill={palette.frameShade} />
    <rect x={-22} y={-32} width={44} height={10} rx={5} fill={palette.rim} />
  </g>
);

/** The holiday abroad as a picture in a thought: sun, sea, an island with a palm. About 250 x 200 units. */
export const PalmIsland: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <circle cx={72} cy={-54} r={36} fill={palette.creamWarm} />
    <rect x={-124} y={34} width={248} height={56} rx={14} fill={palette.glassDeep} />
    <rect x={-96} y={56} width={70} height={8} rx={4} fill={palette.glassLight} />
    <rect x={30} y={68} width={64} height={8} rx={4} fill={palette.glassLight} />
    <ellipse cx={-24} cy={38} rx={92} ry={24} fill={palette.porcelain} />
    <ellipse cx={-36} cy={32} rx={62} ry={12} fill={palette.porcelainLight} />
    <polygon points="-40,34 -24,34 0,-58 -12,-62" fill={palette.frame} />
    <polygon points="-6,-62 62,-92 96,-56 46,-68" fill={palette.glass} />
    <polygon points="-6,-62 -78,-88 -108,-50 -58,-66" fill={palette.glass} />
    <polygon points="-6,-62 38,-116 78,-112 30,-88" fill={palette.glassLight} />
    <polygon points="-6,-62 -50,-112 -88,-104 -42,-84" fill={palette.glassLight} />
    <polygon points="-6,-62 6,-122 30,-126 12,-86" fill={palette.glassDeep} />
  </g>
);

const lens = (cx: number): string =>
  [33, 26]
    .map((r) => `M${cx - r} -6a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`)
    .join("");

/** Round glasses. Same origin and units as <Character>: head centre, head radius 100. */
export const Glasses: React.FC<Placed> = (at) => (
  <g transform={place(at)} fill={palette.frameDeep}>
    <path fillRule="evenodd" d={lens(-42.5)} />
    <path fillRule="evenodd" d={lens(42.5)} />
    <rect x={-11} y={-11} width={22} height={7} rx={3} />
    <rect x={-100} y={-12} width={26} height={7} rx={3} />
    <rect x={74} y={-12} width={26} height={7} rx={3} />
  </g>
);
