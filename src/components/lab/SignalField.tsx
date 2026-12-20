"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cx } from "@/lib/utils";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * Pointer-reactive dot field with an optional automatic orbit.
 *
 * Continuous motion is on by default only when reduced motion is not
 * requested, and can always be paused. Moving the pointer takes manual control
 * of the spotlight. Without any interaction it is a static dot grid.
 */
export function SignalField() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const reduced = useReducedMotion();
  const playing = !reduced && !userPaused;

  const placeAt = (clientX: number, clientY: number) => {
    const el = fieldRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    el.style.setProperty("--sx", `${x}px`);
    el.style.setProperty("--sy", `${y}px`);
  };

  const takeManualControl = () => {
    if (playing) setUserPaused(true);
    setInteracted(true);
  };

  return (
    <div>
      <div
        ref={fieldRef}
        className={cx("lab-field", playing && "is-playing")}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          takeManualControl();
          placeAt(event.clientX, event.clientY);
        }}
        onPointerDown={(event) => {
          takeManualControl();
          placeAt(event.clientX, event.clientY);
        }}
      >
        <div className="lab-spot" aria-hidden="true" />
        <div className="lab-spot-dots" aria-hidden="true" />
        <p className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2/70">
          {interacted ? "manual — pointer" : playing ? "auto orbit" : "static"}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[52ch] text-xs leading-relaxed text-muted">
          {playing
            ? "The spotlight drifts on its own. Move your pointer over the field to take control."
            : interacted
              ? "Manual mode: the spotlight follows your pointer and stays where you leave it."
              : "Motion is paused or reduced. The field is a still grid; move your pointer to light it up."}
        </p>
        <button
          type="button"
          onClick={() => {
            setInteracted(false);
            setUserPaused((value) => !value);
          }}
          disabled={reduced}
          className="btn btn-ghost !min-h-9 !px-3.5 !text-xs disabled:opacity-40"
          aria-pressed={playing}
        >
          {playing ? (
            <>
              <Pause className="size-3.5" aria-hidden="true" />
              Pause drift
            </>
          ) : (
            <>
              <Play className="size-3.5" aria-hidden="true" />
              Resume drift
            </>
          )}
        </button>
      </div>
    </div>
  );
}
