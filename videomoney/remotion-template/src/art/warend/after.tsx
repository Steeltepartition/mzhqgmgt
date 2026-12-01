import React, { useId } from "react";
import { FONT, palette } from "../../theme";
import { mix, roundedPath, safeId } from "../shapes";
import { Plate } from "../part1/primitives";

/**
 * Props of the return home: the kit bag and what may be in it, the open door
 * of a flat, the bare bulb, the entrance of a panel house, pay, the knife,
 * the television and the shelf with a keepsake. Pure SVG; origin at the base
 * centre unless stated otherwise.
 */

type Placed = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
};

const place = ({ x, y, scale = 1 }: Placed, rotate = 0) =>
  `translate(${x} ${y}) scale(${scale})${rotate ? ` rotate(${rotate})` : ""}`;

const f = (n: number) => Number(n.toFixed(2));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Soldier's kit bag. 240 x 170 units; the top of the handle is 168 above the base.
 * `xray` 0..1 darkens the body and shows the children: what is inside.
 */
export const DuffelBag: React.FC<
  Placed & {
    readonly rotate?: number;
    readonly xray?: number;
    readonly children?: React.ReactNode;
  }
> = ({ rotate = 0, xray = 0, children, ...at }) => (
  <g transform={place(at, rotate)}>
    <rect x={-128} y={-112} width={240} height={120} rx={46} fill={palette.inkDeep} opacity={0.6} />
    <path
      d="M-52 -116Q-52 -168 0 -168Q52 -168 52 -116L36 -116Q36 -152 0 -152Q-36 -152 -36 -116Z"
      fill={palette.metal}
    />
    <rect x={-120} y={-120} width={240} height={120} rx={46} fill={palette.stone} />
    <rect x={-100} y={-120} width={200} height={24} rx={12} fill={palette.stoneLight} />
    <rect x={-70} y={-120} width={22} height={120} fill={palette.metalLight} />
    <rect x={48} y={-120} width={22} height={120} fill={palette.metalLight} />
    <rect x={-40} y={-80} width={80} height={7} rx={3} fill={palette.metal} />
    <g opacity={xray}>
      <rect x={-112} y={-112} width={224} height={104} rx={40} fill={palette.panel} opacity={0.94} />
      {children}
    </g>
  </g>
);

type Silhouette = Placed & { readonly rotate?: number; readonly fill?: string };

/** Pistol, muzzle to the right. Origin: centre; about 190 x 130 units. */
export const Pistol: React.FC<Silhouette> = ({ rotate = 0, fill = palette.ink, ...at }) => (
  <g transform={place(at, rotate)} fill={fill}>
    <rect x={-92} y={-52} width={186} height={38} rx={7} />
    <polygon points="-78,-16 -22,-16 -40,66 -96,66" />
    <path
      fillRule="evenodd"
      d="M-24 -16L28 -16L28 8Q28 26 10 26L-24 26ZM-14 -8L-14 16L10 16Q18 16 18 8L18 -8Z"
    />
  </g>
);

/** Hand grenade. Origin: centre; about 110 x 140 units. */
export const Grenade: React.FC<Silhouette> = ({ rotate = 0, fill = palette.ink, ...at }) => (
  <g transform={place(at, rotate)} fill={fill}>
    <ellipse cx={0} cy={16} rx={40} ry={50} />
    <rect x={-17} y={-52} width={34} height={22} rx={5} />
    <polygon points="-17,-58 40,-58 50,-8 40,-6 30,-46 -17,-46" />
    <path
      fillRule="evenodd"
      d="M-34 -78A17 17 0 1 0 -34 -44A17 17 0 1 0 -34 -78ZM-34 -70A9 9 0 1 1 -34 -52A9 9 0 1 1 -34 -70Z"
    />
  </g>
);

/** Magazine. Origin: centre; about 60 x 130 units. */
export const Magazine: React.FC<Silhouette> = ({ rotate = 0, fill = palette.ink, ...at }) => (
  <g transform={place(at, rotate)} fill={fill}>
    <path
      d={roundedPath([
        [-26, -62, 5],
        [18, -62, 5],
        [32, 62, 7],
        [-12, 62, 7],
      ])}
    />
  </g>
);

/**
 * Door of a flat seen from the landing, opening onto a lit room. 440 x 880 units,
 * origin: threshold centre. Children stand inside the room, in front of the light.
 */
export const Doorway: React.FC<
  Placed & {
    /** 0 = shut, 1 = wide open. */
    readonly open?: number;
    readonly children?: React.ReactNode;
  }
