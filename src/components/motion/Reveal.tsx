"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cx } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll reveal with a safe default: if motion is reduced or JS never runs,
 * content is visible. The `data-reveal` attribute is only used to mark nodes
 * that should animate; CSS does not hide them.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 18,
  start = "top 88%",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start, once: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cx(className)}>
      {children}
    </Tag>
  );
}

/**
 * Masked line reveal. Lines are authored explicitly rather than measured, so
 * variable fonts cannot produce a bad split and the markup stays readable.
 */
export function LineHeading({
  lines,
  as: Tag = "h1",
  className,
  lineClassName,
  delay = 0,
  scrub = false,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  scrub?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = el.querySelectorAll<HTMLElement>("[data-line-inner]");
        gsap.fromTo(
          targets,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.08,
            delay,
            scrollTrigger: scrub
              ? { trigger: el, start: "top 85%", once: true }
              : undefined,
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const Component = Tag as ElementType;

  return (
    <Component ref={ref} className={cx(className)}>
      {lines.map((line, index) => (
        <span className="line-mask" key={index}>
          <span data-line-inner className={cx("block", lineClassName)}>
            {line}
          </span>
        </span>
      ))}
    </Component>
  );
}
