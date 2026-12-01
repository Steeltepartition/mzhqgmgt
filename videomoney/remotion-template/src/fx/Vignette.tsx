import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Darkens the frame edges with the navy of the style. Scenes built on
 * <Wall> already fall off towards the edges, so they need only a little.
 */
export const Vignette: React.FC<{ readonly strength?: number }> = ({
  strength = 1,
}) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse 82% 72% at 50% 50%, rgba(18, 22, 40, 0) 52%, rgba(18, 22, 40, ${0.55 * strength}) 100%)`,
    }}
  />
);
