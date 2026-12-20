import type { Metadata } from "next";
import {
  ArrowUpRight,
  GitMerge,
  GitPullRequest,
  Info,
  ShieldCheck,
} from "lucide-react";
import {
  ownedContributions,
  upstreamContributions,
  type Contribution,
} from "@/content/contributions";
import { Eyebrow, SectionHeader } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Merged upstream pull requests by Krish Goyal: Dinam, SmartTransit, APAC-C-2 and SteadyAI, plus merged work in repositories he owns — counted separately.",
  alternates: { canonical: "/open-source" },
};

const upstreamRepos = new Set(upstreamContributions.map((c) => c.repo));
const closedNotCounted = [
  { id: "dinam-36", repo: "AshutoshDash1999/dinam", pr: 36 },
  { id: "aegis-2", repo: "goyalk01/Hackora_AEGIS", pr: 2 },
  { id: "greenpulse-3", repo: "goyalk01/GreenPulse", pr: 3 },
];

function groupByRepo(items: Contribution[]) {
  const groups = new Map<string, Contribution[]>();
  for (const item of items) {
    const list = groups.get(item.repo) ?? [];
    list.push(item);
    groups.set(item.repo, list);
  }
  return Array.from(groups.entries());
}

function ContributionList({
  items,
  accent,
}: {
  items: Contribution[];
  accent: "signal" | "aurora";
}) {
  return (
    <div className="space-y-4">
      {groupByRepo(items).map(([repo, contributions]) => (
        <Reveal key={repo} className="panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas-alt/70 px-5 py-4 md:px-6">
            <div className="flex items-center gap-3">
              <GitMerge
                className={
                  accent === "signal" ? "size-4 text-signal" : "size-4 text-aurora"
                }
                aria-hidden="true"
              />
              <a
                href={`https://github.com/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-ink transition-colors hover:text-signal"
              >
                {repo}
              </a>
            </div>
            <span className="label">
              {contributions.length} merged{" "}
              {contributions.length === 1 ? "PR" : "PRs"}
            </span>
          </div>

          <ul className="divide-y divide-line">
            {contributions.map((item) => (
              <li key={item.id} className="px-5 py-5 md:px-6 md:py-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={
                          accent === "signal"
                            ? "inline-flex items-center gap-1 rounded-md border border-signal/40 bg-signal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-signal"
                            : "inline-flex items-center gap-1 rounded-md border border-aurora/40 bg-aurora/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-aurora"
                        }
                      >
                        <GitPullRequest className="size-3" aria-hidden="true" />
                        PR #{item.pr}
                      </span>
                      <h3 className="font-display text-xl font-medium tracking-tight text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm font-medium text-ink-2">
                      {item.scope}
                    </p>
                    <p className="mt-2 max-w-[72ch] text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MagneticLink
                    href={item.href}
                    external
                    className="btn btn-ghost !min-h-10 shrink-0 !px-3.5 !text-sm"
                  >
                    View PR #{item.pr}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </MagneticLink>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

export default function OpenSourcePage() {
  return (
    <div className="pb-24">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-14 md:py-20">
          <Eyebrow index="Open source / 04">Merged contributions</Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 max-w-[18ch] text-ink"
            lines={[
              "Small pull requests.",
              <>
                Merged, upstream<span className="text-signal">.</span>
              </>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-8 text-lg">
              My open-source record is counted strictly. Only pull requests that
              were reviewed and merged appear below. Contributions to
              repositories I don’t own are listed first; merged work inside my
              own repositories appears separately because it is not external
              validation.
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              <div className="bg-canvas-alt p-5">
                <dt className="label">Upstream merged</dt>
                <dd className="mt-2 font-display text-4xl font-medium tracking-tight text-signal">
                  {upstreamContributions.length}
                </dd>
                <dd className="mt-1 text-xs text-muted">
                  across {upstreamRepos.size} repositories
                </dd>
              </div>
              <div className="bg-canvas-alt p-5">
                <dt className="label">Owned repos, merged</dt>
                <dd className="mt-2 font-display text-4xl font-medium tracking-tight text-ink">
                  {ownedContributions.length}
                </dd>
                <dd className="mt-1 text-xs text-muted">kept separate</dd>
              </div>
              <div className="col-span-2 bg-canvas-alt p-5 sm:col-span-1">
                <dt className="label">Closed unmerged</dt>
                <dd className="mt-2 font-display text-4xl font-medium tracking-tight text-muted">
                  0
                </dd>
                <dd className="mt-1 text-xs text-muted">counted in the total</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </header>

      <div className="container-page">
        {/* Upstream ------------------------------------------------------ */}
        <section className="py-14 md:py-16">
          <Reveal>
            <SectionHeader
              index="01"
              eyebrow="Upstream"
              title="Merged into repositories I don’t own."
              description="These are reviewed changes to projects maintained by other people. Each was accepted into the upstream codebase; I remain a contributor, not the owner of these projects."
            />
          </Reveal>
          <div className="mt-8">
            <ContributionList items={upstreamContributions} accent="signal" />
          </div>
        </section>

        {/* Owned --------------------------------------------------------- */}
        <section className="border-t border-line py-14 md:py-16">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Owned repositories"
              title="Merged work I can show, without inflating it."
              description="Pull requests merged in repositories I own show day-to-day delivery habits, but nobody outside reviewed them. They are kept apart from upstream merged contributions."
            />
          </Reveal>
          <div className="mt-8">
            <ContributionList items={ownedContributions} accent="aurora" />
          </div>
        </section>

        {/* Counting rules ------------------------------------------------ */}
        <section className="border-t border-line py-14 md:py-16">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="panel p-6 md:p-8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-signal" aria-hidden="true" />
                <p className="label label-strong">How I count</p>
              </div>
              <ul className="mt-5 space-y-4">
                {[
                  "A contribution counts only when the pull request was merged, and links directly to the public PR.",
                  "A merged documentation PR (SmartTransit #1) counts as a merged PR but is labelled as documentation, not counted as feature work.",
                  "Closed, unmerged pull requests are excluded from every count. They are not silently reclassified as contributions.",
                  "An issue report is not an implementation and is never counted as one.",
                  "Programme rankings and hackathon results that exist only on a résumé are not published as verified achievements.",
                ].map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="panel p-6 md:p-8">
              <div className="flex items-center gap-2">
                <Info className="size-4 text-warm" aria-hidden="true" />
                <p className="label label-strong">Deliberately not counted</p>
              </div>
              <ul className="mt-5 space-y-3">
                {closedNotCounted.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-[var(--radius-control)] border border-line bg-canvas-alt/60 px-3.5 py-3 text-sm"
                  >
                    <span className="font-mono text-xs text-ink-2">
                      {item.repo}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      PR #{item.pr} · closed unmerged
                    </span>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-3 rounded-[var(--radius-control)] border border-dashed border-line px-3.5 py-3 text-sm">
                  <span className="font-mono text-xs text-ink-2">
                    Execra issue #163
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    issue report · not a PR
                  </span>
                </li>
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                SmartTransit’s résumé-reported internal-round placement (top 45
                of 950+ teams in an institute-level Smart India Hackathon round)
                and any GSSoC programme percentile are not presented here as
                verified results.
              </p>
              <MagneticLink
                href="/journey"
                className="link-underline mt-5 text-sm font-medium text-signal"
              >
                Read the labelled journey
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </MagneticLink>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
