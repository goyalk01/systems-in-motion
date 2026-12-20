import { cx } from "@/lib/utils";

const items = [
  "Full-stack systems",
  "Backend reliability",
  "Applied AI",
  "Security tooling",
  "Interaction design",
  "Open source",
];

/**
 * A quiet discipline ticker. It is duplicated for a seamless loop, hidden from
 * assistive tech on the duplicate, and paused for reduced-motion users.
 */
export function DisciplineMarquee() {
  return (
    <div className="border-y border-line bg-canvas-alt/50 py-4">
      <div className="marquee" role="presentation">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {items.map((item) => (
                <li
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "size-1 rounded-full",
                      item === "Applied AI" ? "bg-aurora" : "bg-signal",
                    )}
                  />
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
