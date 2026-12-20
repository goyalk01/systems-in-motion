"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Timeline wrapper for the journey list. The rail fills as the list scrolls
 * past the viewport and each entry's node lights up while it is active.
 * Without JS, or with reduced motion, the rail is full and every entry is
 * visible — the animation only adds scroll feedback.
 */
export function JourneyRail({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fill = el.querySelector<HTMLElement>("[data-journey-fill]");
        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 72%",
                end: "bottom 78%",
                scrub: 0.4,
              },
            },
          );
        }

        const nodes = gsap.utils.toArray<HTMLElement>(
          "[data-journey-node]",
          el,
        );
        nodes.forEach((node) => {
          const entry = node.closest("li") ?? node.parentElement ?? node;
          ScrollTrigger.create({
            trigger: entry,
            start: "top 68%",
            end: "bottom 45%",
            toggleClass: { targets: node, className: "is-lit" },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-0 top-2 w-px bg-line"
      >
        <span
          data-journey-fill
          className="absolute inset-0 origin-top bg-gradient-to-b from-signal via-signal/60 to-aurora/70"
        />
      </span>
      <ol className="relative space-y-4 pl-6 md:pl-8">{children}</ol>
    </div>
  );
}
