import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Keyboard, Pause, Pointer, Timer } from "lucide-react";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { SignalField } from "@/components/lab/SignalField";
import { CascadePlayground } from "@/components/lab/CascadePlayground";
import { MotionBench } from "@/components/lab/MotionBench";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Small interactive demos from Krish Goyal’s Lab: a pointer-reactive signal field, a bounded graph cascade, and a motion easing bench — each with keyboard and reduced-motion paths.",
  alternates: { canonical: "/lab" },
};

const principles = [
  {
    icon: Pointer,
    title: "Direct manipulation",
    body: "If something looks interactive, dragging or pointing should affect it immediately — no hidden gesture required.",
  },
  {
    icon: Keyboard,
    title: "Keyboard parity",
    body: "Every slider and graph node is a real control with a focus ring, a label and arrow-key support.",
  },
  {
    icon: Pause,
    title: "Motion is optional",
    body: "Automatic motion can be paused, and the global reduced-motion path stops it without hiding content.",
  },
  {
    icon: Timer,
    title: "Short and meaningful",
    body: "These demos explain a rule — traversal bounds, spotlight tracking or easing character — rather than decorate a page.",
  },
];

export default function LabPage() {
  return (
    <div className="pb-24">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-14 md:py-20">
          <Eyebrow index="Lab / 05">Experiments in motion & interaction</Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 max-w-[16ch] text-ink"
            lines={[
              "Small demos,",
              <>
                real mechanics<span className="text-signal">.</span>
              </>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-8 text-lg">
              Three small interactive studies that reflect how the rest of the
              site is built: pointer-responsive but keyboard-complete,
              deterministic where it matters, and quiet when the visitor prefers
              reduced motion. Nothing here fakes a product feature.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container-page">
        {/* Principles ---------------------------------------------------- */}
        <section className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line py-0 md:grid-cols-4">
          {principles.map((item) => (
            <div key={item.title} className="bg-canvas-alt/80 p-5 md:p-6">
              <item.icon className="size-4 text-signal" aria-hidden="true" />
              <h2 className="mt-4 font-display text-lg font-medium tracking-tight text-ink">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </section>

        {/* Demo 01 ------------------------------------------------------- */}
        <section className="mt-14 border-t border-line pt-10" aria-labelledby="lab-field-title">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow index="Demo 01 / Hover">Signal field</Eyebrow>
                <h2
                  id="lab-field-title"
                  className="section-title mt-4"
                >
                  A dot grid that wakes up where you point.
                </h2>
              </div>
              <p className="label">CSS · pointer events · zero dependencies</p>
            </div>
            <p className="prose-editorial mt-4 max-w-[64ch] text-base">
              The base grid is static CSS. A spotlight layer tracks the pointer
              through two custom properties; an optional drift animation previews
              the same lighting while idle and can be paused at any time.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="panel p-4 md:p-6">
              <SignalField />
            </div>
          </Reveal>
        </section>

        {/* Demo 02 ------------------------------------------------------- */}
        <section className="mt-16 border-t border-line pt-10" aria-labelledby="lab-cascade-title">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow index="Demo 02 / Adjust">Bounded cascade</Eyebrow>
                <h2 id="lab-cascade-title" className="section-title mt-4">
                  Change the depth bound; watch the walk stop.
                </h2>
              </div>
              <p className="label">Breadth-first · visited set · range input</p>
            </div>
            <p className="prose-editorial mt-4 max-w-[64ch] text-base">
              The same termination rule used in the APAC orchestrator, shown on a
              nine-node graph with cycles. Depth is adjustable from 0 to 4 with
              the range input or its − / + buttons. Nodes outside the bound are
              highlighted as skipped rather than hidden.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="panel p-4 md:p-6">
              <CascadePlayground />
            </div>
          </Reveal>
        </section>

        {/* Demo 03 ------------------------------------------------------- */}
        <section className="mt-16 border-t border-line pt-10" aria-labelledby="lab-bench-title">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow index="Demo 03 / Compare">Motion bench</Eyebrow>
                <h2 id="lab-bench-title" className="section-title mt-4">
                  Same distance. Three timing characters.
                </h2>
              </div>
              <p className="label">CSS keyframes · pause · replay</p>
            </div>
            <p className="prose-editorial mt-4 max-w-[64ch] text-base">
              A quick way to see why easing curves matter more than raw speed.
              Each dot travels the width of its track once on demand; pausing
              freezes all three mid-flight.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="panel p-4 md:p-6">
              <MotionBench />
            </div>
          </Reveal>
        </section>

        {/* Elsewhere ----------------------------------------------------- */}
        <section className="mt-16 border-t border-line pt-10">
          <Reveal className="panel flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <Eyebrow>In the case studies</Eyebrow>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink">
                Seven more schematics live inside the work.
              </h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
                Event replay, pipeline walkthroughs, a dependency graph with an
                inspector, a before/after contract toggle, a tiling comparison
                slider, an event normalizer and an invoice ledger walkthrough.
              </p>
            </div>
            <Link href="/work" className="btn btn-primary shrink-0">
              Browse the case studies
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
