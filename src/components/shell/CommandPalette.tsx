"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import type { SearchEntry } from "@/lib/search";
import { lockScroll, unlockScroll } from "@/components/motion/MotionProvider";
import { cx } from "@/lib/utils";

/**
 * Mounted only while open. Using a native <dialog> gives focus trapping,
 * Escape handling and a real modal boundary without a custom implementation.
 */
export function CommandPalette({
  onClose,
  entries,
}: {
  onClose: () => void;
  entries: SearchEntry[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return entries;
    return entries.filter((entry) =>
      `${entry.title} ${entry.meta} ${entry.keywords} ${entry.group}`
        .toLowerCase()
        .includes(needle),
    );
  }, [entries, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    lockScroll();
    const id = requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      cancelAnimationFrame(id);
      unlockScroll();
      if (dialog.open) dialog.close();
    };
  }, []);

  const close = () => onClose();

  const go = (href: string) => {
    close();
    router.push(href);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) =>
        results.length ? (current + 1) % results.length : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) =>
        results.length ? (current - 1 + results.length) % results.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = results[active];
      if (target) go(target.href);
    }
  };

  const groups = ["Pages", "Work"] as const;

  return (
    <dialog
      ref={dialogRef}
      className="palette no-print"
      aria-label="Search pages and projects"
      onClose={close}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="flex max-h-[min(80svh,34rem)] flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-autocomplete="list"
            aria-activedescendant={
              results[active] ? `palette-option-${results[active].id}` : undefined
            }
            placeholder="Search projects, stacks, pages…"
            className="w-full bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-muted"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            ESC
          </kbd>
        </div>

        <div
          id="palette-results"
          role="listbox"
          aria-label="Search results"
          className="overflow-y-auto overscroll-contain p-2"
          data-lenis-prevent
        >
          {results.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm text-ink-2">
                No matches for “{query.trim()}”.
              </p>
              <p className="mt-2 text-xs text-muted">
                Try “payments”, “security”, “FastAPI” or “open source”.
              </p>
            </div>
          ) : (
            groups.map((group) => {
              const groupResults = results.filter(
                (entry) => entry.group === group,
              );
              if (!groupResults.length) return null;
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <p className="label px-3 pb-1 pt-2">{group}</p>
                  <ul>
                    {groupResults.map((entry) => {
                      const index = results.indexOf(entry);
                      const isActive = index === active;
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            id={`palette-option-${entry.id}`}
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActive(index)}
                            onClick={() => go(entry.href)}
                            className={cx(
                              "flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                              isActive ? "bg-elevated" : "hover:bg-surface",
                            )}
                          >
                            <span className="mt-0.5 flex-1">
                              <span className="flex items-center gap-2">
                                <span className="text-sm font-medium text-ink">
                                  {entry.title}
                                </span>
                                <ArrowUpRight
                                  className={cx(
                                    "size-3.5 text-muted transition-opacity",
                                    isActive ? "opacity-100" : "opacity-0",
                                  )}
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="mt-0.5 block break-words text-xs leading-relaxed text-muted">
                                {entry.meta}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
          <p className="label" aria-live="polite">
            {results.length} result{results.length === 1 ? "" : "s"}
          </p>
          <p className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:flex">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
          </p>
        </div>
      </div>
    </dialog>
  );
}
