import type { Metadata } from "next";
import { ArrowUpRight, Info, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { profile, socialMeta } from "@/content/profile";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";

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
              <>
                system worth building<span className="text-signal">.</span>
              </>,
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
          <ul className="grid gap-4 md:grid-cols-3">
            {socialMeta.map((social, index) => {
              const preferred = social.key === "linkedin";
              return (
                <Reveal
                  key={social.key}
                  as="li"
                  delay={index * 0.07}
                  className={
                    preferred
                      ? "panel tick-corners relative flex flex-col border-signal/40 p-6 md:p-7"
                      : "panel tick-corners relative flex flex-col p-6 md:p-7"
                  }
                >
                  {preferred ? (
                    <span className="absolute right-5 top-5 rounded-full border border-signal/40 bg-signal/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-signal">
                      Preferred
                    </span>
                  ) : null}
                  <span className="label">0{index + 1}</span>
                  <h2 className="mt-6 font-display text-2xl font-medium tracking-tight text-ink">
                    {social.label}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-signal">
                    {social.handle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {social.note}
                  </p>
                  <MagneticLink
                    href={social.href}
                    external
                    className="btn btn-ghost mt-6 w-full !justify-between !text-sm"
                    ariaLabel={`Open ${social.label} in a new tab`}
                  >
                    Open {social.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </MagneticLink>
                </Reveal>
              );
            })}
          </ul>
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

            <Reveal delay={0.08} className="space-y-4">
              <div className="panel p-6 md:p-8">
                <div className="flex items-center gap-2">
                  <Mail className="size-4 text-warm" aria-hidden="true" />
                  <p className="label label-strong">No public email — on purpose</p>
                </div>
                <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink">
                  No address, and no contact form.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Email is intentionally not published on this site. There is no
                  contact form either — so nothing you type is stored, no
                  submission is simulated, and no message can silently fail.
                  LinkedIn is the single direct channel for professional
                  enquiries.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  If a working email address is published later, it will appear
                  on this page as a direct link.
                </p>
              </div>

              <div className="panel p-6 md:p-8">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-signal" aria-hidden="true" />
                  <p className="label label-strong">What is not shared here</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Phone numbers, personal and university email addresses, campus
                  IDs, exact home address and date of birth are excluded from
                  this site and from its source content.
                </p>
                <p className="mt-3 flex gap-2 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  For anything code-related, public GitHub issues or pull
                  requests are the best place to continue a technical thread.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
