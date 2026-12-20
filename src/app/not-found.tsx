import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SignalLens } from "@/components/home/SignalLens";

export const metadata: Metadata = {
  title: "Signal lost",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70svh] items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-field pointer-events-none absolute inset-0 -z-10"
      />
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="label flex items-center gap-3 text-signal">
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
            404 · Signal lost
          </p>
          <h1 className="display mt-6 text-[clamp(3rem,8vw,6.5rem)] text-ink">
            This coordinate
            <br />
            holds no signal<span className="text-signal">.</span>
          </h1>
          <p className="prose-editorial mt-6">
            The page may have been moved, renamed, or never existed. The rest of
            the system is still online — pick a starting point below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link href="/work" className="btn btn-ghost">
              Browse the work
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-5 text-sm">
            {[
              { href: "/about", label: "About" },
              { href: "/journey", label: "Journey" },
              { href: "/open-source", label: "Open Source" },
              { href: "/lab", label: "Lab" },
              { href: "/contact", label: "Contact" },
              { href: "/resume", label: "Résumé" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline text-ink-2 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-lg opacity-90">
          <div className="lens-lost relative aspect-square w-full">
            <SignalLens />
            <span
              aria-hidden="true"
              className="lens-sweep pointer-events-none absolute inset-0 rounded-full"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="panel-flat inline-flex items-center gap-2.5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2 backdrop-blur">
              <span
                aria-hidden="true"
                className="pulse-dot relative size-2 rounded-full bg-warm text-warm"
              />
              No lock acquired
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
