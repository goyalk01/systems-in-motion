import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Clock3, FileText } from "lucide-react";
import {
  evidenceLabels,
  journey,
  journeyKindLabels,
  type EvidenceLevel,
} from "@/content/journey";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { cx } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Education, structured training, open-source contributions and campus leadership — each entry labelled with its evidence status.",
  alternates: { canonical: "/journey" },
};

const evidenceStyle: Record<
  EvidenceLevel,
  { badge: string; dot: string; icon: typeof CheckCircle2 }
> = {
  verified: {
    badge: "border-signal/40 bg-signal/10 text-signal",
    dot: "bg-signal",
    icon: CheckCircle2,
  },
  reported: {
    badge: "border-warm/40 bg-warm/10 text-warm",
    dot: "bg-warm",
    icon: FileText,
  },
  pending: {
    badge: "border-line-strong bg-surface text-ink-2",
    dot: "bg-line-strong",
    icon: Clock3,
  },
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
              "A record in progress,",
              <>
                labelled honestly<span className="text-signal">.</span>
              </>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-8 text-lg">
              Everything below is part of my academic or professional journey so
              far. Each entry carries an evidence label: public links where they
              exist, and an explicit “reported” or “pending” mark where the only
              source is my own résumé.
            </p>
          </Reveal>

          <Reveal delay={0.45} className="mt-8 flex flex-wrap gap-2">
            {(
              [
                ["verified", "Verified in repository"],
                ["reported", "Résumé-reported"],
                ["pending", "Verification pending"],
              ] as const
            ).map(([level, label]) => {
              const Icon = evidenceStyle[level].icon;
              return (
                <span
                  key={level}
                  className={cx(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]",
                    evidenceStyle[level].badge,
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {label}
                </span>
              );
            })}
          </Reveal>
        </div>
      </header>

      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="label">Legend</p>
            <dl className="mt-4 space-y-4 text-sm">
              {(
                [
                  [
                    "verified",
                    "A public repository, merged pull request or the academic record confirms the core claim.",
                  ],
                  [
                    "reported",
                    "The item appears in my saved résumé or training record, but the supporting certificate or link is not attached here yet.",
                  ],
                  [
                    "pending",
                    "Listed for continuity, but the role detail, result or certificate is still being confirmed. Treat it as unverified.",
                  ],
                ] as const
              ).map(([level, text]) => {
                const style = evidenceStyle[level];
                return (
                  <div key={level}>
                    <dt className="flex items-center gap-2 font-medium text-ink">
                      <span
                        aria-hidden="true"
                        className={cx("size-2 rounded-full", style.dot)}
                      />
                      {evidenceLabels[level]}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted">
                      {text}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <div className="mt-8 border-t border-line pt-5">
              <p className="text-xs leading-relaxed text-muted">
                Private details such as phone numbers, personal email addresses,
                university IDs and exact home address are never published.
              </p>
              <MagneticLink
                href="/open-source"
                className="link-underline mt-4 text-sm font-medium text-signal"
              >
                Merged PR record
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </MagneticLink>
            </div>
          </aside>

          <ol className="relative space-y-4 border-l border-line pl-6 md:pl-8">
            {journey.map((item, index) => {
              const style = evidenceStyle[item.evidence];
              const Icon = style.icon;
              return (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={Math.min(index * 0.04, 0.2)}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute -left-[calc(1.5rem+5px)] top-7 size-2.5 rounded-full ring-4 ring-canvas md:-left-[calc(2rem+5px)]",
                      style.dot,
                    )}
                  />
                  <article className="panel p-6 md:p-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="label text-ink-2">{item.period}</span>
                      <span className="label">·</span>
                      <span className="label">{journeyKindLabels[item.kind]}</span>
                      <span
                        className={cx(
                          "ml-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]",
                          style.badge,
                        )}
                      >
                        <Icon className="size-3" aria-hidden="true" />
                        {evidenceLabels[item.evidence]}
                      </span>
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

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
                      <p className="text-xs leading-relaxed text-muted">
                        <span className="label mr-2">Evidence</span>
                        {item.evidenceNote}
                      </p>
                      {item.href ? (
                        <MagneticLink
                          href={item.href}
                          external
                          className="label inline-flex items-center gap-1.5 text-signal underline-offset-4 hover:underline"
                        >
                          Public link
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </MagneticLink>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
