"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/utils";

const sections = [
  { id: "resume-summary", label: "Summary" },
  { id: "resume-education", label: "Education" },
  { id: "resume-open-source", label: "Open source" },
  { id: "resume-projects", label: "Projects" },
  { id: "resume-skills", label: "Skills" },
  { id: "resume-training", label: "Training" },
  { id: "resume-achievements", label: "Achievements" },
];

/**
 * Screen-only section rail for the résumé. It tracks scroll position inside
 * the print sheet and highlights the section in view; it is hidden below
 * 2xl, when printing, and never replaces the document's normal reading order.
 */
export function ResumeRail() {
  const [active, setActive] = useState(sections[0].id);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const article = document.getElementById("resume-article");
    if (!article) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = article.getBoundingClientRect();
        const start = 140;
        const span = Math.max(rect.height - window.innerHeight * 0.55, 1);
        const raw = (start - rect.top) / span;
        setPercent(Math.min(100, Math.max(0, Math.round(raw * 100))));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    targets.forEach((target) => observer.observe(target));

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, []);

  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === active),
  );

  return (
    <nav
      aria-label="Résumé sections"
      className="no-print fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 2xl:block"
    >
      <div className="relative flex flex-col gap-4">
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-1/2 top-1.5 w-px -translate-x-1/2 bg-line"
        >
          <span
            className="absolute inset-x-0 top-0 bg-gradient-to-b from-signal to-aurora"
            style={{ height: `${percent}%` }}
          />
        </span>
        {sections.map((section, index) => {
          const isActive = section.id === active;
          const passed = index <= activeIndex;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              className="group relative flex size-3 items-center justify-center rounded-full focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className={cx(
                  "relative z-10 size-2 rounded-full border transition-all duration-300 group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-signal group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-canvas",
                  isActive
                    ? "scale-125 border-signal bg-signal shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-signal)_18%,transparent)]"
                    : passed
                      ? "border-signal/60 bg-canvas"
                      : "border-line-strong bg-canvas",
                )}
              />
              <span
                className={cx(
                  "pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-md border border-line bg-canvas-alt px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100",
                  isActive ? "text-signal" : "text-ink-2",
                )}
              >
                {section.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
