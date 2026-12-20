import { Boxes, Cpu, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { allProjects } from "@/content/projects";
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
 * Evidence strip: the four figures are encoded as instruments rather than
 * identical boxes — a tick per merged PR, a tick per documented build (five
 * flagship, nine archive), a CGPA bar and a 2024–2028 programme timeline.
 * Values are real; CSS only fills them in, and reduced motion shows them full.
 */
export function EvidenceTally() {
  const flagship = allProjects.filter((project) => project.featured).length;
  const archive = allProjects.length - flagship;

  return (
    <div className="container-page">
      <div className="panel relative overflow-hidden p-7 md:p-10">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-signal/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow index="04">Evidence, not adjectives</Eyebrow>
            <h2 className="section-title mt-5">
              Numbers you can
              <br />
              check at the source.
            </h2>
            <p className="prose-editorial mt-4 text-base">
              Every figure below resolves to a public repository, a merged pull
              request or the academic record I maintain. Nothing here is a
              usage metric.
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
                  Reviewed changes across four repositories I do not own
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
                  Documented builds in the archive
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
                  <Sparkles className="size-3.5 text-signal" aria-hidden="true" />
                  CGPA
                </span>
                <span className="mt-1 block text-xs text-muted">
                  {profile.cgpaAsOf}
                </span>
              </dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                {profile.cgpa}
              </dd>
              <dd className="col-span-2 m-0">
                <span
                  aria-hidden="true"
                  className="relative block h-2.5 w-full overflow-hidden rounded-[2px] bg-line"
                >
                  <span className="meter-fill block h-full w-[88.3%] rounded-[2px] bg-gradient-to-r from-signal to-spectral" />
                </span>
              </dd>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-4">
              <dt className="min-w-0">
                <span className="label flex items-center gap-2">
                  <Cpu className="size-3.5 text-signal" aria-hidden="true" />
                  Expected graduation
                </span>
                <span className="mt-1 block text-xs text-muted">
                  B.Tech CSE · {profile.cohort} · {profile.studyPeriod}
                </span>
              </dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                2028
              </dd>
              <dd className="col-span-2 m-0">
                <span
                  aria-hidden="true"
                  className="relative block h-2.5 w-full overflow-hidden rounded-[2px] bg-line"
                >
                  <span className="meter-fill block h-full w-[62%] rounded-[2px] bg-gradient-to-r from-spectral to-aurora" />
                </span>
                <span className="mt-1.5 flex justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  <span>2024 · start</span>
                  <span>now</span>
                  <span>2028 · expected</span>
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
