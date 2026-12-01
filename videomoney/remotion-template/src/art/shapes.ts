/** Small path helpers shared by the art components. Pure functions, no React. */

/** x, y and an optional corner radius. */
export type P = readonly [number, number, number?];

export type Point = readonly [number, number];

/** TL, TR, BR, BL. */
export type Quad = readonly [Point, Point, Point, Point];

const f = (n: number) => Number(n.toFixed(2));

/** Closed polygon whose corners are softened with quadratic curves. */
export const roundedPath = (pts: readonly P[]): string => {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const [x, y, r = 0] = pts[i];
    const prev = pts[(i - 1 + n) % n];
    const next = pts[(i + 1) % n];
    const toward = (bx: number, by: number): Point => {
      const len = Math.hypot(bx - x, by - y) || 1;
      const t = Math.min(r, len / 2) / len;
      return [x + (bx - x) * t, y + (by - y) * t];
    };
    const [x1, y1] = toward(prev[0], prev[1]);
    const [x2, y2] = toward(next[0], next[1]);
    d += `${i === 0 ? "M" : "L"}${f(x1)} ${f(y1)}`;
    if (r > 0) {
      d += `Q${f(x)} ${f(y)} ${f(x2)} ${f(y2)}`;
    }
  }
  return `${d}Z`;
};

export const polygon = (pts: readonly Point[]): string =>
  pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

/** React's useId() output is not always safe inside url(#...). */
export const safeId = (id: string, suffix: string): string =>
  `fn${id.replace(/[^a-zA-Z0-9]/g, "")}-${suffix}`;

/** Linear blend of two #rrggbb colours. */
export const mix = (a: string, b: string, t: number): string => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const channel = (shift: number) =>
    Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t);
  return `#${[16, 8, 0].map((s) => channel(s).toString(16).padStart(2, "0")).join("")}`;
};
