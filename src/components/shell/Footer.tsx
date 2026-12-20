"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Briefcase, CodeXml, GitBranch } from "lucide-react";
import { navItems, secondaryNav, site } from "@/lib/site";
import { profile } from "@/content/profile";
import { coordinatesLabel } from "@/lib/utils";

/**
 * Footer keeps the "signal" metaphor literal: a live UTC clock and the local
 * coordinates, both labelled, plus the same honest link set used everywhere.
 */
export function Footer() {
  const pathname = usePathname();
  const [clock, setClock] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "UTC",
          hour12: false,
        }),
      );
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative mt-auto border-t border-line bg-canvas/60">
      <div className="container-page py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="group inline-flex items-baseline gap-1.5"
              aria-label={`${profile.name} — home`}
            >
              <span className="font-display text-xl font-medium tracking-tight text-ink">
                KG
              </span>
              <span className="text-signal transition-transform duration-300 group-hover:scale-125">
                .
              </span>
            </Link>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted">
              {profile.positioning}
            </p>
            <p className="label mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-2">
                <span className="status-dot" aria-hidden="true" />
                {clock ? `${clock} UTC` : "— UTC"}
              </span>
              <span>{coordinatesLabel()}</span>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:grid-cols-1">
            <div>
              <p className="label">Navigate</p>
              <ul className="mt-3 space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`)
                          ? "page"
                          : undefined
                      }
                      className="text-sm text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-signal"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label">More</p>
              <ul className="mt-3 space-y-2">
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-2 transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-3 space-y-3">
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  <GitBranch className="size-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight
                    className="size-3 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  <Briefcase className="size-4" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight
                    className="size-3 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  <CodeXml className="size-4" aria-hidden="true" />
                  LeetCode
                  <ArrowUpRight
                    className="size-3 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
            <p className="mt-6 max-w-[30ch] text-xs leading-relaxed text-muted">
              {site.shortDescription}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name}. Built and maintained by hand.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
            Next.js · GSAP · Signal Graphite
          </p>
        </div>
      </div>
    </footer>
  );
}
