"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cx } from "@/lib/utils";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

const tracks = [
  {
    name: "Signal",
    color: "var(--color-signal)",
    duration: "700ms",
    ease: "cubic-bezier(0.22, 1, 0.36, 1)",
    label: "power3.out · 700ms · settle fast",
  },
  {
    name: "Aurora",
    color: "var(--color-aurora)",
    duration: "1200ms",
    ease: "cubic-bezier(0.45, 0, 0.55, 1)",
    label: "power2.inOut · 1200ms · symmetric",
  },
  {
    name: "Spectral",
    color: "var(--color-spectral)",
    duration: "1000ms",
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    label: "back.out(1.4) · 1000ms · overshoot",
  },
] as const;

/**
 * Motion bench: compare three easing/duration pairings on the same short
 * travel. Runs only on request; can be paused; reduced-motion users see the
 * end state immediately.
 */
export function MotionBench() {
  const [runKey, setRunKey] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const apply = () => {
      const width = list.clientWidth;
      list.querySelectorAll<HTMLElement>("[data-track]").forEach((track) => {
        track.style.setProperty("--travel", `${Math.max(0, width - 38)}px`);
      });
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const run = () => {
    setRunKey((key) => key + 1);
    setPaused(false);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setPaused(false);
  };

  return (
    <div>
      <div ref={listRef} className="space-y-3">
        {tracks.map((track) => (
          <div key={track.name}>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm text-ink">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: track.color }}
                />
                {track.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {track.label}
              </span>
            </div>
            <div
              data-track
              className={cx(
                "bench-track",
                running && "is-running",
                paused && "is-paused",
              )}
              style={
                {
                  color: track.color,
                  "--bench-duration": track.duration,
                  "--bench-ease": track.ease,
                } as React.CSSProperties
              }
            >
              <span
                key={`${track.name}-${runKey}`}
                className="bench-dot"
                aria-hidden="true"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[52ch] text-xs leading-relaxed text-muted">
          {reduce
            ? "Reduced motion is on: the dots sit at their end position and the benchmark is skipped."
            : running && paused
              ? "Paused mid-flight. Resume to let the curves finish."
              : running
                ? "Running once. Compare how quickly each dot settles and how far the third one overshoots."
                : "Three dots, same distance, different timing. Press run to replay."}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => (running && !paused ? setPaused(true) : setPaused(false))}
            disabled={!running || reduce}
            className="btn btn-ghost !min-h-9 !px-3.5 !text-xs disabled:opacity-40"
          >
            {paused ? (
              <>
                <Play className="size-3.5" aria-hidden="true" />
                Resume
              </>
            ) : (
              <>
                <Pause className="size-3.5" aria-hidden="true" />
                Pause
              </>
            )}
          </button>
          <button
            type="button"
            onClick={run}
            disabled={reduce}
            className="btn btn-primary !min-h-9 !px-3.5 !text-xs disabled:opacity-40"
          >
            <Play className="size-3.5" aria-hidden="true" />
            Run {runKey > 0 ? "again" : "benchmark"}
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={!running}
            className="btn btn-ghost !min-h-9 !px-3 !text-xs disabled:opacity-40"
            aria-label="Reset benchmark"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
