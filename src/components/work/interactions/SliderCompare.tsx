"use client";

import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import type { SliderInteraction } from "@/content/types";
import { clamp } from "@/lib/utils";

const roofs = [
  "M104 96 L348 72 L386 206 L86 222 Z",
  "M422 112 L624 92 L672 232 L404 238 Z",
  "M204 258 L472 248 L516 388 L168 390 Z",
];

function Scene({ mode }: { mode: "source" | "stitch" }) {
  const stitch = mode === "stitch";
  return (
    <svg viewBox="0 0 720 420" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`scene-bg-${mode}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-canvas-alt)" />
          <stop offset="100%" stopColor="var(--color-surface)" />
        </linearGradient>
        <linearGradient id={`roof-${mode}`} x1="0" y1="0" x2="1" y2="1">
          {stitch ? (
            <>
              <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.62" />
              <stop offset="55%" stopColor="var(--color-spectral)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--color-aurora)" stopOpacity="0.5" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="var(--color-surface)" />
              <stop offset="100%" stopColor="var(--color-elevated)" />
            </>
          )}
        </linearGradient>
        <filter id={`soft-${mode}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={stitch ? 5 : 0} />
        </filter>
        <pattern
          id={`hatch-${mode}`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <line x1="0" y1="0" x2="0" y2="12" stroke="var(--color-ink)" strokeOpacity="0.06" />
        </pattern>
      </defs>

      <rect width="720" height="420" fill={`url(#scene-bg-${mode})`} />

      {/* ground streets */}
      <g stroke="var(--color-ink-2)" strokeOpacity="0.08" fill="none">
        <path d="M0 238 H720 M396 0 V420 M0 60 H720" />
      </g>

      {stitch ? (
        <g filter={`url(#soft-${mode})`} opacity="0.55">
          {roofs.map((d) => (
            <path key={d} d={d} fill="var(--color-signal)" />
          ))}
        </g>
      ) : null}

      <g>
        {roofs.map((d) => (
          <path
            key={d}
            d={d}
            fill={`url(#roof-${mode})`}
            stroke={stitch ? "var(--color-signal-edge)" : "var(--color-line-strong)"}
            strokeOpacity={stitch ? 0.7 : 0.75}
            strokeWidth="1.2"
          />
        ))}
        {roofs.map((d) => (
          <path key={`hatch-${d}`} d={d} fill={`url(#hatch-${mode})`} />
        ))}
      </g>

      {/* roof detail: water tanks / vents */}
      <g fill={stitch ? "var(--color-ink)" : "var(--color-canvas-alt)"} opacity={stitch ? 0.55 : 0.7}>
        <rect x="180" y="130" width="30" height="22" rx="2" />
        <rect x="560" y="152" width="26" height="20" rx="2" />
        <rect x="336" y="310" width="34" height="26" rx="2" />
      </g>

      {stitch ? (
        <>
          {/* weighted gaussian contour rings over the centre roof */}
          <g fill="none" stroke="var(--color-ink)" strokeOpacity="0.3">
            <ellipse cx="350" cy="322" rx="92" ry="34" />
            <ellipse cx="350" cy="322" rx="64" ry="23" strokeOpacity="0.42" />
            <ellipse cx="350" cy="322" rx="36" ry="13" strokeOpacity="0.55" />
          </g>
          <circle cx="350" cy="322" r="4" fill="var(--color-ink)" />
          {/* weight curve */}
          <g transform="translate(540 356)">
            <path
              d="M0 34 C14 34 16 4 32 4 C48 4 50 34 64 34"
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="1.6"
            />
            <line x1="0" y1="34" x2="64" y2="34" stroke="var(--color-signal)" strokeOpacity="0.3" />
            <text x="4" y="-6" fill="var(--color-signal)" fontSize="8" fontFamily="monospace" letterSpacing="1.4">
              w(x)
            </text>
          </g>
        </>
      ) : (
        <g stroke="var(--color-muted)" strokeOpacity="0.55" strokeDasharray="4 6" strokeWidth="1">
          {[120, 240, 360, 480, 600].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="420" />
          ))}
          {[140, 280].map((y) => (
            <line key={y} x1="0" y1={y} x2="720" y2={y} />
          ))}
        </g>
      )}
    </svg>
  );
}

/**
 * Accessible before/after comparison. Pointer drag, touch and keyboard all
 * move the same amount state; labels explain which side is which.
 */
export function SliderCompare({ data }: { data: SliderInteraction }) {
  const [pos, setPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromPointer = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100, 4, 96));
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("[data-slider-handle]")) return;
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setFromPointer(event.clientX);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    setFromPointer(event.clientX);
  };

  const endDrag = () => {
    dragging.current = false;
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 3;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setPos((value) => clamp(value - step, 4, 96));
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setPos((value) => clamp(value + step, 4, 96));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPos(4);
    } else if (event.key === "End") {
      event.preventDefault();
      setPos(96);
    }
  };

  return (
    <div>
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative aspect-[12/7] w-full touch-none select-none overflow-hidden rounded-[var(--radius-control)] border border-line bg-canvas-alt"
      >
        <Scene mode="source" />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        >
          <Scene mode="stitch" />
        </div>

        {/* side labels */}
        <p className="pointer-events-none absolute left-3 top-3 rounded-md border border-line bg-canvas/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-2 backdrop-blur">
          {data.leftLabel}
        </p>
        <p className="pointer-events-none absolute right-3 top-3 rounded-md border border-signal/40 bg-canvas/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-signal backdrop-blur">
          {data.rightLabel}
        </p>

        {/* divider */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-ink"
          style={{ left: `${pos}%` }}
        >
          <div
            data-slider-handle
            role="slider"
            tabIndex={0}
            aria-label="Reveal weighted stitch over source tiles"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${data.leftLabel} on the left, ${data.rightLabel} on the right`}
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border border-ink bg-canvas text-ink shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-colors hover:border-signal hover:text-signal"
          >
            <ChevronsLeftRight className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted sm:max-w-[60ch]">
          {data.caption}
        </p>
        <label className="flex items-center gap-2 whitespace-nowrap">
          <span className="label">Split</span>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(pos)}
            onChange={(event) => setPos(Number(event.target.value))}
            aria-label="Move comparison divider"
            className="h-1 w-32 accent-[var(--color-signal)]"
          />
        </label>
      </div>
    </div>
  );
}