> = ({ open = 1, children, ...at }) => {
  const id = useId();
  const clip = safeId(id, "doorway");
  const leaf = 380 * (1 - open * 0.86);
  return (
    <g transform={place(at)}>
      <defs>
        <clipPath id={clip}>
          <rect x={-190} y={-852} width={380} height={852} />
        </clipPath>
      </defs>
      <rect x={-228} y={-872} width={440} height={880} fill={palette.inkDeep} opacity={0.6} />
      <rect x={-220} y={-880} width={440} height={880} fill={palette.frameDeep} />
      <rect x={-190} y={-852} width={380} height={852} fill={palette.creamWarm} />
      <polygon points="-190,-852 -60,-852 -120,0 -190,0" fill={palette.rim} opacity={0.3} />
      <rect x={-190} y={-110} width={380} height={110} fill={palette.rim} opacity={0.28} />
      <g clipPath={`url(#${clip})`}>
        {children}
        <rect x={190 - leaf} y={-852} width={leaf} height={852} fill={palette.frame} />
        {leaf > 150 ? (
          <g fill={palette.frameShade}>
            <rect x={190 - leaf + 34} y={-806} width={leaf - 68} height={300} rx={10} />
            <rect x={190 - leaf + 34} y={-390} width={leaf - 68} height={330} rx={10} />
          </g>
        ) : (
          <rect x={190 - leaf} y={-852} width={leaf * 0.4} height={852} fill={palette.frameShade} />
        )}
      </g>
      <polygon points="-190,6 190,6 330,150 -250,150" fill={palette.creamWarm} opacity={0.14 * open} />
      <polygon points="-170,6 170,6 206,54 -206,54" fill={palette.mauveDeep} />
      <polygon points="-170,6 170,6 176,16 -176,16" fill={palette.mauve} />
    </g>
  );
};

/** Bare bulb on a cord. Origin: where the cord leaves the ceiling. */
export const Bulb: React.FC<
  Placed & {
    readonly on?: number;
    readonly length?: number;
    /** How far below the bulb the cone of light reaches, and how wide it gets. */
    readonly reach?: number;
    readonly spread?: number;
  }
> = ({ on = 1, length = 300, reach = 760, spread = 430, ...at }) => (
  <g transform={place(at)}>
    <polygon
      points={`-34,${length + 20} 34,${length + 20} ${spread},${length + reach} ${-spread},${length + reach}`}
      fill={palette.cream}
      opacity={0.09 * on}
    />
    <circle cx={0} cy={length + 26} r={150} fill={palette.creamWarm} opacity={0.15 * on} />
    <rect x={-3} y={0} width={6} height={length} fill={palette.metal} />
    <rect x={-13} y={length - 26} width={26} height={30} rx={6} fill={palette.metal} />
    <circle cx={0} cy={length + 26} r={27} fill={mix(palette.metalLight, palette.creamWarm, on)} />
    <circle cx={-8} cy={length + 18} r={9} fill={palette.cream} opacity={0.6 * on} />
  </g>
);

/** Ground-floor wall of a panel house as a backdrop: seams, two windows, the pavement. */
export const HouseWall: React.FC<{
  readonly floorY: number;
  /** 0..1, light in the windows. */
  readonly lit?: number;
}> = ({ floorY, lit = 0.4 }) => {
  const id = useId();
  const wall = safeId(id, "house-wall");
  const ground = safeId(id, "house-ground");
  return (
    <g>
      <defs>
        <linearGradient id={wall} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={floorY}>
          <stop offset={0} stopColor={palette.night} />
          <stop offset={0.3} stopColor={palette.mauveDeep} />
          <stop offset={0.7} stopColor={palette.glassDeep} />
          <stop offset={1} stopColor={palette.mauveDeep} />
        </linearGradient>
        <linearGradient id={ground} gradientUnits="userSpaceOnUse" x1={0} y1={floorY} x2={0} y2={1920}>
          <stop offset={0} stopColor={palette.shadow} />
          <stop offset={1} stopColor={palette.night} />
        </linearGradient>
      </defs>
      <rect width={1080} height={floorY + 2} fill={`url(#${wall})`} />
      {[236, 596, 956].map((y) => (
        <rect key={y} x={0} y={y} width={1080} height={8} fill={palette.night} opacity={0.3} />
      ))}
      {[150, 930].map((x) => (
        <rect key={x} x={x} y={0} width={8} height={floorY} fill={palette.night} opacity={0.3} />
      ))}
      {[24, 954].map((x, i) => (
        <g key={x} transform={`translate(${x} 296)`}>
          <rect x={-10} y={-10} width={122} height={242} fill={palette.night} opacity={0.6} />
          <rect
            width={102}
            height={222}
            fill={mix(palette.night, palette.creamWarm, i === 0 ? lit : lit * 0.35)}
          />
          <rect x={46} width={10} height={222} fill={palette.mauveDeep} />
        </g>
      ))}
      <rect y={floorY} width={1080} height={1920 - floorY} fill={`url(#${ground})`} />
    </g>
  );
};

