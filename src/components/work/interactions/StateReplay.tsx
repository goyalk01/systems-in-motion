"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { ReplayEventKind, StateReplayInteraction } from "@/content/types";
import { cx } from "@/lib/utils";

const kindStyles: Record<
  ReplayEventKind,
  { label: string; badge: string; dot: string }
> = {
  valid: {
    label: "accepted",
    badge: "border-signal/40 bg-signal/10 text-signal",
    dot: "bg-signal",
  },
  duplicate: {
    label: "duplicate",
    badge: "border-aurora/40 bg-aurora/10 text-aurora",
    dot: "bg-aurora",
  },
  invalid: {
    label: "rejected",
    badge: "border-danger/40 bg-danger/10 text-danger",
    dot: "bg-danger",
  },
  failure: {
    label: "rolled back",
    badge: "border-warm/40 bg-warm/10 text-warm",
    dot: "bg-warm",
  },
};

/**
 * Deterministic event replay. State only advances from the authored event
 * sequence — there is no simulated randomness or hidden side effect.
 */
export function StateReplay({ data }: { data: StateReplayInteraction }) {
  const [step, setStep] = useState(0);
  const currentState =
    step === 0 ? data.initial : data.events[step - 1].stateAfter;
  const stateMeta = data.states.find((s) => s.label === currentState);
  const last = step > 0 ? data.events[step - 1] : null;
  const done = step >= data.events.length;

  return (
    <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1fr_1.15fr]">
      {/* State + controls */}
      <div className="flex flex-col">
        <div className="flex flex-wrap gap-1.5">
          {data.states.map((state) => {
            const active = state.label === currentState;
            return (
              <span
                key={state.label}
                className={cx(
                  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  active
                    ? "border-signal bg-signal/10 text-signal"
                    : "border-line text-muted",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "size-1.5 rounded-full",
                    active ? "bg-signal" : "bg-line-strong",
                  )}
                />
                {state.label}
              </span>
            );
          })}
        </div>

        <div className="mt-4 flex-1 rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5">
          <p className="label">Current state</p>
          <p className="mt-2 font-display text-3xl font-medium tracking-tight text-ink" aria-live="polite">
            {currentState}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {stateMeta?.description}
          </p>

          <div className="mt-5 border-t border-line pt-4">
            <p className="label">Last event</p>
            {last ? (
              <div className="mt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-ink">{last.label}</span>
                  <span
                    className={cx(
                      "rounded border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]",
                      kindStyles[last.kind].badge,
                    )}
                  >
                    {kindStyles[last.kind].label}
                  </span>
                </div>
                <p className="mt-2 break-words rounded-md bg-canvas px-3 py-2 font-mono text-[11px] leading-relaxed text-ink-2">
                  {last.input}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {last.outcome}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted">
                No events applied. Step forward to send the first callback
                through the system.
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(s + 1, data.events.length))}
            disabled={done}
            className="btn btn-primary !min-h-10 !px-4 !text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {done ? "Sequence complete" : "Apply next event"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            disabled={step === 0}
            className="btn btn-ghost !min-h-10 !px-4 !text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Event log */}
      <ol className="space-y-1.5" aria-label="Event sequence">
        {data.events.map((event, index) => {
          const isApplied = index < step;
          const isNext = index === step;
          const style = kindStyles[event.kind];
          return (
            <li
              key={`${event.label}-${index}`}
              className={cx(
                "flex items-center gap-3 rounded-[var(--radius-control)] border px-3 py-2.5 transition-colors",
                isNext
                  ? "border-line-strong bg-surface"
                  : isApplied
                    ? "border-line bg-canvas-alt/60"
                    : "border-line/60 bg-transparent opacity-60",
              )}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border font-mono text-[9px]",
                  isApplied
                    ? "border-signal/50 bg-signal/10 text-signal"
                    : "border-line text-muted",
                )}
              >
                {isApplied ? "✓" : index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="break-words text-sm leading-snug text-ink">{event.label}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                    → {event.stateAfter}
                  </span>
                </span>
                <span className="mt-0.5 block break-words font-mono text-[10px] leading-relaxed text-muted">
                  {event.input}
                </span>
              </span>
              <span
                className={cx(
                  "hidden shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] sm:flex",
                  isApplied ? "text-ink-2" : "text-muted",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx("size-1.5 rounded-full", style.dot)}
                />
                {style.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
