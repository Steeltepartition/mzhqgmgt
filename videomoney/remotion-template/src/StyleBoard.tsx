import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain } from "./fx/Grain";
import { EXPRESSIONS, SPRITES } from "./sprites";
import { FONT, palette, type PaletteColor } from "./theme";

/** One-page visual summary of the style: palette, figure, faces, props, type. */

const GROUPS: readonly {
  readonly title: string;
  readonly colors: readonly PaletteColor[];
}[] = [
  {
    title: "Стены и воздух",
    colors: [
      "night",
      "wallDeep",
      "wall",
      "wallLight",
      "wallGlow",
      "shadow",
      "mauve",
    ],
  },
  {
    title: "Стекло и холодный свет",
    colors: ["glassDeep", "glass", "glassLight", "glassGlow"],
  },
  {
    title: "Персонаж: «чернила»",
    colors: ["inkDeep", "ink", "inkShade", "inkLit"],
  },
  {
    title: "Единственный тёплый акцент",
    colors: [
      "accent",
      "accentShade",
      "accentDark",
      "accentDeep",
      "accentNight",
    ],
  },
  {
    title: "Свет и мелкие детали",
    colors: ["cream", "creamWarm", "rim", "rimWarm", "copper"],
  },
  {
    title: "Предметы",
    colors: [
      "porcelainLight",
      "porcelain",
      "porcelainShade",
      "stoneLight",
      "stone",
      "frame",
      "panel",
    ],
  },
];

const FACE_LABELS: Record<string, string> = {
  neutral: "спокойствие",
  scared: "испуг",
  surprised: "удивление",
  sad: "грусть",
  angry: "злость",
  happy: "радость",
  none: "без лица",
};

const heading: React.CSSProperties = {
  fontFamily: FONT.display,
  fontWeight: 700,
  fontSize: 30,
  color: palette.glassGlow,
  marginBottom: 14,
};

const note: React.CSSProperties = {
  fontFamily: FONT.text,
  fontWeight: 600,
  fontSize: 21,
  lineHeight: 1.25,
  color: palette.wallGlow,
};

const Art: React.FC<{ readonly name: string; readonly height: number }> = ({
  name,
  height,
}) => {
  const sprite = SPRITES[name];
  return (
    <svg
      viewBox={`0 0 ${sprite.width} ${sprite.height}`}
      width={(height * sprite.width) / sprite.height}
      height={height}
    >
      {sprite.node}
    </svg>
  );
};

export const StyleBoard: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1b2030" }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 70% 80% at 62% 40%, ${palette.wallDeep} 0%, #1b2030 100%)`,
      }}
    />
    <AbsoluteFill style={{ flexDirection: "row", padding: 80, gap: 70 }}>
      <div style={{ width: 800, display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: FONT.display,
            fontWeight: 900,
            fontSize: 104,
            lineHeight: 1,
            color: palette.cream,
            textShadow: `-5px 6px 0 ${palette.ink}`,
          }}
        >
          Flat Noir Grain
        </div>
        <div
          style={{
            ...note,
            fontSize: 30,
            color: palette.glassGlow,
            margin: "22px 0 34px",
          }}
        >
          Плоская зернистая иллюстрация: приглушённый сине-серый мир, один
          тёплый акцент, круглоголовые фигуры без контуров.
        </div>
        {GROUPS.map((group) => (
          <div key={group.title} style={{ marginBottom: 16 }}>
            <div style={heading}>{group.title}</div>
            <div style={{ display: "flex", gap: 10 }}>
              {group.colors.map((name) => (
                <div key={name} style={{ width: 106 }}>
                  <div
                    style={{
                      height: 68,
                      borderRadius: 16,
                      backgroundColor: palette[name],
                      boxShadow: "0 0 0 2px rgba(231, 210, 171, 0.14)",
                    }}
                  />
                  <div
                    style={{
                      ...note,
                      fontSize: 15,
                      color: palette.cream,
                      marginTop: 7,
                    }}
                  >
                    {name}
                  </div>
                  <div style={{ ...note, fontSize: 15 }}>{palette[name]}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{ flex: 1, display: "flex", flexDirection: "column", gap: 34 }}
      >
        <div style={{ display: "flex", gap: 40, alignItems: "flex-end" }}>
          <div>
            <div style={heading}>Силуэт: контровой свет</div>
            <Art name="character-back-reaching" height={690} />
          </div>
          <div>
            <div style={heading}>На свету: лицо</div>
            <Art name="character-front-scared" height={690} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={heading}>Эмоции</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
              {EXPRESSIONS.map((expression) => (
                <div
                  key={expression}
                  style={{ width: 150, textAlign: "center" }}
                >
                  <Art name={`head-${expression}`} height={150} />
                  <div style={{ ...note, fontSize: 19 }}>
                    {FACE_LABELS[expression]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 56, alignItems: "center" }}>
          <div>
            <div style={heading}>Предметы: 2–3 плоскости, без обводки</div>
            <div style={{ display: "flex", gap: 44, alignItems: "center" }}>
              <Art name="timer" height={120} />
              <Art name="sink" height={220} />
              <Art name="box" height={230} />
              <Art name="mirror" height={250} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 60, alignItems: "flex-end" }}>
          <div>
            <div style={heading}>Шрифты</div>
            <div
              style={{
                fontFamily: FONT.display,
                fontWeight: 800,
                fontSize: 74,
                lineHeight: 1.05,
                color: palette.cream,
                textShadow: `-4px 5px 0 ${palette.ink}`,
              }}
            >
              Остался <span style={{ color: palette.accent }}>час</span>
            </div>
            <div style={note}>Rubik 800–900: титры и заголовки</div>
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT.text,
                fontWeight: 700,
                fontSize: 46,
                color: palette.cream,
              }}
            >
              Он посмотрел в зеркало
            </div>
            <div style={note}>Nunito 600–800: подписи и пояснения</div>
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT.digits,
                fontSize: 60,
                color: palette.cream,
                marginBottom: 14,
              }}
            >
              00:59:59
            </div>
            <div style={note}>DSEG7 Classic: цифры и таймеры</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
    <Grain />
  </AbsoluteFill>
);
