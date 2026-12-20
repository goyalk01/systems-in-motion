"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/content/profile";

/**
 * Copy-to-clipboard control for the public email address. Falls back to a
 * plain instruct-and-mailto message when the Clipboard API is unavailable.
 */
export function CopyEmail({ email = profile.email }: { email?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function onCopy() {
    if (timer.current) window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onCopy}
        className="btn btn-ghost !min-h-11 !px-4 !text-sm"
        aria-label={`Copy email address ${email}`}
      >
        {state === "copied" ? (
          <Check className="size-4 text-signal" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" aria-live="polite" className="text-xs text-muted">
        {state === "copied" ? (
          "Email address copied to clipboard."
        ) : state === "failed" ? (
          <>
            Copy failed — select the address or{" "}
            <a href={`mailto:${email}`} className="text-signal underline underline-offset-4">
              open your mail app
            </a>
            .
          </>
        ) : null}
      </span>
    </span>
  );
}
