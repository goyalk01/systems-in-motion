import type { Metadata } from "next";
import { MessageSquare } from "lucide-react";
import { profile } from "@/content/profile";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import {
  ChannelRouter,
  NoEmailPolicy,
  PrivacyBoundary,
} from "@/components/contact/ContactInstruments";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Krish Goyal through LinkedIn, GitHub or LeetCode. Public email is intentionally not published and there is no contact form.",
  alternates: { canonical: "/contact" },
};

const reasons = [
  {
    title: "Software engineering opportunities",
    body: "Internships, collaborative projects or campus technical work where full-stack, backend or applied AI experience would be useful.",
  },
  {
    title: "Questions about a case study",
    body: "Trade-offs, implementation details or the evidence behind any project on this site. If something is labelled “prototype”, I’m happy to be specific about what that means.",
  },
  {
    title: "Open-source collaboration",
    body: "Maintainers or contributors working on developer tooling, backend reliability, security analytics or applied ML. Small, reviewable changes are my preferred way in.",
  },
];

export default function ContactPage() {
  return (
    <div className="pb-24">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-14 md:py-20">
          <Eyebrow index="Contact / 06">Channels</Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 max-w-[17ch] text-ink"
            lines={[
              "Let’s talk about a",
              <span key="line-2">
                system worth building<span className="text-signal">.</span>
              </span>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-8 text-lg">
              {profile.positioning} The fastest way to reach me is LinkedIn; for
              code, issues or technical context, GitHub is better.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container-page">
        {/* Channels ------------------------------------------------------ */}
        <section className="section-tight" aria-label="Contact channels">
          <Reveal>
            <ChannelRouter />
          </Reveal>
        </section>

        {/* What to expect ------------------------------------------------ */}
        <section className="border-t border-line py-14">
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal className="panel p-6 md:p-8">
              <Eyebrow index="01">Good reasons to write</Eyebrow>
              <ul className="mt-6 space-y-6">
                {reasons.map((reason) => (
                  <li key={reason.title} className="flex gap-4">
                    <MessageSquare
                      className="mt-0.5 size-4 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-medium tracking-tight text-ink">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {reason.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-4">
                <p className="label">Helpful first message</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  A sentence on who you are, what you’re working on, and what you
                  need from me. For a role, include the team context and
                  location or work arrangement.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5">
              <NoEmailPolicy />
              <PrivacyBoundary />
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
