"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One Lenis instance, one driver.
 *
 * Lenis is only created for fine pointers with motion allowed. GSAP's ticker
 * drives `raf`; ScrollTrigger updates on Lenis scroll. A module-level reference
 * lets dialogs coordinate scroll locking without re-rendering the tree.
 */

let activeLenis: Lenis | null = null;
let scrollLocks = 0;

export function lockScroll(): void {
  if (typeof document === "undefined") return;
  scrollLocks += 1;
  document.documentElement.style.overflow = "hidden";
  activeLenis?.stop();
}

export function unlockScroll(): void {
  if (typeof document === "undefined") return;
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks > 0) return;
  document.documentElement.style.overflow = "";
  activeLenis?.start();
}

export function scrollToTop(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  } else if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const query = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    let dispose = () => {};
    let disposed = false;

    function sync() {
      dispose();
      activeLenis = null;

      if (!query.matches) {
        ScrollTrigger.refresh();
        return;
      }

      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.1,
        anchors: true,
        stopInertiaOnNavigate: true,
      });

      const onScroll = () => ScrollTrigger.update();
      const tick = (seconds: number) => lenis.raf(seconds * 1000);

      lenis.on("scroll", onScroll);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tick);

      activeLenis = lenis;
      ScrollTrigger.refresh();

      dispose = () => {
        gsap.ticker.remove(tick);
        lenis.off("scroll", onScroll);
        if (scrollLocks > 0) {
          scrollLocks = 0;
          document.documentElement.style.overflow = "";
        }
        lenis.destroy();
        if (activeLenis === lenis) activeLenis = null;
        dispose = () => {};
      };
    }

    sync();
    query.addEventListener("change", sync);

    const onFontsReady = () => {
      if (!disposed) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(onFontsReady).catch(() => {});

    return () => {
      disposed = true;
      query.removeEventListener("change", sync);
      dispose();
    };
  }, []);

  // New route: layout height changed, so re-measure after paint.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      activeLenis?.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
