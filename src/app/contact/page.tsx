import type { Metadata } from "next";
import {
  ArrowUpRight,
  Braces,
  Briefcase,
  Code2,
  Mail,
  MessageSquare,
} from "lucide-react";
import { profile, socialMeta, type SocialKey } from "@/content/profile";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Krish Goyal — compose a prefilled email draft from the contact form, email directly, or connect on LinkedIn, GitHub and LeetCode.",
  alternates: { canonical: "/contact" },
};

const socialIcons: Record<SocialKey, typeof Code2> = {
  github: Code2,
  linkedin: Briefcase,
  leetcode: Braces,
};

const reasons = [
  {
    title: "Software engineering opportunities",
    body: "Internships, collaborative projects or campus technical work where full-stack, backend or applied AI experience would be useful.",
  },
  {
    title: "Questions about a case study",
    body: "Trade-offs, implementation details or the architecture behind any project on this site. I’m happy to go deeper on how something works.",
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
          <Eyebrow index="Contact / 06">Let’s connect</Eyebrow>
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
              {profile.positioning} Compose a message through the form — it
              opens your email app with a prefilled draft — or reach me
              directly by email or LinkedIn.
            </p>
          </Reveal>
        </div>
      </header>

      {/* Form + direct channels ------------------------------------------- */}
      <div className="container-page">
        <section className="section-tight" aria-label="Contact form and details">
          <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
            <Reveal className="panel p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <Eyebrow index="01">Compose a message</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink">
                    Tell me what you’re building.
                  </h2>
                </div>
                <span className="label">Reply to your email</span>
              </div>
              <div className="mt-7">
                <ContactForm />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5">
              <div className="panel relative overflow-hidden p-6 md:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full bg-signal/10 blur-3xl"
                />
                <div className="relative">
                  <Eyebrow index="02">Direct email</Eyebrow>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-4 flex items-start gap-3 break-all font-display text-xl font-medium tracking-tight text-ink transition-colors hover:text-signal sm:text-2xl"
                  >
                    <Mail
                      className="mt-1 size-5 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    {profile.email}
                  </a>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <CopyEmail />
                    <a
                      href={`mailto:${profile.email}`}
                      className="btn btn-primary !min-h-11 !px-4 !text-sm"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      Open mail app
                    </a>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    The quickest way to reach me. The form opens your own email
                    app with a prefilled draft addressed to this inbox — nothing
                    is sent from the site.
                  </p>
                </div>
              </div>

              <div className="panel p-6 md:p-7">
                <Eyebrow index="03">Elsewhere</Eyebrow>
                <ul className="mt-4 divide-y divide-line">
                  {socialMeta.map((social) => {
                    const Icon = socialIcons[social.key];
                    return (
                      <li key={social.key}>
                        <MagneticLink
                          href={social.href}
                          external
                          className="group flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 text-signal transition-colors group-hover:border-signal/45">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="text-sm font-medium text-ink">
                                {social.label}
                              </span>
                              <span className="font-mono text-[10px] text-muted">
                                {social.handle}
                              </span>
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                              {social.note}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="size-4 shrink-0 text-muted transition-colors group-hover:text-signal"
                            aria-hidden="true"
                          />
                        </MagneticLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Good reasons to write ----------------------------------------- */}
        <section className="border-t border-line py-14">
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal className="panel p-6 md:p-8">
              <Eyebrow index="04">Good reasons to write</Eyebrow>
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
            </Reveal>

            <Reveal delay={0.08} className="panel flex flex-col justify-between p-6 md:p-8">
              <div>
                <Eyebrow index="05">Helpful first message</Eyebrow>
                <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-ink-2">
                  A sentence on who you are, what you’re working on, and what you
                  need from me. For a role, include the team context and the
                  location or work arrangement.
                </p>
              </div>
              <div className="mt-8 border-t border-line pt-5">
                <p className="label">What happens next</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The form hands your message to your own email app, so it
                  arrives from your address and my reply goes straight back to
                  you. Nothing is sent or stored by this site.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
