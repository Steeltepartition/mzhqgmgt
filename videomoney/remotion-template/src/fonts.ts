import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import { FONT } from "./theme";

/**
 * Local fonts from public/fonts. loadFont() holds the render until each file
 * is ready, so text never falls back to a system font.
 */
const files = [
  { family: FONT.display, url: "fonts/Rubik-Variable.ttf", weight: "300 900" },
  { family: FONT.text, url: "fonts/Nunito-Variable.ttf", weight: "200 1000" },
  { family: FONT.digits, url: "fonts/DSEG7Classic-Regular.ttf", weight: "400" },
  { family: FONT.digits, url: "fonts/DSEG7Classic-Bold.ttf", weight: "700" },
];

export const fontsReady = Promise.all(
  files.map(({ url, ...font }) => loadFont({ ...font, url: staticFile(url) })),
);
