import React from "react";
import { AbsoluteFill } from "remotion";
import { Character } from "../art/Character";
import { Chair } from "../art/part1/power";
import { Glyph } from "../art/part1/primitives";
import { KremlinTower } from "../art/part1/state";
import { Grain } from "../fx/Grain";
import { Vignette } from "../fx/Vignette";
import { FONT, palette } from "../theme";
import { CastShadow, Stage } from "./Stage";

/**
 * Vertical cover of Part 1. One question, one face, one empty seat.
 * Everything that matters stays inside the central 4:5 crop (y 285-1635)
 * that feeds and profile grids show.
 */

export type CoverProps = {
  readonly grain: boolean;
};

const FLOOR = 1300;

const headline: React.CSSProperties = {
  fontFamily: FONT.display,
  fontWeight: 900,
  lineHeight: 0.94,
  textTransform: "uppercase",
  WebkitTextStroke: `22px ${palette.ink}`,
  paintOrder: "stroke fill",
  whiteSpace: "nowrap",
};

export const Part1Cover: React.FC<CoverProps> = ({ grain }) => (
  <AbsoluteFill style={{ backgroundColor: palette.night }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <Stage lightX={0.7} floorY={FLOOR} tilt={20} dim={0.46} />
      {/* hard-edged cone of light on the empty seat */}
      <polygon
        points={`664,0 884,0 1080,${FLOOR - 40} 1080,${FLOOR - 8} 452,${FLOOR + 6}`}
        fill={palette.wallGlow}
        opacity={0.3}
      />
      <polygon
        points={`452,${FLOOR + 6} 1080,${FLOOR - 8} 1080,${FLOOR + 96} 560,${FLOOR + 120}`}
        fill={palette.wall}
        opacity={0.34}
      />
      <KremlinTower x={150} y={FLOOR + 110} scale={0.58} />
      <CastShadow
        points={[
          [650, FLOOR],
          [906, FLOOR - 6],
          [1080, FLOOR + 120],
          [790, FLOOR + 170],
        ]}
        opacity={0.55}
      />
      <Chair x={778} y={FLOOR + 6} scale={0.96} />
      <circle cx={778} cy={962} r={80} fill={palette.inkDeep} opacity={0.42} />
      <Glyph x={778} y={968} size={156} text="?" />

      <Character
        x={318}
        y={1356}
        scale={2.5}
        view="front"
        expression="scared"
        look={[0.8, -0.6]}
        faceTurn={0.5}
        lean={-2}
        legs={false}
      />
      {/* sweat: the worry reads at thumbnail size */}
      <g fill={palette.glassGlow}>
        <path d="M118 1168Q98 1204 118 1222Q140 1204 118 1168Z" />
        <path d="M84 1262Q70 1288 84 1302Q100 1288 84 1262Z" />
      </g>
    </svg>

    <AbsoluteFill style={{ filter: `drop-shadow(-11px 14px 0 ${palette.ink})` }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1080,
          top: 388,
          textAlign: "center",
          transform: "rotate(-3.5deg)",
        }}
      >
        <div style={{ ...headline, fontSize: 252, color: palette.cream }}>Путин</div>
        <div style={{ ...headline, fontSize: 226, color: palette.captionActive, marginTop: 6 }}>
          умрёт?
        </div>
      </div>
    </AbsoluteFill>

    <div
      style={{
        position: "absolute",
        left: 92,
        top: 296,
        transform: "rotate(-3.5deg)",
        fontFamily: FONT.display,
        fontWeight: 800,
        fontSize: 62,
        lineHeight: 1,
        letterSpacing: "0.03em",
        color: palette.cream,
        backgroundColor: palette.accentDark,
        padding: "20px 34px 18px",
        borderRadius: 22,
        boxShadow: `-9px 9px 0 ${palette.ink}`,
      }}
    >
      ЧТО, ЕСЛИ
    </div>

    <div
      style={{
        position: "absolute",
        left: 584,
        top: 1392,
        transform: "rotate(-4deg)",
        fontFamily: FONT.display,
        fontWeight: 800,
        fontSize: 60,
        lineHeight: 1.08,
        textAlign: "center",
        color: palette.cream,
        backgroundColor: palette.panel,
        padding: "22px 34px 20px",
        borderRadius: 26,
        boxShadow: `-9px 8px 0 ${palette.creamWarm}`,
        whiteSpace: "nowrap",
      }}
    >
      КТО ТЕПЕРЬ
      <br />
      ГЛАВНЫЙ?
    </div>

    <Vignette strength={0.55} />
    {grain ? <Grain /> : null}
  </AbsoluteFill>
);
