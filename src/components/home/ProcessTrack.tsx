"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const process = [
  {
    index: "01",
    title: "Name the real constraint",
    body: "Before choosing a stack I write down what must stay true: security boundaries, data consistency, latency or what a client already depends on. The constraint chooses the architecture more often than the reverse.",
  },
  {
    index: "02",
    title: "Put rules at the boundary",
    body: "Visibility, signatures, payment state, permissions and bid rules belong where every caller meets them. The interface can be pleasant without being the authority.",
  },
  {
    index: "03",
    title: "Make execution observable",
    body: "Progress events, structured errors and explicit outcomes. When a cascade or a migration goes wrong, the system should say which step failed and where it stopped.",
  },
  {
    index: "04",
    title: "Leave honest evidence",
    body: "Prototype means prototype. Merged contribution means merged contribution. Tests, merged pull requests and source links stand in for invented metrics and fake testimonials.",
  },
];

/**
 * Four habits on one scroll-drawn trace. A single rail (horizontal on desktop,
 * vertical on mobile) fills as the section passes the viewport, and each stop
 * lights up when it becomes the active step. With reduced motion or no JS the
 * numbered stops and copy are fully visible and nothing is hidden.
 */
export function ProcessTrack() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fillH = el.querySelector<HTMLElement>("[data-fill-h]");
        const fillV = el.querySelector<HTMLElement>("[data-fill-v]");

        if (fillH) {
          gsap.fromTo(
            fillH,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 78%",
                end: "bottom 82%",
                scrub: 0.4,
              },
            },
          );
        }
        if (fillV) {
          gsap.fromTo(
            fillV,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 78%",
                end: "bottom 82%",
                scrub: 0.4,
              },
            },
          );
        }

        const steps = gsap.utils.toArray<HTMLElement>(
          "[data-process-step]",
          el,
        );
        steps.forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 82%",
            end: "bottom 42%",
            toggleClass: { targets: step, className: "is-lit" },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mt-12">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-[17px] top-2 w-px bg-line md:bottom-auto md:left-4 md:right-4 md:top-[17px] md:h-px md:w-auto"
      >
        <span
          data-fill-v
          className="absolute inset-0 origin-top bg-gradient-to-b from-signal via-signal/70 to-aurora/70 md:hidden"
        />
        <span
          data-fill-h
          className="absolute inset-0 hidden origin-left bg-gradient-to-r from-signal via-signal/70 to-aurora/70 md:block"
        />
      </span>

      <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
        {process.map((step) => (
          <li
            key={step.index}
            data-process-step
            className="process-step group relative pl-12 md:pl-0"
          >
            <span
              data-node
              aria-hidden="true"
              className="absolute left-0 top-0 z-10 flex size-9 items-center justify-center rounded-full border border-line-strong bg-canvas font-mono text-[11px] tracking-[0.08em] text-signal transition-all duration-500 md:relative md:mb-7"
            >
              {step.index}
            </span>
            <p className="label md:hidden">Habit {Number(step.index)}</p>
            <h3 className="font-display text-xl font-medium tracking-tight text-ink md:text-2xl">
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
