"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { SignalLens } from "./SignalLens";

const SignalLensScene = dynamic(() => import("./SignalLensScene"), {
  ssr: false,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(window.WebGLRenderingContext && gl);
  } catch {
    return false;
  }
}

/**
 * Static-first stage.
 *
 * 1. The SVG lens renders on the server and is always present.
 * 2. The 3D layer mounts after idle on touch and desktop alike, when motion
 *    is allowed, WebGL is available and while the stage is on screen.
 * 3. If any condition fails, nothing is missing — the static lens remains.
 */
export function SignalLensStage() {
  const host = useRef<HTMLDivElement>(null);
  const [mount3d, setMount3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = host.current;
    if (!node) return;

    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    if (!motionOk || !supportsWebGL()) return;

    let cancelled = false;
    let timer = 0;

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => {
          if (!cancelled) setMount3d(true);
        }, { timeout: 2200 })
      : (timer = window.setTimeout(() => {
          if (!cancelled) setMount3d(true);
        }, 1400));

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (window.cancelIdleCallback && typeof idle === "number") {
        window.cancelIdleCallback(idle);
      }
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={host} className="relative">
      <SignalLens />

      {mount3d ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: ready && visible ? 1 : 0 }}
        >
          <SignalLensScene active={visible} onReady={() => setReady(true)} />
        </div>
      ) : null}
    </div>
  );
}
