"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CATEGORIES, type CategoryId, type Project } from "@/content/types";
import {
  ALL_CATEGORY,
  buildWorkQuery,
  categoryCounts,
  filterProjects,
  parseWorkParams,
  type WorkFilterState,
} from "@/lib/filters";
import { ProjectCard } from "./ProjectCard";
import { cx } from "@/lib/utils";

/**
 * Work explorer. Every project (flagship and archive) is in the pool from the
 * first paint, so all 14 are always shown unless the visitor narrows them with
 * a category or a search query. Filters still sync to the URL as before.
 */
export function WorkExplorer({ all }: { all: Project[] }) {
  const [state, setState] = useState<WorkFilterState>({
    category: ALL_CATEGORY,
    query: "",
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Deferred one frame so the prerendered default (all projects) is the
    // first paint; URL filters are then applied without a hydration mismatch.
    const id = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      setState(
        parseWorkParams({
          category: params.get("category") ?? undefined,
          q: params.get("q") ?? undefined,
        }),
      );
      setHydrated(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const query = buildWorkQuery(state);
    const next = `${window.location.pathname}${query}${window.location.hash}`;
    window.history.replaceState(null, "", next);
  }, [state, hydrated]);

  const counts = useMemo(() => categoryCounts(all), [all]);
  const results = useMemo(() => filterProjects(all, state), [all, state]);
  const flagshipCount = useMemo(
    () => all.filter((project) => project.featured).length,
    [all],
  );
  const ratio = all.length > 0 ? results.length / all.length : 0;
  const activeCategory = CATEGORIES.find((c) => c.id === state.category);
  const filtered = state.category !== ALL_CATEGORY || state.query.length > 0;

  const update = (patch: Partial<WorkFilterState>) =>
    setState((current) => ({ ...current, ...patch }));

  const clear = () => setState({ category: ALL_CATEGORY, query: "" });

  return (
    <div>
      {/* Controls --------------------------------------------------------- */}
      <div className="panel overflow-hidden">
        <div className="flex flex-col gap-4 p-4 md:p-5 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex-1">
            <span className="sr-only">Search projects</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={state.query}
              onChange={(event) => update({ query: event.target.value })}
              placeholder="Search by name, stack, category…"
              className="h-11 w-full rounded-[var(--radius-control)] border border-line bg-canvas-alt pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-line-strong focus:outline-none"
            />
            {state.query ? (
              <button
                type="button"
                onClick={() => update({ query: "" })}
                className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:text-ink"
                aria-label="Clear search"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </label>

          <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 lg:justify-end">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              {flagshipCount} flagship
            </span>
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-muted" aria-hidden="true" />
              {all.length - flagshipCount} archive
            </span>
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
            <span>all {all.length} shown</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 px-4 pb-4 md:px-5 md:pb-5" role="group" aria-label="Filter projects by category">
          <button
            type="button"
            onClick={() => update({ category: ALL_CATEGORY })}
            aria-pressed={state.category === ALL_CATEGORY}
            className={cx(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
              state.category === ALL_CATEGORY
                ? "border-signal bg-signal text-signal-ink"
                : "border-line text-ink-2 hover:border-line-strong hover:text-ink",
            )}
          >
            All
            <span className="opacity-60">{counts.all}</span>
          </button>
          {CATEGORIES.filter((category) => counts[category.id] > 0).map(
            (category) => {
              const active = state.category === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    update({ category: category.id as CategoryId })
                  }
                  aria-pressed={active}
                  className={cx(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                    active
                      ? "border-signal bg-signal text-signal-ink"
                      : "border-line text-ink-2 hover:border-line-strong hover:text-ink",
                  )}
                >
                  {category.label}
                  <span className="opacity-60">{counts[category.id]}</span>
                </button>
              );
            },
          )}
        </div>

        <div
          className="h-[3px] w-full bg-line/60"
          role="presentation"
          aria-hidden="true"
        >
          <span
            className="block h-full bg-gradient-to-r from-signal via-spectral to-aurora transition-[width] duration-500 ease-[var(--ease-soft)]"
            style={{ width: `${Math.max(ratio * 100, results.length ? 6 : 0)}%` }}
          />
        </div>
      </div>

      {/* Result summary --------------------------------------------------- */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="label" aria-live="polite">
          {results.length} of {all.length}{" "}
          {all.length === 1 ? "project" : "projects"}
          {state.category !== ALL_CATEGORY && activeCategory
            ? ` · ${activeCategory.label}`
            : ""}
          {state.query ? ` · “${state.query.trim()}”` : ""}
        </p>
        {filtered ? (
          <button
            type="button"
            onClick={clear}
            className="label text-signal underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {/* Grid ------------------------------------------------------------- */}
      {results.length > 0 ? (
        <ul
          key={results.map((project) => project.slug).join("|")}
          className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {results.map((project, index) => (
            <li
              key={project.slug}
              className="card-in h-full"
              style={{ animationDelay: `${Math.min(index * 42, 420)}ms` }}
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="panel mt-6 px-6 py-16 text-center">
          <p className="label">No matches</p>
          <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">
            Nothing in the archive fits that filter.
          </h3>
          <p className="mx-auto mt-3 max-w-[48ch] text-sm text-muted">
            All {all.length} projects are always included in the index — try a
            broader term or reset the category.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={clear} className="btn btn-primary">
              Reset filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
