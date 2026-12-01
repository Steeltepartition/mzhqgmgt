/**
 * Renders the Part 1 picture (no sound) as a high-bitrate H.264 intermediate.
 * The voiceover is muxed afterwards by part1/tools/finish.sh, so the audio
 * never goes through a second lossy pass inside the renderer.
 *
 *   node scripts/render-part1.mjs <out.mp4> [crf=12] [first-last|-] [composition=Part1]
 *
 * Any film built on the Part 1 machinery renders the same way, e.g. WarEnd1.
 */
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const [, , output, crfArg = "12", rangeArg, id = "Part1"] = process.argv;
const range = rangeArg && rangeArg !== "-" ? rangeArg : null;
const inputProps = {
  captions: true,
  grain: true,
  guides: false,
  audio: false,
  picture: true,
};

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id, inputProps });
const frameRange = range ? range.split("-").map(Number) : null;

let last = -1;
await renderMedia({
  composition,
  serveUrl,
  codec: "h264",
  outputLocation: path.resolve(output),
  inputProps,
  imageFormat: "png",
  crf: Number(crfArg),
  x264Preset: "fast",
  pixelFormat: "yuv420p",
  colorSpace: "bt709",
  muted: true,
  concurrency: 2,
  frameRange,
  onProgress: ({ progress }) => {
    const step = Math.floor(progress * 20);
    if (step !== last) {
      last = step;
      console.log(`${Math.round(progress * 100)}%`);
    }
  },
});
console.log("done", output);