/**
 * Entrance of a panel house: steel door, intercom, concrete canopy and the lamp
 * under it. About 600 x 700 units.
 */
export const Entrance: React.FC<
  Placed & {
    /** 0..1, the lamp over the door. */
    readonly lamp?: number;
    readonly label?: string;
  }
> = ({ lamp = 1, label = "ПОДЪЕЗД 3", ...at }) => (
  <g transform={place(at)}>
    <rect x={-182} y={-552} width={364} height={552} fill={palette.inkDeep} opacity={0.55} />
    <rect x={-170} y={-560} width={340} height={560} fill={palette.metal} />
    <rect x={-150} y={-540} width={300} height={540} fill={palette.frame} />
    <rect x={-150} y={-540} width={300} height={540} fill={palette.creamWarm} opacity={0.1 * lamp} />
    <rect x={-120} y={-500} width={240} height={190} rx={8} fill={palette.frameShade} />
    <rect x={-120} y={-270} width={240} height={236} rx={8} fill={palette.frameShade} />
    <rect x={98} y={-300} width={16} height={92} rx={8} fill={palette.rim} />
    {/* intercom */}
    <rect x={196} y={-372} width={64} height={108} rx={9} fill={palette.inkDeep} />
    <rect x={202} y={-378} width={64} height={108} rx={9} fill={palette.panel} />
    {Array.from({ length: 9 }, (_, i) => (
      <circle
        key={i}
        cx={220 + (i % 3) * 14}
        cy={-330 + Math.floor(i / 3) * 14}
        r={4}
        fill={palette.metalLight}
      />
    ))}
    <rect x={214} y={-364} width={40} height={14} rx={4} fill={mix(palette.glassDeep, palette.creamWarm, 0.3 + 0.5 * lamp)} />
    {/* light of the lamp */}
    <polygon points="-70,-566 70,-566 250,0 -250,0" fill={palette.cream} opacity={0.08 * lamp} />
    <circle cx={0} cy={-560} r={170} fill={palette.creamWarm} opacity={0.15 * lamp} />
    {/* canopy */}
    <rect x={-284} y={-578} width={14} height={578} fill={palette.metal} />
    <rect x={270} y={-578} width={14} height={578} fill={palette.metal} />
    <rect x={-284} y={-578} width={5} height={578} fill={palette.metalLight} />
    <rect x={-306} y={-618} width={612} height={42} fill={palette.mauveDeep} />
    <rect x={-306} y={-618} width={612} height={12} fill={palette.mauve} />
    <rect x={-306} y={-582} width={612} height={8} fill={palette.night} opacity={0.5} />
    <rect x={-24} y={-576} width={48} height={18} rx={7} fill={mix(palette.metalLight, palette.creamWarm, lamp)} />
    <Plate x={0} y={-676} text={label} size={34} />
    {/* steps */}
    <rect x={-236} y={-16} width={472} height={16} fill={palette.mauve} />
    <rect x={-266} y={0} width={532} height={18} fill={palette.mauveDeep} />
  </g>
);

/** Peaked cap of a policeman. Same origin and units as <Character>: head centre, head radius 100. */
export const PoliceCap: React.FC<Placed> = (at) => (
  <g transform={place(at)}>
    <path
      d={roundedPath([
        [-118, -76],
        [-134, -158, 34],
        [134, -158, 34],
        [118, -76],
      ])}
      fill={palette.inkShade}
    />
    <rect x={-106} y={-88} width={212} height={32} fill={palette.accentDark} />
    <path d="M-104 -58L104 -58L122 -30Q0 -12 -122 -30Z" fill={palette.inkDeep} />
    <circle cx={0} cy={-120} r={17} fill={palette.rim} />
  </g>
);

/** Stack of banknote bundles. Origin: base centre; each bundle is 170 x 36 units. */
export const CashStack: React.FC<
  Placed & {
    /** May be fractional: the top bundle fades in. */
    readonly bundles: number;
  }
