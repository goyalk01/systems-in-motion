"use client";

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cx } from "@/lib/utils";

interface LabNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

const NODES: LabNode[] = [
  { id: "R", label: "request", x: 12, y: 50 },
  { id: "A", label: "plan", x: 27, y: 24 },
  { id: "B", label: "route", x: 27, y: 76 },
  { id: "C", label: "task 1", x: 47, y: 14 },
  { id: "D", label: "task 2", x: 47, y: 46 },
  { id: "E", label: "task 3", x: 47, y: 80 },
  { id: "F", label: "record 1", x: 67, y: 30 },
  { id: "G", label: "record 2", x: 67, y: 70 },
  { id: "H", label: "record 3", x: 84, y: 50 },
];

const EDGES: [string, string][] = [
  ["R", "A"],
  ["R", "B"],
  ["A", "C"],
  ["A", "D"],
  ["B", "D"],
  ["B", "E"],
  ["C", "D"],
  ["D", "F"],
  ["E", "G"],
  ["F", "H"],
  ["G", "H"],
  ["F", "E"],
];

const MAX_DEPTH = 4;

function traverse(depth: number) {
  const adjacency = new Map<string, string[]>();
  for (const node of NODES) adjacency.set(node.id, []);
  for (const [from, to] of EDGES) adjacency.get(from)?.push(to);

  const distance = new Map<string, number>([["R", 0]]);
  const order: string[] = ["R"];
  const queue = ["R"];
  let skippedRevisits = 0;

  while (queue.length) {
    const current = queue.shift()!;
    const d = distance.get(current)!;
    if (d >= depth) continue;
    for (const next of adjacency.get(current) ?? []) {
      if (!distance.has(next)) {
        distance.set(next, d + 1);
        order.push(next);
        queue.push(next);
      } else {
        skippedRevisits += 1;
      }
    }
  }

  return { distance, order, skippedRevisits };
}

export function CascadePlayground() {
  const [depth, setDepth] = useState(2);
  const { distance, order, skippedRevisits } = useMemo(
    () => traverse(depth),
    [depth],
  );

  const nodeById = useMemo(
    () => new Map(NODES.map((node) => [node.id, node])),
    [],
  );
  const reached = NODES.filter((node) => distance.has(node.id));
  const skipped = NODES.filter((node) => !distance.has(node.id));

  return (
    <div>
      <div className="relative aspect-[5/2] min-h-[230px] w-full overflow-hidden rounded-[var(--radius-control)] border border-line bg-canvas-alt/70">
        <svg
          viewBox="0 0 800 320"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {EDGES.map(([from, to], index) => {
            const a = nodeById.get(from)!;
            const b = nodeById.get(to)!;
            const active = distance.has(from) && distance.has(to);
            return (
              <line
                key={`${from}-${to}-${index}`}
                x1={a.x * 8}
                y1={a.y * 3.2}
                x2={b.x * 8}
                y2={b.y * 3.2}
                stroke={active ? "var(--color-signal)" : "var(--color-line-strong)"}
                strokeOpacity={active ? 0.7 : 0.3}
                strokeWidth={active ? 1.6 : 1}
                strokeDasharray={active ? undefined : "3 5"}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {NODES.map((node) => {
          const d = distance.get(node.id);
          const reachedNow = d !== undefined;
          return (
            <span
              key={node.id}
              className={cx(
                "absolute z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2 py-1 font-mono text-[9px] leading-none transition-all duration-300 sm:px-2.5 sm:py-1.5 sm:text-[10px]",
                reachedNow
                  ? "border-signal bg-signal text-signal-ink"
                  : "border-line-strong bg-canvas text-muted opacity-60",
              )}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              {node.label}
              {reachedNow ? (
                <span className="ml-1 opacity-70">·{d}</span>
              ) : null}
            </span>
          );
        })}

        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          synthetic 9-node graph
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5 [&>*]:min-w-0 md:grid-cols-[1fr_1fr]">
        <div>
          <label htmlFor="cascade-depth" className="label flex items-center justify-between">
            <span>Depth bound</span>
            <span className="text-signal">{depth}</span>
          </label>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDepth((d) => Math.max(0, d - 1))}
              disabled={depth === 0}
              className="flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-2 hover:border-line-strong hover:text-ink disabled:opacity-35"
              aria-label="Decrease depth bound"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <input
              id="cascade-depth"
              type="range"
              min={0}
              max={MAX_DEPTH}
              step={1}
              value={depth}
              onChange={(event) => setDepth(Number(event.target.value))}
              className="h-1 w-full accent-[var(--color-signal)]"
            />
            <button
              type="button"
              onClick={() => setDepth((d) => Math.min(MAX_DEPTH, d + 1))}
              disabled={depth === MAX_DEPTH}
              className="flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-2 hover:border-line-strong hover:text-ink disabled:opacity-35"
              aria-label="Increase depth bound"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Breadth-first from <span className="font-mono text-ink-2">request</span>.
            Each node is enqueued once; edges that point back at an already-seen
            node are counted and ignored.
          </p>
        </div>

        <div aria-live="polite">
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
            <div className="bg-canvas p-3">
              <p className="label">Reached</p>
              <p className="mt-1 font-display text-2xl font-medium tracking-tight text-signal">
                {reached.length}
                <span className="text-sm text-muted"> / {NODES.length}</span>
              </p>
            </div>
            <div className="bg-canvas p-3">
              <p className="label">Skipped</p>
              <p className="mt-1 font-display text-2xl font-medium tracking-tight text-warm">
                {skipped.length}
              </p>
            </div>
            <div className="bg-canvas p-3">
              <p className="label">Repeat edges</p>
              <p className="mt-1 font-display text-2xl font-medium tracking-tight text-ink">
                {skippedRevisits}
              </p>
            </div>
          </div>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
            <span className="text-ink-2">visit order </span>
            {order.map((id) => nodeById.get(id)?.label).join(" → ")}
          </p>
          {skipped.length > 0 ? (
            <p className="mt-2 text-xs leading-relaxed text-warm">
              Beyond bound: {skipped.map((node) => node.label).join(", ")} —
              reported as skipped, not silently dropped.
            </p>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-signal">
              Full graph reached. Repeat edges still kept the walk finite.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
