/**
 * Signal Graphite palette for WebGL/Three.js, which cannot parse CSS `var()`.
 * These values mirror the `@theme` tokens in `src/app/globals.css`; any colour
 * added here should be added there first and kept in sync.
 */
export const palette = {
  canvas: "#07090d",
  canvasAlt: "#0b0e13",
  surface: "#10151d",
  elevated: "#171e29",
  lineStrong: "#536173",
  ink: "#f2f5f8",
  ink2: "#b4becf",
  muted: "#8f9bad",
  signal: "#75f5cf",
  signalInk: "#09251d",
  signalCore: "#0b3a31",
  signalHighlight: "#f2fff9",
  aurora: "#9e9cff",
  spectral: "#5fb6f5",
  warm: "#f4c389",
} as const;