> = ({ bundles, ...at }) => (
  <g transform={place(at)}>
    <rect x={-94} y={-34} width={170} height={40} rx={5} fill={palette.inkDeep} opacity={0.5} />
    {Array.from({ length: Math.ceil(bundles) }, (_, i) => {
      const shown = clamp01(bundles - i);
      const dx = ((i * 37) % 5) * 3 - 6;
      return (
        <g
          key={i}
          opacity={shown}
          transform={`translate(${dx} ${f(-(i + 1) * 40 - (1 - shown) * 16)})`}
        >
          <rect x={-85} width={170} height={36} rx={5} fill={palette.porcelainLight} />
          <rect x={-85} y={24} width={170} height={12} rx={5} fill={palette.porcelain} />
          <rect x={-24} width={48} height={36} fill={palette.glassDeep} />
          <rect x={-24} width={48} height={8} fill={palette.glass} />
        </g>
      );
    })}
  </g>
);

const burst = (outer: number, inner: number, spikes: number): string =>
  Array.from({ length: spikes * 2 }, (_, i) => {
    const radius = i % 2 === 0 ? outer * (i % 4 === 0 ? 1 : 0.8) : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / spikes;
    return `${f(radius * Math.cos(angle))},${f(radius * Math.sin(angle))}`;
  }).join(" ");

/** Blow or shot: a spiky flat burst with the hard offset shadow. Origin: centre. */
export const Impact: React.FC<
  Placed & { readonly r?: number; readonly fill?: string; readonly rotate?: number }
> = ({ r = 90, fill = palette.cream, rotate = 0, ...at }) => (
  <g transform={place(at, rotate)}>
    <polygon points={burst(r, r * 0.46, 9)} fill={palette.inkDeep} transform={`translate(${-r * 0.07} ${r * 0.09})`} />
    <polygon points={burst(r, r * 0.46, 9)} fill={fill} />
  </g>
);

/** Knife, blade to the right. Origin: centre of the grip; about 450 x 60 units. */
export const Knife: React.FC<
  Placed & {
    readonly rotate?: number;
    /** 0..1, a highlight that runs along the blade. */
    readonly glint?: number;
  }
> = ({ rotate = 0, glint = 0, ...at }) => {
  const id = useId();
  const clip = safeId(id, "blade");
  const blade = "M70 -22L286 -22Q352 -16 384 8Q300 24 70 24Z";
  const gx = 80 + glint * 300;
  return (
    <g transform={place(at, rotate)}>
      <defs>
        <clipPath id={clip}>
          <path d={blade} />
        </clipPath>
      </defs>
      <rect x={-72} y={-20} width={136} height={42} rx={13} fill={palette.frameDeep} />
      <rect x={-72} y={-20} width={136} height={14} rx={7} fill={palette.frame} />
      <circle cx={-38} cy={2} r={6} fill={palette.metalLight} />
      <circle cx={24} cy={2} r={6} fill={palette.metalLight} />
      <rect x={58} y={-32} width={15} height={64} rx={6} fill={palette.metal} />
      <path d={blade} fill={palette.glassLight} />
      <path d="M70 -22L286 -22Q352 -16 384 8L70 0Z" fill={palette.porcelainLight} />
      <g clipPath={`url(#${clip})`}>
        <polygon
          points={`${f(gx)},-30 ${f(gx + 26)},-30 ${f(gx + 6)},30 ${f(gx - 20)},30`}
          fill={palette.cream}
          opacity={Math.sin(clamp01(glint) * Math.PI)}
        />
      </g>
    </g>
  );
};

/** Television on a stand. Origin: centre of the screen; children are clipped to it. */
export const TvSet: React.FC<
  Placed & {
    readonly width?: number;
    readonly height?: number;
    /** 0..1, light the screen throws on the wall. */
    readonly glow?: number;
    readonly children?: React.ReactNode;
  }
> = ({ width = 780, height = 470, glow = 1, children, ...at }) => {
  const id = useId();
  const clip = safeId(id, "tv");
  const w = width;
  const h = height;
  const bezel = 22;
  return (
    <g transform={place(at)}>
      <defs>
        <clipPath id={clip}>
          <rect x={-w / 2 + bezel} y={-h / 2 + bezel} width={w - bezel * 2} height={h - bezel * 2} rx={10} />
        </clipPath>
      </defs>
      <ellipse cx={0} cy={0} rx={w * 0.72} ry={h * 0.86} fill={palette.glassLight} opacity={0.13 * glow} />
      <rect x={-64} y={h / 2} width={128} height={30} fill={palette.metal} />
      <rect x={-170} y={h / 2 + 28} width={340} height={16} rx={8} fill={palette.metalLight} />
      <rect x={-w / 2 - 9} y={-h / 2 + 11} width={w} height={h} rx={26} fill={palette.inkDeep} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={palette.metal} />
      <rect x={-w / 2 + bezel} y={-h / 2 + bezel} width={w - bezel * 2} height={h - bezel * 2} rx={10} fill={palette.glassDeep} />
      <g clipPath={`url(#${clip})`}>
        {children}
        <polygon
          points={`${w * 0.12},${-h / 2} ${w * 0.3},${-h / 2} ${-w * 0.02},${h / 2} ${-w * 0.2},${h / 2}`}
          fill={palette.cream}
          opacity={0.05}
        />
      </g>
      <circle cx={w / 2 - 34} cy={h / 2 - 11} r={5} fill={palette.accentDark} />
    </g>
  );
};

