/**
 * Writes every drawing from src/sprites.tsx to out/svg/<name>.svg, and with
 * --png also renders out/sprites/<name>.png at 2x on a transparent background.
 *
 *   npm run export:svg
 *   npm run export:sprites
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SPRITES } from "../src/sprites";

const root = path.resolve(__dirname, "..");
const svgDir = path.join(root, "out", "svg");
const pngDir = path.join(root, "out", "sprites");
const withPng = process.argv.includes("--png");

mkdirSync(svgDir, { recursive: true });
if (withPng) {
  mkdirSync(pngDir, { recursive: true });
}

for (const [name, sprite] of Object.entries(SPRITES)) {
  const markup = renderToStaticMarkup(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${sprite.width} ${sprite.height}`}
      width={sprite.width}
      height={sprite.height}
    >
      {sprite.node}
    </svg>,
  );
  writeFileSync(path.join(svgDir, `${name}.svg`), `${markup}\n`);

  if (withPng) {
    execFileSync(
      "npx",
      [
        "remotion",
        "still",
        "Sprite",
        path.join(pngDir, `${name}.png`),
        `--props=${JSON.stringify({ name })}`,
        "--scale=2",
        "--log=error",
      ],
      { cwd: root, stdio: "inherit" },
    );
  }
  console.log(name);
}
