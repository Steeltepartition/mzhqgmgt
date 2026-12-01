/**
 * Style tokens measured on the reference frame (see ../../STYLE_GUIDE.md).
 * Every colour used in a scene should come from here.
 */

export const palette = {
  // walls and air: desaturated blue-grey, dark at the top and bottom of the frame
  night: "#2e3347",
  wallDeep: "#354555",
  wall: "#556773",
  wallLight: "#697a84",
  wallGlow: "#7e8b92",
  shadow: "#334051",
  mauve: "#636775",
  mauveDeep: "#41465a",

  // glass and other lit, cold surfaces
  glassDeep: "#364d5f",
  glass: "#556f7c",
  glassLight: "#748c93",
  glassGlow: "#859a9e",

  // characters: never pure black
  ink: "#121423",
  inkDeep: "#070914",
  inkLit: "#3a303b",
  inkShade: "#1c1f31",

  // the single warm accent
  accent: "#cd5538",
  accentShade: "#bf4a31",
  accentDark: "#993b28",
  accentDeep: "#6b2a1e",
  accentNight: "#58211a",

  // light details: eyes, digits, rim light
  cream: "#e7d2ab",
  creamWarm: "#ebcb9c",
  rim: "#c5964c",
  rimWarm: "#c06a2e",
  copper: "#b58a66",
  // karaoke captions: the word being spoken (accent, lifted for small screens)
  captionActive: "#e2603c",

  // props
  porcelainLight: "#bcbca8",
  porcelain: "#a5967c",
  porcelainShade: "#9c8f78",
  porcelainDeep: "#8d7e69",
  stoneLight: "#848881",
  stone: "#63605a",
  frame: "#45373e",
  frameDeep: "#24212c",
  frameShade: "#352b33",
  metal: "#26212c",
  metalLight: "#403741",
  panel: "#171b2a",
} as const;

export type PaletteColor = keyof typeof palette;

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** Rough area that stays clear of the Shorts / Reels / TikTok interface. */
export const SAFE = {
  top: 220,
  bottom: 400,
  side: 80,
} as const;

export const FONT = {
  display: "Rubik",
  text: "Nunito",
  digits: "DSEG7 Classic",
} as const;

/** Grain measured on the reference: monochrome, sigma ~3.5 levels, ~1.5px blobs at 720px width. */
export const GRAIN = {
  strength: 3.5,
  size: 1.5,
  fps: 15,
} as const;