/** Wall shelf with two brackets and its hard shadow. Origin: centre of the top edge. */
export const Shelf: React.FC<Placed & { readonly width?: number }> = ({ width = 800, ...at }) => {
  const w = width;
  return (
    <g transform={place(at)}>
      <polygon
        points={`${-w / 2},24 ${w / 2},24 ${w / 2 + 70},128 ${-w / 2 + 70},128`}
        fill={palette.shadow}
        opacity={0.45}
      />
      {[-w * 0.34, w * 0.34].map((x) => (
        <polygon key={x} points={`${x - 9},24 ${x + 9},24 ${x + 9},104`} fill={palette.frameDeep} />
      ))}
      <rect x={-w / 2} y={0} width={w} height={26} rx={4} fill={palette.frame} />
      <rect x={-w / 2} y={0} width={w} height={8} rx={4} fill={palette.copper} opacity={0.7} />
    </g>
  );
};

/** Paper tag on a string. Origin: the point the string hangs from. Tag 320 x 88 units. */
export const GiftTag: React.FC<Placed & { readonly text: string; readonly rotate?: number }> = ({
  text,
  rotate = 0,
  ...at
}) => (
  <g transform={place(at, rotate)}>
    <polygon points="-2,-2 3,2 -126,106 -131,102" fill={palette.copper} />
    <g transform="translate(0 104) rotate(-5)">
      <rect x={-166} y={-36} width={320} height={88} rx={14} fill={palette.inkDeep} />
      <rect x={-160} y={-44} width={320} height={88} rx={14} fill={palette.porcelainLight} />
      <circle cx={-130} cy={0} r={11} fill={palette.inkDeep} />
      <text
        x={18}
        y={2}
        fontFamily={FONT.display}
        fontWeight={800}
        fontSize={40}
        letterSpacing={1.5}
        textAnchor="middle"
        dominantBaseline="central"
        fill={palette.ink}
      >
        {text}
      </text>
    </g>
  </g>
);

const FINGERS = [
  { y: -27, rotate: -9, length: 70 },
  { y: -9, rotate: -3, length: 82 },
  { y: 9, rotate: 3, length: 76 },
  { y: 27, rotate: 10, length: 60 },
] as const;

/**
 * Forearm reaching in from the left with an open hand or a fist. Origin: the
 * wrist; the hand points to +x. `silhouette` paints the whole arm in one
 * colour, for its hard shadow on the wall.
 */
export const Arm: React.FC<
  Placed & {
    readonly sleeve: string;
    readonly length?: number;
    readonly fist?: boolean;
    readonly silhouette?: string;
  }
> = ({ sleeve, length = 520, fist = false, silhouette, ...at }) => {
  const skin = silhouette ?? palette.ink;
  return (
    <g transform={place(at)}>
      <polygon points={`${-length},-52 -26,-40 -26,40 ${-length},64`} fill={silhouette ?? sleeve} />
      <rect x={-30} y={-42} width={30} height={84} rx={6} fill={silhouette ?? palette.porcelainLight} />
      {fist ? (
        <g>
          <rect x={-4} y={-38} width={96} height={76} rx={22} fill={skin} />
          {[-19, -1, 17].map((y) => (
            <rect key={y} x={54} y={y} width={38} height={3} rx={1.5} fill={silhouette ?? palette.inkLit} />
          ))}
          <g transform="translate(24 12) rotate(8)">
            <rect width={58} height={21} rx={10.5} fill={silhouette ?? palette.inkLit} />
          </g>
        </g>
      ) : (
        <g fill={skin}>
          <rect x={-4} y={-34} width={72} height={68} rx={16} />
          {FINGERS.map((finger) => (
            <g key={finger.y} transform={`translate(58 ${finger.y}) rotate(${finger.rotate})`}>
              <rect y={-7.5} width={finger.length} height={15} rx={7.5} />
            </g>
          ))}
          <g transform="translate(14 -30) rotate(-58)">
            <rect y={-9} width={58} height={18} rx={9} />
          </g>
        </g>
      )}
    </g>
  );
};
