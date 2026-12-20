"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Search } from "lucide-react";
import { navItems } from "@/lib/site";
import { profile } from "@/content/profile";
import type { SearchEntry } from "@/lib/search";
import { cx } from "@/lib/utils";
import { CommandPalette } from "./CommandPalette";
import { MobileNavigation } from "./MobileNavigation";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getScrolled() {
  return window.scrollY > 8;
}

export function Header({ entries }: { entries: SearchEntry[] }) {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolled,
    () => false,
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = Boolean(
        target?.closest("input, textarea, select, [contenteditable='true']"),
      );

      if (
        (event.key === "k" || event.key === "K") &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      if (
        event.key === "/" &&
        !isTyping &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cx(
          "no-print sticky top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-line bg-canvas/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link
            href="/"
            aria-label={`${profile.name} — home`}
            className="group flex items-baseline gap-1.5"
          >
            <span className="font-display text-lg font-medium tracking-tight text-ink">
              KG
            </span>
            <span className="text-signal transition-transform duration-300 group-hover:scale-125">
              .
            </span>
            <span className="label ml-2 hidden lg:block">
              Systems in Motion
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "nav-underline relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                        active
                          ? "text-ink"
                          : "text-ink-2 hover:text-ink",
                      )}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="size-1 rounded-full bg-signal"
                        />
                      )}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink sm:flex"
              aria-label="Search pages and projects"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="rounded border border-line px-1 font-mono text-[10px] leading-4">
                /
              </kbd>
            </button>

            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm text-ink transition-colors hover:border-signal/50 hover:text-signal sm:flex"
            >
              Contact
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink md:hidden"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="mobile-navigation"
            >
              <Menu className="size-4" aria-hidden="true" />
              Menu
            </button>
          </div>
        </div>
      </header>

      {paletteOpen && (
        <CommandPalette
          entries={entries}
          onClose={() => setPaletteOpen(false)}
        />
      )}

      {menuOpen && (
        <div id="mobile-navigation">
          <MobileNavigation onClose={() => setMenuOpen(false)} />
        </div>
      )}
    </>
  );
}
