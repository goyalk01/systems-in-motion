"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cx } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/**
 * Magnetic hover is a pointer enhancement only. Touch and reduced-motion users
 * get a normal link with no transform, and keyboard focus is never displaced.
 */
export function MagneticLink({
  href,
  children,
  className,
  strength = 0.22,
  external = false,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  external?: boolean;
  ariaLabel?: string;
}) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const outer = wrap.current;
      const el = inner.current;
      if (!outer || !el) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

      const onMove = (event: PointerEvent) => {
        const rect = outer.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      outer.addEventListener("pointermove", onMove);
      outer.addEventListener("pointerleave", onLeave);
      return () => {
        outer.removeEventListener("pointermove", onMove);
        outer.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: wrap },
  );

  const content = (
    <span ref={inner} className="inline-flex items-center gap-2 will-change-transform">
      {children}
    </span>
  );

  return (
    <span ref={wrap} className="inline-flex">
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cx(className)}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      ) : (
        <Link href={href} className={cx(className)} aria-label={ariaLabel}>
          {content}
        </Link>
      )}
    </span>
  );
}
