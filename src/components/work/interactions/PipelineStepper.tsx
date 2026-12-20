"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import type { PipelineInteraction } from "@/content/types";
import { cx } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Pipeline stepper. Stages are buttons (keyboard/touch first); on wide screens
 * with motion allowed, scroll position also advances the highlight.
 */
export function PipelineStepper({ data }: { data: PipelineInteraction }) {
  const [stage, setStage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const total = data.stages.length;
  const current = data.stages[stage];

  const setManual = (next: number) => {
    setStage(Math.max(0, Math.min(total - 1, next)));
  };

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top 78%",
          end: "bottom 22%",
          onUpdate: (self) => {
            const index = Math.round(self.progress * (total - 1));
            setStage((prev) => (prev === index ? prev : index));
          },
        });
        return () => trigger.kill();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [total] },
  );

  return (
    <div ref={ref}>
      <ol className="grid grid-cols-1 gap-2 [&>*]:min-w-0 sm:grid-cols-2 lg:grid-cols-3">
        {data.stages.map((item, index) => {
          const active = index === stage;
          const passed = index < stage;
          return (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => setManual(index)}
                aria-pressed={active}
                className={cx(
                  "group flex w-full items-center gap-3 rounded-[var(--radius-control)] border px-3 py-3 text-left transition-colors duration-300",
                  active
                    ? "border-signal/70 bg-signal/10 text-ink"
                    : "border-line bg-canvas-alt/60 text-ink-2 hover:border-line-strong hover:text-ink",
                )}
              >
                <span
                  className={cx(
                    "flex size-7 shrink-0 items-center justify-center rounded-md font-mono text-[10px] tracking-wider",
                    active
                      ? "bg-signal text-signal-ink"
                      : passed
                        ? "bg-elevated text-signal"
                        : "bg-surface text-muted",
                  )}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cx(
                    "ml-auto h-px w-4 transition-all duration-300",
                    active ? "w-6 bg-signal" : "bg-line-strong",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="label text-signal">
            Stage {String(stage + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setManual(stage - 1)}
              disabled={stage === 0}
              className="flex size-8 items-center justify-center rounded-md border border-line text-ink-2 transition-colors hover:border-line-strong hover:text-ink disabled:opacity-35"
              aria-label="Previous stage"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setManual(stage + 1)}
              disabled={stage === total - 1}
              className="flex size-8 items-center justify-center rounded-md border border-line text-ink-2 transition-colors hover:border-line-strong hover:text-ink disabled:opacity-35"
              aria-label="Next stage"
            >
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setManual(0)}
              className="flex size-8 items-center justify-center rounded-md border border-line text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
              aria-label="Reset to first stage"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-ink">
          {current.label}
        </h3>
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted" aria-live="polite">
          {current.detail}
        </p>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-signal transition-[width] duration-500"
            style={{ width: `${((stage + 1) / total) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
