import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { flagshipProjects, totalProjectCount } from "@/content/projects";
import { SignalLensStage } from "@/components/home/SignalLensStage";
import { HeroParallax } from "@/components/home/HeroParallax";
import { DisciplineMarquee } from "@/components/home/DisciplineMarquee";
import { CapabilitySpectrum } from "@/components/home/CapabilitySpectrum";
import { ProcessTrack } from "@/components/home/ProcessTrack";
import { EvidenceTally } from "@/components/home/EvidenceTally";
import { ProjectRow } from "@/components/work/ProjectRow";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { Eyebrow, SectionHeader } from "@/components/ui/primitives";

export default function HomePage() {
  return (
    <>
      {/* Hero ------------------------------------------------------------- */}
      <section className="relative overflow-hidden">
        <div
          className="grid-field pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div className="container-page relative grid gap-10 pb-14 pt-10 md:pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-8 lg:pb-20 lg:pt-16">
          <div className="relative z-10">
            <Reveal delay={0.05}>
              <Eyebrow>{profile.name} · Software Engineer · Systems Builder</Eyebrow>
            </Reveal>

            <LineHeading
              as="h1"
              delay={0.1}
              className="display mt-6 text-[clamp(3.4rem,9.2vw,7.6rem)] text-ink"
              lines={[
                "Systems",
                <span key="line-2">
                  in motion<span className="text-signal">.</span>
                </span>,
              ]}
            />

            <Reveal delay={0.45}>
              <p className="prose-editorial mt-7 max-w-[50ch] text-[1.05rem] md:text-lg">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={0.55}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticLink href="/work" className="btn btn-primary">
                  Explore selected work
                  <ArrowRight className="size-4" aria-hidden="true" />
                </MagneticLink>
                <MagneticLink
                  href={profile.links.github}
                  external
                  className="btn btn-ghost"
                >
                  GitHub
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </MagneticLink>
              </div>
            </Reveal>

            <Reveal delay={0.65}>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
                <div>
                  <dt className="label">Focus</dt>
                  <dd className="mt-1 text-sm text-ink">
                    Full-stack &amp; backend
                  </dd>
                </div>
                <div>
                  <dt className="label">Building</dt>
                  <dd className="mt-1 text-sm text-ink">
                    Applied AI &amp; systems tooling
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="label">Status</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm text-ink">
                    <span className="status-dot" aria-hidden="true" />
                    Open to opportunities
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="relative">
            <HeroParallax className="relative mx-auto w-full max-w-[42rem] lg:max-w-none">
              <SignalLensStage />
            </HeroParallax>
          </div>
        </div>

        <div className="container-page relative flex items-center justify-between gap-4 pb-8">
          <a
            href="#selected-work"
            className="label inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-signal"
          >
            <ArrowDown className="size-3.5" aria-hidden="true" />
            Scroll to selected work
          </a>
          <p className="label hidden sm:block">
            Onyx Red · Systems in Motion
          </p>
        </div>
      </section>

      <DisciplineMarquee />

      {/* Selected work ---------------------------------------------------- */}
      <section id="selected-work" className="section scroll-mt-20">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              index="01"
              eyebrow="Selected work"
              title={
                <>
                  Flagship builds and
                  <br />
                  contributions.
                </>
              }
              description="Five projects that best show how I think about systems: a form platform, a payments backend, an orchestrator, a backend migration and a computer-vision pipeline."
              action={
                <MagneticLink href="/work" className="btn btn-ghost">
                  All {totalProjectCount} projects
                  <ArrowRight className="size-4" aria-hidden="true" />
                </MagneticLink>
              }
            />
          </Reveal>

          <Reveal delay={0.1} as="div" className="mt-12">
            <ul>
              {flagshipProjects
                .slice()
                .sort((a, b) => a.order - b.order)
                .map((project, index) => (
                  <ProjectRow
                    key={project.slug}
                    project={project}
                    index={index + 1}
                  />
                ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Capability spectrum --------------------------------------------- */}
      <section className="section-tight border-t border-line">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Capability spectrum"
              title={
                <>
                  Three layers, one concern:
                  <br />
                  keeping systems coherent.
                </>
              }
              description="I work across the stack, but the recurring question is the same — where does a rule belong, and how do we know it still holds?"
            />
          </Reveal>

          <CapabilitySpectrum />
        </div>
      </section>

      {/* Process ---------------------------------------------------------- */}
      <section className="section-tight border-t border-line">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              index="03"
              eyebrow="How I build"
              title="Four habits that show up in every project."
              description="The working pattern behind the case studies on this site."
            />
          </Reveal>

          <ProcessTrack />
        </div>
      </section>

      {/* Numbers strip ----------------------------------------------------- */}
      <section className="section-tight border-t border-line">
        <Reveal>
          <EvidenceTally />
        </Reveal>
      </section>

      {/* Closing ---------------------------------------------------------- */}
      <section className="section-tight border-t border-line">
        <div className="container-page">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow index="05">Next</Eyebrow>
              <p className="display mt-5 max-w-[16ch] text-[clamp(2.4rem,6vw,4.75rem)] text-ink">
                Let’s build something that holds
                <span className="text-signal">.</span>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3 md:flex-col md:items-stretch">
              <MagneticLink href="/contact" className="btn btn-primary">
                Contact & links
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </MagneticLink>
              <MagneticLink href="/resume" className="btn btn-ghost">
                Résumé
                <ArrowRight className="size-4" aria-hidden="true" />
              </MagneticLink>
              <Link
                href="/lab"
                className="label px-1 pt-2 text-center underline-offset-4 hover:text-ink hover:underline md:text-right"
              >
                Or poke at the Lab →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
