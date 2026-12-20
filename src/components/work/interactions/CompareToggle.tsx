"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import type { CompareInteraction } from "@/content/types";
import { cx } from "@/lib/utils";

export function CompareToggle({ data }: { data: CompareInteraction }) {
  const [side, setSide] = useState<"before" | "after">("after");
  const isAfter = side === "after";
  const items = isAfter ? data.after : data.before;
  const other = isAfter ? data.before : data.after;

  return (
    <div>
      <div
        className="inline-flex rounded-full border border-line bg-canvas-alt p-1"
        role="group"
        aria-label="Choose which side of the migration to inspect"
      >
        {(
          [
            ["before", data.beforeLabel],
            ["after", data.afterLabel],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setSide(value)}
            aria-pressed={side === value}
            className={cx(
              "min-h-9 rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
              side === value
                ? value === "after"
                  ? "bg-signal text-signal-ink"
                  : "bg-elevated text-ink"
                : "text-muted hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 [&>*]:min-w-0 md:grid-cols-2">
        <div
          className={cx(
            "rounded-[var(--radius-control)] border p-5 transition-colors duration-300",
            isAfter
              ? "border-signal/50 bg-signal/[0.06]"
              : "border-line bg-canvas-alt/60",
          )}
        >
          <p className="label flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cx(
                "size-1.5 rounded-full",
                isAfter ? "bg-signal" : "bg-muted",
              )}
            />
            {isAfter ? data.afterLabel : data.beforeLabel} · shown
          </p>
          <ul className="mt-4 space-y-3" aria-live="polite">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span
                  aria-hidden="true"
                  className={cx(
                    "mt-2 size-1.5 shrink-0 rounded-full",
                    isAfter ? "bg-signal" : "bg-muted",
                  )}
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-3 text-xs leading-relaxed text-muted">
            Other side: {other.length} statements from the{" "}
            {isAfter ? data.beforeLabel : data.afterLabel} stack.
          </p>
        </div>

        <div className="rounded-[var(--radius-control)] border border-line bg-canvas-alt/60 p-5">
          <p className="label">During the migration</p>
          <div className="mt-4 grid gap-5">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-ink">
                <ArrowLeftRight className="size-3.5 text-signal" aria-hidden="true" />
                What changed underneath
              </p>
              <ul className="mt-2.5 space-y-2">
                {data.changed.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-warm" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-ink">
                <span
                  aria-hidden="true"
                  className="h-px w-3.5 bg-signal"
                />
                What had to stay the same
              </p>
              <ul className="mt-2.5 space-y-2">
                {data.unchanged.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
