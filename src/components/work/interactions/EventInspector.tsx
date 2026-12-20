"use client";

import { useState } from "react";
import { Radio, ShieldAlert, ShieldCheck } from "lucide-react";
import type { EventStreamInteraction } from "@/content/types";
import { cx } from "@/lib/utils";

const severityStyle = {
  low: "border-line-strong text-ink-2",
  medium: "border-warm/50 text-warm",
  high: "border-danger/50 text-danger",
} as const;

const severityIcon = {
  low: Radio,
  medium: ShieldCheck,
  high: ShieldAlert,
} as const;

/**
 * Event inspector: pick a synthetic normalized event and read the fields that
 * the detection rules would actually consume, including the explanation.
 */
export function EventInspector({ data }: { data: EventStreamInteraction }) {
  const [selectedId, setSelectedId] = useState(data.events[0]?.id ?? "");
  const selected =
    data.events.find((event) => event.id === selectedId) ?? data.events[0];

  if (!selected) return null;
  const Icon = severityIcon[selected.severity];

  return (
    <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1fr_1.05fr]">
      <ul className="space-y-1.5" aria-label="Synthetic events">
        {data.events.map((event) => {
          const active = event.id === selected.id;
          return (
            <li key={event.id}>
              <button
                type="button"
                onClick={() => setSelectedId(event.id)}
                aria-pressed={active}
                className={cx(
                  "flex w-full items-center gap-3 rounded-[var(--radius-control)] border px-3.5 py-3 text-left transition-colors",
                  active
                    ? "border-signal/60 bg-signal/[0.07]"
                    : "border-line bg-canvas-alt/50 hover:border-line-strong",
                )}
              >
                <span
                  className={cx(
                    "font-mono text-[10px] uppercase tracking-[0.1em]",
                    active ? "text-signal" : "text-muted",
                  )}
                >
                  {event.id}
                </span>
                <span className="min-w-0 flex-1 break-all text-left font-mono text-[11px] leading-relaxed text-ink">
                  {event.raw}
                </span>
                <span
                  className={cx(
                    "shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
                    severityStyle[event.severity],
                  )}
                >
                  {event.severity}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        className="rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5"
        aria-live="polite"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label">Normalized event · {selected.id}</p>
            <p className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
              {selected.signal}
            </p>
          </div>
          <span
            className={cx(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em]",
              severityStyle[selected.severity],
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {selected.severity}
          </span>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line text-sm">
          <div className="bg-canvas p-3">
            <dt className="label">Source</dt>
            <dd className="mt-1 font-mono text-xs text-ink">{selected.source}</dd>
          </div>
          <div className="bg-canvas p-3">
            <dt className="label">Fingerprint</dt>
            <dd className="mt-1 font-mono text-xs text-ink">{selected.group}</dd>
          </div>
          <div className="col-span-2 bg-canvas p-3">
            <dt className="label">Raw observation</dt>
            <dd className="mt-1 break-words font-mono text-xs text-ink">
              {selected.raw}
            </dd>
          </div>
        </dl>

        <div className="mt-4 border-t border-line pt-4">
          <p className="label">Why it was grouped or flagged</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {selected.reason}
          </p>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Synthetic sample. Severity is rule output for the demonstration, not a
          real security verdict.
        </p>
      </div>
    </div>
  );
}
