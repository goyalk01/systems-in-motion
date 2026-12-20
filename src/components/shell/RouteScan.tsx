"use client";

import { usePathname } from "next/navigation";

/**
 * A lightweight route accent. It never blocks navigation, never hides content
 * and does nothing under reduced motion (handled in CSS).
 */
export function RouteScan() {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-[65] h-px overflow-hidden"
    >
      <div className="route-scan h-full w-full bg-signal" />
    </div>
  );
}
