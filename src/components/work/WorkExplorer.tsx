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

export function WorkExplorer({
  curated,
  all,
}: {
  curated: Project[];
  all: Project[];
}) {
  const [state, setState] = useState<WorkFilterState>({
    category: ALL_CATEGORY,
    query: "",
  });
  const [showAll, setShowAll] = useState(false);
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

  const pool = showAll ? all : curated;
  const counts = useMemo(() => categoryCounts(pool), [pool]);
  const results = useMemo(() => filterProjects(pool, state), [pool, state]);

  const update = (patch: Partial<WorkFilterState>) =>
    setState((current) => ({ ...current, ...patch }));

  const clear = () => setState({ category: ALL_CATEGORY, query: "" });

  return (
    <div>
      {/* Controls ------------------------------------------------------- */}
      <div className="panel p-4 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-pressed={showAll}
              className={cx(
                "btn !min-h-10 !px-3.5 !text-[0.8125rem]",
                showAll ? "btn-primary" : "btn-ghost",
              )}
            >
              {showAll
                ? `Showing all ${all.length} — hide archive`
                : `Show archive (${all.length - curated.length} more)`}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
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
      </div>

      {/* Result summary ------------------------------------------------ */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="label" aria-live="polite">
          {results.length} of {pool.length}{" "}
          {pool.length === 1 ? "project" : "projects"}
          {state.category !== ALL_CATEGORY
            ? ` · ${CATEGORIES.find((c) => c.id === state.category)?.label}`
            : ""}
          {state.query ? ` · “${state.query.trim()}”` : ""}
        </p>
        {state.category !== ALL_CATEGORY || state.query ? (
          <button
            type="button"
            onClick={clear}
            className="label text-signal underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {/* Grid ---------------------------------------------------------- */}
      {results.length > 0 ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((project) => (
            <li key={project.slug} className="h-full">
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
            {!showAll
              ? "Try, or include the archive projects to widen the search."
              : "Try a broader term, or reset the category."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={clear} className="btn btn-primary">
              Reset filters
            </button>
            {!showAll ? (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="btn btn-ghost"
              >
                Include archive projects
              </button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
