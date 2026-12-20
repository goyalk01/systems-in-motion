import { Boxes, Cpu, GitMerge, ShieldCheck, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { allProjects } from "@/content/projects";
import { upstreamContributions, ownedContributions } from "@/content/contributions";
import { Eyebrow } from "@/components/ui/primitives";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { cx } from "@/lib/utils";

function Ticks({
  count,
  lit,
  accent = "signal",
}: {
  count: number;
  /** Explicit list of lit indexes; defaults to every tick. */
  lit?: number[];
  accent?: "signal" | "spectral";
}) {
  const litSet = new Set(lit ?? Array.from({ length: count }, (_, i) => i));
  return (
    <span aria-hidden="true" className="flex w-full gap-1">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={cx(
            "tally-tick h-2.5 flex-1 rounded-[2px]",
            litSet.has(index)
              ? accent === "signal"
                ? "bg-signal/85"
                : "bg-spectral/80"
              : "bg-line",
          )}
          style={{ animationDelay: `${index * 45}ms` }}
        />
      ))}
    </span>
  );
}

/**
 * Numbers strip: the figures below are encoded as instruments — a tick per
 * merged PR and per documented build. Values come from the content layer;
 * CSS only fills them in, and reduced motion shows them full.
 */
export function EvidenceTally() {
  const flagship = allProjects.filter((project) => project.featured).length;
  const archive = allProjects.length - flagship;
  const externalRepos = new Set(upstreamContributions.map((item) => item.repo));

  return (
    <div className="container-page">
      <div className="panel relative overflow-hidden p-7 md:p-10">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-signal/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow index="04">By the numbers</Eyebrow>
            <h2 className="section-title mt-5">
              A record you can
              <br />
              check at the source.
            </h2>
            <p className="prose-editorial mt-4 text-base">
              Every figure below resolves to a public repository or a merged
              pull request.
            </p>
            <MagneticLink
              href="/open-source"
              className="link-underline mt-6 text-sm font-medium text-signal"
            >
              Inspect the merged record
              <ArrowRight className="size-4" aria-hidden="true" />
            </MagneticLink>
          </div>

          <dl className="divide-y divide-line border-y border-line">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-4">
              <dt className="min-w-0">
                <span className="label flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-signal" aria-hidden="true" />
                  Merged upstream pull requests
                </span>
                <span className="mt-1 block text-xs text-muted">
                  Reviewed changes across {externalRepos.size} repositories I do
                  not own
                </span>
              </dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                {profile.upstreamMergedPrs}
              </dd>
              <dd className="col-span-2 m-0">
                <Ticks count={profile.upstreamMergedPrs} />
              </dd>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-4">
              <dt className="min-w-0">
                <span className="label flex items-center gap-2">
                  <Boxes className="size-3.5 text-signal" aria-hidden="true" />
                  Documented builds
                </span>
                <span className="mt-1 block text-xs text-muted">
                  {flagship} flagship builds · {archive} archive case studies
                </span>
              </dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                {allProjects.length}
              </dd>
              <dd className="col-span-2 m-0">
                <Ticks
                  count={allProjects.length}
                  lit={Array.from({ length: flagship }, (_, i) => i)}
                />
              </dd>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-4">
              <dt className="min-w-0">
                <span className="label flex items-center gap-2">
                  <GitMerge className="size-3.5 text-signal" aria-hidden="true" />
                  Merged PRs in my repositories
                </span>
                <span className="mt-1 block text-xs text-muted">
                  Kept separate from upstream contributions
                </span>
              </dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                {ownedContributions.length}
              </dd>
              <dd className="col-span-2 m-0">
                <Ticks
                  count={ownedContributions.length}
                  accent="spectral"
                />
              </dd>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-4">
              <dt className="min-w-0">
                <span className="label flex items-center gap-2">
                  <Cpu className="size-3.5 text-signal" aria-hidden="true" />
                  Repositories contributed to
                </span>
                <span className="mt-1 block text-xs text-muted">
                  {Array.from(externalRepos)
                    .map((repo) => repo.split("/")[1])
                    .join(" · ")}
                </span>
              </dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                {externalRepos.size}
              </dd>
              <dd className="col-span-2 m-0">
                <Ticks count={externalRepos.size} />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
