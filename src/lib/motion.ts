/**
 * Shared motion tokens. Keep durations/easings in one place so the GSAP work
 * and the CSS micro-interactions stay consistent.
 */

export const motionTokens = {
  duration: {
    press: 0.16,
    hover: 0.24,
    layout: 0.42,
    reveal: 0.65,
    hero: 0.9,
  },
  ease: {
    enter: "power3.out",
    exit: "power2.in",
    layout: "power2.inOut",
    scrub: "none",
  },
  stagger: {
    fast: 0.055,
    text: 0.09,
  },
  distance: {
    micro: 4,
    reveal: 18,
    hero: 30,
  },
} as const;

export const mediaQueries = {
  /** Only run cinematic scroll work where it is safe and requested. */
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
  pointer:
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;
