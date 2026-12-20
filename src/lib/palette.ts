/**
 * Onyx Red palette for WebGL/Three.js, which cannot parse CSS `var()`.
 * These values mirror the `@theme` tokens in `src/app/globals.css`; any colour
 * added here should be added there first and kept in sync.
 */
export const palette = {
  canvas: "#020203",
  canvasAlt: "#08080a",
  surface: "#0d0d10",
  elevated: "#15151a",
  lineStrong: "#5b4048",
  ink: "#fafafa",
  ink2: "#c9c9d2",
  muted: "#90909d",
  signal: "#f43f5e",
  signalBright: "#fb7185",
  signalInk: "#1c0308",
  signalDeep: "#7f1d1d",
  signalCore: "#3b0a13",
  signalHighlight: "#fff1f2",
  aurora: "#fb7185",
  spectral: "#f2a7b2",
  warm: "#f7b59d",
} as const;
