/**
 * Renders review stills of a composition with one browser instance.
 *
 *   node scripts/stills.mjs <CompositionId> <outDir> <scale> [--props='{"guides":true}'] <time...>
 *
 * A time is a frame number (e.g. 45) or seconds with an "s" suffix (e.g. 1.5s).
 */
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";

const [, , id, outDir, scaleArg, ...rest] = process.argv;
const propsArg = rest.find((a) => a.startsWith("--props="));
const inputProps = propsArg ? JSON.parse(propsArg.slice(8)) : {};
const times = rest.filter((a) => !a.startsWith("--"));

fs.mkdirSync(outDir, { recursive: true });
const bundleDir = path.resolve(".stills-bundle");
const serveUrl =
  process.env.REUSE_BUNDLE && fs.existsSync(bundleDir)
    ? bundleDir
    : await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: bundleDir });
const composition = await selectComposition({ serveUrl, id, inputProps });
const browser = await openBrowser("chrome");

for (const time of times) {
  const frame = time.endsWith("s")
    ? Math.round(parseFloat(time) * composition.fps)
    : Number(time);
  const output = path.join(outDir, `f${String(frame).padStart(5, "0")}.jpg`);
  await renderStill({
    composition,
    serveUrl,
    output,
    frame: Math.min(frame, composition.durationInFrames - 1),
    scale: Number(scaleArg),
    imageFormat: "jpeg",
    jpegQuality: 88,
    inputProps,
    puppeteerInstance: browser,
  });
  console.log(output);
}
await browser.close({ silent: true });
