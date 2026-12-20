"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { navItems, secondaryNav } from "@/lib/site";
import { profile } from "@/content/profile";
import { socialMeta } from "@/content/profile";
import { lockScroll, unlockScroll } from "@/components/motion/MotionProvider";

export function MobileNavigation({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    lockScroll();
    return () => {
      unlockScroll();
      if (dialog.open) dialog.close();
    };
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <dialog
      ref={dialogRef}
      className="nav-sheet no-print"
      aria-label="Site navigation"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="flex min-h-svh flex-col px-[var(--page-gutter)] pb-8 pt-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-baseline gap-1.5"
            aria-label={`${profile.name} — home`}
          >
            <span className="font-display text-lg font-medium tracking-tight">
              KG
            </span>
            <span className="text-signal">.</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost !min-h-11 !px-3"
            aria-label="Close navigation"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="text-sm">Close</span>
          </button>
        </div>

        <nav aria-label="Primary" className="mt-10 flex-1">
          <ul>
            {navItems.map((item, index) => (
              <li
                key={item.href}
                className="nav-sheet-item"
                style={{ animationDelay: `${70 + index * 55}ms` }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group flex items-baseline gap-4 border-b border-line py-4"
                >
                  <span className="label w-6 shrink-0">{item.index}</span>
                  <span className="display text-[clamp(2rem,9vw,2.75rem)] text-ink">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="ml-auto size-4 self-center text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="nav-sheet-item mt-8 space-y-6"
          style={{ animationDelay: "360ms" }}
        >
          <div className="flex flex-wrap gap-3">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="btn btn-ghost"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socialMeta.map((social) => (
              <li key={social.key}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-mono text-xs uppercase tracking-[0.14em] text-ink-2"
                >
                  {social.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <p className="label">
            Software Engineer · Systems Builder
          </p>
        </div>
      </div>
    </dialog>
  );
}
