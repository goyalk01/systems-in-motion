import { Keyboard, Pause, Pointer, Timer } from "lucide-react";

const principles = [
  {
    icon: Pointer,
    accent: "var(--color-signal)",
    title: "Direct manipulation",
    body: "If something looks interactive, dragging or pointing should affect it immediately — no hidden gesture required.",
  },
  {
    icon: Keyboard,
    accent: "var(--color-spectral)",
    title: "Keyboard parity",
    body: "Every slider and graph node is a real control with a focus ring, a label and arrow-key support.",
  },
  {
    icon: Pause,
    accent: "var(--color-warm)",
    title: "Motion is optional",
    body: "Automatic motion can be paused, and the global reduced-motion path stops it without hiding content.",
  },
  {
    icon: Timer,
    accent: "var(--color-aurora)",
    title: "Short and meaningful",
    body: "These demos explain a rule — traversal bounds, spotlight tracking or easing character — rather than decorate a page.",
  },
];

/**
 * Principles strip: one rail with four stops instead of four identical boxes.
 * The connecting trace carries the same signal metaphor used across the site;
 * each stop pings softly, and reduced motion freezes every loop in place.
 */
export function PrinciplesStrip() {
  return (
    <section aria-label="Lab principles" className="relative mt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[1.125rem] hidden h-px md:block"
      >
        <svg
          viewBox="0 0 1000 2"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <line
            x1="0"
            y1="1"
            x2="1000"
            y2="1"
            stroke="var(--color-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="1"
            x2="1000"
            y2="1"
            stroke="var(--color-signal)"
            strokeOpacity="0.6"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            className="trace-flow"
          />
        </svg>
      </div>

      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
        {principles.map((item, index) => (
          <li key={item.title} className="relative md:pr-4">
            <span
              className="relative z-10 flex size-9 items-center justify-center rounded-full border bg-canvas"
              style={{
                borderColor: `color-mix(in srgb, ${item.accent} 55%, transparent)`,
                color: item.accent,
              }}
            >
              <item.icon className="size-4" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="node-ping pointer-events-none absolute inset-0 rounded-full border"
                style={{
                  borderColor: item.accent,
                  animationDelay: `${index * 0.55}s`,
                }}
              />
            </span>
            <p className="label mt-5">0{index + 1}</p>
            <h2 className="mt-2 font-display text-lg font-medium tracking-tight text-ink">
              {item.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {item.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
