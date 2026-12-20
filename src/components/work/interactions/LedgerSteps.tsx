"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LedgerInteraction } from "@/content/types";
import { cx } from "@/lib/utils";

export function LedgerSteps({ data }: { data: LedgerInteraction }) {
  const [step, setStep] = useState(0);
  const current = data.steps[step];
  const total = data.steps.length;

  return (
    <div>
      <ol className="flex flex-wrap gap-1.5">
        {data.steps.map((item, index) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => setStep(index)}
              aria-pressed={index === step}
              className={cx(
                "inline-flex min-h-9 items-center gap-2 rounded-full border px-3 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                index === step
                  ? "border-warm bg-warm text-[var(--color-warm-ink)]"
                  : index < step
                    ? "border-warm/40 text-warm"
                    : "border-line text-muted hover:border-line-strong hover:text-ink",
              )}
            >
              <span aria-hidden="true">{index + 1}</span>
              {item.label}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid grid-cols-1 gap-4 [&>*]:min-w-0 md:grid-cols-[1fr_1.1fr]">
        <div className="rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5">
          <p className="label">
            Step {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
            {current.label}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted" aria-live="polite">
            {current.detail}
          </p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn btn-ghost !min-h-9 !px-3 !text-xs disabled:opacity-35"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
              disabled={step === total - 1}
              className="btn btn-ghost !min-h-9 !px-3 !text-xs disabled:opacity-35"
            >
              Next
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5">
          <p className="label">Ledger excerpt · synthetic amounts</p>
          <dl key={step} className="ledger-rows mt-3">
            {current.rows.map((row, index) => {
              const emphasis = index === current.rows.length - 1;
              return (
                <div
                  key={row.label}
                  className={cx(
                    "flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0",
                    emphasis && "pt-3 font-medium",
                  )}
                >
                  <dt
                    className={cx(
                      "text-sm",
                      emphasis ? "text-ink" : "text-muted",
                    )}
                  >
                    {row.label}
                  </dt>
                  <dd
                    className={cx(
                      "font-mono text-sm tabular-nums",
                      emphasis ? "text-warm" : "text-ink",
                    )}
                  >
                    {row.value}
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-warm transition-[width] duration-500"
              style={{ width: `${((step + 1) / total) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
