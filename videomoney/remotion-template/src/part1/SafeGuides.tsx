import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Review overlay: the areas a phone interface covers on TikTok, YouTube
 * Shorts and Instagram Reels, in 1080 x 1920 px. Rough union of the three
 * apps; never rendered in the final film.
 */

export const UI_ZONES = {
  /** Status bar, tabs, search. */
  top: 210,
  /** Author, description, sound, navigation bar. */
  bottom: 1920 - 480,
  /** Like / comment / share rail. */
  railLeft: 1080 - 150,
  railTop: 860,
  /** Text stays inside these side margins. */
  side: 96,
} as const;

const zone: React.CSSProperties = {
  position: "absolute",
  backgroundColor: "rgba(255, 60, 60, 0.28)",
  outline: "2px solid rgba(255, 60, 60, 0.8)",
};

export const SafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ ...zone, left: 0, top: 0, width: 1080, height: UI_ZONES.top }} />
    <div
      style={{
        ...zone,
        left: 0,
        top: UI_ZONES.bottom,
        width: 1080,
        height: 1920 - UI_ZONES.bottom,
      }}
    />
    <div
      style={{
        ...zone,
        left: UI_ZONES.railLeft,
        top: UI_ZONES.railTop,
        width: 1080 - UI_ZONES.railLeft,
        height: UI_ZONES.bottom - UI_ZONES.railTop,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: UI_ZONES.side,
        top: UI_ZONES.top,
        width: UI_ZONES.railLeft - UI_ZONES.side,
        height: UI_ZONES.bottom - UI_ZONES.top,
        outline: "3px dashed rgba(80, 255, 140, 0.9)",
      }}
    />
  </AbsoluteFill>
);
