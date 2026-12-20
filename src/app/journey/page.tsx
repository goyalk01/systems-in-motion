import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { journey, journeyKindLabels } from "@/content/journey";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { JourneyRail } from "@/components/journey/JourneyRail";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Education, structured training, open-source contributions, hackathons and campus leadership.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <div className="pb-24">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-14 md:py-20">
          <Eyebrow index="Journey / 03">Education · training · milestones</Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 max-w-[16ch] text-ink"
            lines={[
              "A journey",
              <span key="line-2">
                in motion<span className="text-signal">.</span>
              </span>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-8 text-lg">
              Education, structured training, open-source contributions and
              campus work — the milestones that have shaped how I build
              systems.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container-page py-14 md:py-20">
        <div className="max-w-4xl">
          <Reveal>
            <JourneyRail>
              {journey.map((item, index) => (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={Math.min(index * 0.04, 0.2)}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    data-journey-node
                    className="journey-node absolute -left-[calc(1.5rem+5px)] top-7 size-2.5 rounded-full bg-signal ring-4 ring-canvas md:-left-[calc(2rem+5px)]"
                  />
                  <article className="panel p-6 md:p-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="label text-ink-2">{item.period}</span>
                      <span className="label">·</span>
                      <span className="label">{journeyKindLabels[item.kind]}</span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-signal">{item.org}</p>
                    <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-2">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {item.detail.map((line) => (
                        <li
                          key={line}
                          className="flex gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-line-strong"
                          />
                          {line}
                        </li>
                      ))}
                    </ul>

                    {item.href ? (
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
                        <MagneticLink
                          href={item.href}
                          external
                          className="label inline-flex items-center gap-1.5 text-signal underline-offset-4 hover:underline"
                        >
                          Public link
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </MagneticLink>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </JourneyRail>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
