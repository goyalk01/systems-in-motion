import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { profile } from "@/content/profile";
import { flagshipProjects, totalProjectCount } from "@/content/projects";
import { SignalLensStage } from "@/components/home/SignalLensStage";
import { HeroParallax } from "@/components/home/HeroParallax";
import { DisciplineMarquee } from "@/components/home/DisciplineMarquee";
import { ProjectRow } from "@/components/work/ProjectRow";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { Eyebrow, SectionHeader } from "@/components/ui/primitives";

const spectrum = [
  {
    icon: Layers,
    title: "Product surfaces",
    body: "Interfaces that stay fast, legible and keyboard-accessible — driven by configuration and real state, not static mockups.",
    items: ["Next.js / React", "TypeScript", "Tailwind CSS", "Accessible interaction"],
  },
  {
    icon: Boxes,
    title: "Backend & data",
    body: "Services and schemas that hold their rules at the boundary: verification, idempotency, transactions and bounded work.",
    items: ["Spring Boot · FastAPI", "PostgreSQL · Prisma", "WebSockets · SQLite", "Transactional design"],
  },
  {
    icon: Sparkles,
    title: "Applied AI & security",
    body: "ML and defensive tooling where the pipeline is inspectable: tiled inference, deterministic orchestration, event normalization.",
    items: ["PyTorch · scikit-learn", "Bounded orchestration", "Event correlation", "Evaluation-first tests"],
  },
];

const process = [
  {
    index: "01",
    title: "Name the real constraint",
    body: "Before choosing a stack I write down what must stay true: security boundaries, data consistency, latency or what a client already depends on. The constraint chooses the architecture more often than the reverse.",
  },
  {
    index: "02",
    title: "Put rules at the boundary",
    body: "Visibility, signatures, payment state, permissions and bid rules belong where every caller meets them. The interface can be pleasant without being the authority.",
  },
  {
    index: "03",
    title: "Make execution observable",
    body: "Progress events, structured errors and explicit outcomes. When a cascade or a migration goes wrong, the system should say which step failed and where it stopped.",
  },
  {
    index: "04",
    title: "Leave honest evidence",
    body: "Prototype means prototype. Merged contribution means merged contribution. Tests, merged pull requests and source links stand in for invented metrics and fake testimonials.",
  },
];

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
              <Eyebrow index="Portfolio / 2026">
                {profile.name} · {profile.university}
              </Eyebrow>
            </Reveal>

            <LineHeading
              as="h1"
              delay={0.1}
              className="display mt-6 text-[clamp(3.4rem,9.2vw,7.6rem)] text-ink"
              lines={[
                "Systems",
                <>
                  in motion<span className="text-signal">.</span>
                </>,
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
                    Full-stack & backend
                  </dd>
                </div>
                <div>
                  <dt className="label">Based in</dt>
                  <dd className="mt-1 text-sm text-ink">Bhopal, India</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="label">Status</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm text-ink">
                    <span className="status-dot" aria-hidden="true" />
                    B.Tech CSE · Class of 2028
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="relative">
            <HeroParallax className="relative mx-auto w-full max-w-[42rem] lg:max-w-none">
              <div className="relative">
                <SignalLensStage />

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-1 pb-1"
                  aria-hidden="true"
                >
                  <div className="panel-flat max-w-[15rem] px-3 py-2.5 backdrop-blur-sm">
                    <p className="label">Instrument</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-2">
                      A decorative lens object. The static SVG renders first;
                      WebGL is a progressive enhancement.
                    </p>
                  </div>
                  <p className="label hidden text-right sm:block">
                    {profile.cohort}
                    <br />
                    <span className="text-ink-2">CGPA {profile.cgpa}</span>
                  </p>
                </div>
              </div>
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
            Signal Graphite · 23.2599° N / 77.4126° E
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
              description="Five projects that best show how I think about systems: a form platform, a payments backend, an orchestrator, a backend migration and a computer-vision pipeline. Every entry is source-backed."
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

          <Reveal delay={0.05}>
            <p className="mt-6 max-w-[70ch] text-xs leading-relaxed text-muted">
              “Prototype” marks an independent, source-backed build with no
              claimed production usage. “Merged contribution” marks a reviewed
              upstream pull request inside a project I do not own.
            </p>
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

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {spectrum.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.08 * index}
                className="panel tick-corners group flex flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-canvas-alt text-signal">
                    <item.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="label">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {item.items.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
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
              description="Not a manifesto — just the working pattern behind the case studies on this site."
            />
          </Reveal>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2">
            {process.map((step, index) => (
              <Reveal
                key={step.index}
                as="li"
                delay={0.05 * index}
                className="group bg-canvas-alt/80 p-7 transition-colors hover:bg-surface md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-signal">
                    {step.index}
                  </span>
                  <span
                    className="h-px w-10 bg-line-strong transition-all duration-500 group-hover:w-16 group-hover:bg-signal"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Evidence strip --------------------------------------------------- */}
      <section className="section-tight border-t border-line">
        <div className="container-page">
          <Reveal className="panel relative overflow-hidden p-7 md:p-10">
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
                  Every figure below resolves to a public repository, a merged
                  pull request or the academic record I maintain. Nothing here
                  is a usage metric.
                </p>
                <MagneticLink
                  href="/open-source"
                  className="link-underline mt-6 text-sm font-medium text-signal"
                >
                  Inspect the merged record
                  <ArrowRight className="size-4" aria-hidden="true" />
                </MagneticLink>
              </div>

              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {[
                  {
                    value: profile.upstreamMergedPrs,
                    label: "Merged upstream pull requests",
                    icon: ShieldCheck,
                  },
                  {
                    value: totalProjectCount,
                    label: "Documented builds in the archive",
                    icon: Boxes,
                  },
                  {
                    value: profile.cgpa,
                    label: `CGPA · ${profile.cgpaAsOf}`,
                    icon: Sparkles,
                  },
                  {
                    value: "2028",
                    label: "Expected graduation · B.Tech CSE",
                    icon: Cpu,
                  },
                ].map((stat) => (
                  <div key={stat.label} className="bg-canvas-alt p-5 md:p-6">
                    <dt className="label flex items-center gap-2">
                      <stat.icon className="size-3.5" aria-hidden="true" />
                      {stat.label}
                    </dt>
                    <dd className="mt-3 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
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
                Public résumé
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
