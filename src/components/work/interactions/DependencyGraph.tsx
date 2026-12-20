"use client";

import { useMemo, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import type { DependencyGraphInteraction } from "@/content/types";
import { cx } from "@/lib/utils";

const W = 800;
const H = 400;

function computeDistances(data: DependencyGraphInteraction) {
  const adjacency = new Map<string, string[]>();
  for (const node of data.nodes) adjacency.set(node.id, []);
  for (const [from, to] of data.edges) adjacency.get(from)?.push(to);

  const distance = new Map<string, number>();
  distance.set(data.root, 0);
  const queue = [data.root];
  while (queue.length) {
    const current = queue.shift()!;
    const depth = distance.get(current)!;
    for (const next of adjacency.get(current) ?? []) {
      if (!distance.has(next)) {
        distance.set(next, depth + 1);
        queue.push(next);
      }
    }
  }
  return distance;
}

/**
 * Bounded cascade explorer. "Run cascade" computes reachability from the root
 * up to the configured depth in the browser — the same rule the case study
 * describes, at schematic scale.
 */
export function DependencyGraph({ data }: { data: DependencyGraphInteraction }) {
  const distances = useMemo(() => computeDistances(data), [data]);
  const [selected, setSelected] = useState(data.root);
  const [ran, setRan] = useState(false);

  const nodeById = useMemo(
    () => new Map(data.nodes.map((node) => [node.id, node])),
    [data.nodes],
  );

  const isReached = (id: string) => {
    const d = distances.get(id);
    return d !== undefined && d <= data.maxDepth;
  };
  const isBeyond = (id: string) => {
    const d = distances.get(id);
    return d !== undefined && d > data.maxDepth;
  };
  const isUnreachable = (id: string) => !distances.has(id);

  const reached = data.nodes.filter((node) => isReached(node.id));
  const skipped = data.nodes.filter(
    (node) => !isReached(node.id) && distances.has(node.id),
  );

  const selectedNode = nodeById.get(selected);
  const selectedDistance = distances.get(selected);

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.45fr_1fr]">
        {/* Graph canvas */}
        <div className="rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-2 sm:p-3">
          <div className="relative aspect-[2/1] min-h-[230px] w-full">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {data.edges.map(([from, to], index) => {
                const a = nodeById.get(from);
                const b = nodeById.get(to);
                if (!a || !b) return null;
                const active = ran && isReached(from) && isReached(to);
                const blocked =
                  ran && (!isReached(from) || !isReached(to));
                return (
                  <line
                    key={`${from}-${to}-${index}`}
                    x1={a.x * 100}
                    y1={a.y * 100}
                    x2={b.x * 100}
                    y2={b.y * 100}
                    stroke={active ? "var(--color-signal)" : "var(--color-line-strong)"}
                    strokeOpacity={active ? 0.75 : blocked ? 0.14 : 0.38}
                    strokeWidth={active ? 1.6 : 1}
                    strokeDasharray={active ? undefined : "3 5"}
                  />
                );
              })}
            </svg>

            {data.nodes.map((node) => {
              const reached = ran && isReached(node.id);
              const beyond = ran && isBeyond(node.id);
              const unreachable = ran && isUnreachable(node.id);
              const isSelected = selected === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelected(node.id)}
                  aria-pressed={isSelected}
                  className={cx(
                    "absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-1 font-mono text-[9px] leading-none tracking-wide transition-all duration-300 focus-visible:z-20 sm:px-2.5 sm:py-1.5 sm:text-[10px]",
                    isSelected
                      ? "border-signal bg-signal text-signal-ink shadow-[0_0_0_4px_rgba(117,245,207,0.16)]"
                      : reached
                        ? "border-signal/70 bg-canvas text-signal"
                        : beyond
                          ? "border-warm/60 bg-canvas text-warm"
                          : unreachable
                            ? "border-line bg-canvas text-muted opacity-40"
                            : "border-line-strong bg-canvas text-ink-2 hover:border-signal/60 hover:text-ink",
                  )}
                  style={{ left: `${(node.x / 8) * 100}%`, top: `${(node.y / 4) * 100}%` }}
                >
                  {node.label}
                  {ran && reached ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 size-2 rounded-full bg-signal"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line px-2 pt-3">
            <span className="label flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-ink-2" aria-hidden="true" />
              Node
            </span>
            <span className="label flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Expanded
            </span>
            <span className="label flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-warm" aria-hidden="true" />
              Beyond depth bound
            </span>
            <span className="label ml-auto">Max depth {data.maxDepth}</span>
          </div>
        </div>

        {/* Inspector */}
        <div className="flex flex-col rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-5">
          <p className="label">Inspector</p>
          <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
            {selectedNode?.label}
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {selectedDistance === undefined
              ? "Not reachable from root"
              : `Depth ${selectedDistance} from ${nodeById.get(data.root)?.label}`}
          </p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted" aria-live="polite">
            {data.inspector[selected] ??
              "No inspector note was provided for this node."}
          </p>

          {ran && isBeyond(selected) ? (
            <p className="mt-3 rounded-md border border-warm/40 bg-warm/10 px-3 py-2 text-xs leading-relaxed text-warm">
              Cascade stopped before this node. It was reported as skipped, not
              silently dropped.
            </p>
          ) : null}
          {ran && isReached(selected) ? (
            <p className="mt-3 rounded-md border border-signal/40 bg-signal/10 px-3 py-2 text-xs leading-relaxed text-signal">
              Visited exactly once by the bounded cascade.
            </p>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            <button
              type="button"
              onClick={() => setRan(true)}
              className="btn btn-primary !min-h-10 !px-4 !text-sm"
            >
              <Play className="size-3.5" aria-hidden="true" />
              Run cascade
            </button>
            <button
              type="button"
              onClick={() => {
                setRan(false);
                setSelected(data.root);
              }}
              className="btn btn-ghost !min-h-10 !px-4 !text-sm"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted" aria-live="polite">
        {ran
          ? `Cascade from ${nodeById.get(data.root)?.label}: ${reached.length} of ${data.nodes.length} nodes reachable within depth ${data.maxDepth}. Reached: ${reached
              .map((n) => n.label)
              .join(", ")}. Skipped beyond bound: ${
              skipped.length ? skipped.map((n) => n.label).join(", ") : "none"
            }.`
          : "Select any node to inspect its role, then run the cascade to see which records are reached and which stop at the depth bound."}
      </p>
    </div>
  );
}
