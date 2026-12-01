/**
 * Fast PNG export of the sprite catalog: one browser for all drawings.
 *
 *   npx tsx scripts/export-sprites.tsx          # writes out/svg/*.svg first
 *   node scripts/export-pngs.mjs [prefix]       # then out/sprites/<name>.png at 2x
 *
 * The optional prefix limits the export, e.g. "p1-" for the Part 1 drawings.
 */
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";

const prefix = process.argv[2] ?? "";
const svgDir = path.resolve("out/svg");
const pngDir = path.resolve("out/sprites");
fs.mkdirSync(pngDir, { recursive: true });

const names = fs
  .readdirSync(svgDir)
  .filter((file) => file.endsWith(".svg") && file.startsWith(prefix))
  .map((file) => file.slice(0, -4));

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome");

for (const name of names) {
  const inputProps = { name };
  const composition = await selectComposition({
    serveUrl,
    id: "Sprite",
    inputProps,
    puppeteerInstance: browser,
  });
  await renderStill({
    composition,
    serveUrl,
    output: path.join(pngDir, `${name}.png`),
    scale: 2,
    imageFormat: "png",
    inputProps,
    puppeteerInstance: browser,
  });
  console.log(name);
}
await browser.close({ silent: true });
