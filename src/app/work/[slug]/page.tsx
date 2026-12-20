import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  Info,
  ListChecks,
} from "lucide-react";
import {
  allProjects,
  getProject,
  getRelatedProjects,
  projectCategories,
  statusLabel,
} from "@/content/projects";
import { ProjectGlyph } from "@/components/work/ProjectGlyph";
import { ProjectCard } from "@/components/work/ProjectCard";
import { CaseStudyInteractive } from "@/components/work/interactions/CaseStudyInteractive";
import { Eyebrow, StatusPill } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${project.headline}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.headline}`,
      description: project.summary,
      type: "article",
    },
  };
}

function Block({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line pt-9">
      <div className="flex items-baseline gap-4">
        <span className="label text-signal">{index}</span>
        <h2
          id={`${id}-title`}
          className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl"
        >
          {title}
        </h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project).slice(0, 3);
  const isContribution = project.status === "merged-contribution";

  return (
    <article className="pb-24">
      {/* Header ---------------------------------------------------------- */}
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page pb-12 pt-8 md:pb-16 md:pt-10">
          <nav aria-label="Breadcrumb">
            <Link
              href="/work"
              className="label inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-signal"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All work
            </Link>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status={project.status} note={project.statusNote} />
                <span className="chip">{project.year}</span>
                <span className="chip">{projectCategories(project).join(" / ")}</span>
              </div>

              <p className="label mt-8 text-signal">{project.title}</p>
              <h1 className="display mt-3 max-w-[19ch] text-[clamp(2.6rem,6.4vw,5rem)] text-ink">
                {project.headline}
              </h1>
              <p className="prose-editorial mt-6 text-[1.05rem]">
                {project.summary}
              </p>
            </div>

            <Reveal className="panel relative overflow-hidden" delay={0.1}>
              <div className="aspect-[16/10] border-b border-line bg-canvas-alt">
                <ProjectGlyph
                  motif={project.motif}
                  accent={project.accent}
                  slug={`hero-${project.slug}`}
                />
              </div>
              <dl className="grid grid-cols-2 gap-px bg-line text-sm">
                <div className="bg-canvas-alt/80 p-4">
                  <dt className="label">Role</dt>
                  <dd className="mt-1.5 text-ink">{project.role}</dd>
                </div>
                <div className="bg-canvas-alt/80 p-4">
                  <dt className="label">Status</dt>
                  <dd className="mt-1.5 text-ink">{statusLabel(project)}</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="chip border-line-strong text-ink-2">
                {tech}
              </span>
            ))}
          </Reveal>
        </div>
      </header>

      <div className="container-page">
        {/* Honest status callout ---------------------------------------- */}
        <Reveal className="mt-8">
          <div className="flex gap-3 rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 p-4 md:p-5">
            <Info
              className="mt-0.5 size-4 shrink-0 text-signal"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-ink-2">
              <span className="font-medium text-ink">Scope note.</span>{" "}
              {project.statusNote}{" "}
              {isContribution
                ? "Krish contributed a reviewed portion of an existing project; the repository and platform belong to its maintainers, not to Krish."
                : "This is independent project work; no production usage, customer count or performance metric is asserted."}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
          {/* Main narrative -------------------------------------------- */}
          <div className="min-w-0 space-y-12">
            <Block id="problem" index="01" title="The problem">
              <p className="prose-editorial">{project.problem}</p>
              <div className="mt-6">
                <p className="label">Constraints in play</p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.constraints.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 rounded-[var(--radius-control)] border border-line bg-canvas-alt/50 px-3.5 py-3 text-sm leading-relaxed text-ink-2"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Block>

            <Block id="contributions" index="02" title="What I built and what that means">
              <ul className="space-y-3.5">
                {project.contributions.map((item, index) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-0.5 font-mono text-[11px] tracking-[0.12em] text-signal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.975rem] leading-relaxed text-ink-2">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            {project.interaction ? (
              <Reveal>
                <CaseStudyInteractive interaction={project.interaction} />
              </Reveal>
            ) : null}

            <Block id="how" index="03" title="How it works">
              <div className="space-y-4">
                {project.implementation.map((paragraph) => (
                  <p key={paragraph} className="prose-editorial">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Block>

            <Block id="decisions" index="04" title="Decisions and trade-offs">
              <div className="grid gap-3">
                {project.decisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="panel overflow-hidden p-5"
                  >
                    <h3 className="font-display text-lg font-medium tracking-tight text-ink">
                      {decision.title}
                    </h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="label text-signal">Choice</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                          {decision.choice}
                        </p>
                      </div>
                      <div className="border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                        <p className="label text-warm">Trade-off</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                          {decision.tradeoff}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="validation" index="05" title="Validation and evidence">
              <div className="panel p-5 md:p-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="size-4 text-signal"
                    aria-hidden="true"
                  />
                  <p className="label label-strong">What the evidence supports</p>
                </div>
                <ul className="mt-4 space-y-3">
                  {project.validation.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink-2"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 panel p-5 md:p-6">
                <div className="flex items-center gap-2">
                  <CircleAlert
                    className="size-4 text-warm"
                    aria-hidden="true"
                  />
                  <p className="label label-strong">
                    Limitations · what is not claimed
                  </p>
                </div>
                <ul className="mt-4 space-y-3">
                  {project.limitations.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink-2"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-warm"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Block>

            <Block id="next" index="06" title="What I would do next">
              <ul className="grid gap-2.5">
                {project.nextSteps.map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-[var(--radius-control)] border border-line border-dashed px-4 py-3 text-sm leading-relaxed text-ink-2"
                  >
                    <ListChecks
                      className="mt-0.5 size-4 shrink-0 text-aurora"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        Next {index + 1}
                      </span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          {/* Sticky rail ----------------------------------------------- */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="panel p-5">
              <p className="label">At a glance</p>
              <dl className="mt-4 space-y-3.5 text-sm">
                <div>
                  <dt className="label">Role</dt>
                  <dd className="mt-1 text-ink">{project.role}</dd>
                </div>
                <div>
                  <dt className="label">Year</dt>
                  <dd className="mt-1 text-ink">{project.year}</dd>
                </div>
                <div>
                  <dt className="label">Categories</dt>
                  <dd className="mt-1 text-ink">
                    {projectCategories(project).join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="label">Stack</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="panel p-5">
              <p className="label">Evidence links</p>
              <ul className="mt-3 space-y-2">
                {project.evidence.map((link) => (
                  <li key={link.href}>
                    <MagneticLink
                      href={link.href}
                      external
                      className="group flex items-center justify-between gap-3 rounded-[var(--radius-control)] border border-line bg-canvas-alt/60 px-3.5 py-3 text-sm text-ink transition-colors hover:border-signal/50"
                    >
                      <span>
                        <span className="block font-medium">{link.label}</span>
                        <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                          {link.kind === "pull-request"
                            ? "GitHub pull request"
                            : "GitHub repository"}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-muted transition-colors group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </MagneticLink>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Opens on GitHub in a new tab. Case-study copy is derived from
                the repository and the author’s own record; inspect the source
                before relying on any detail.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Related ---------------------------------------------------------- */}
      {related.length > 0 ? (
        <section className="mt-20 border-t border-line pt-12">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow index="Continue">Related work</Eyebrow>
                <h2 className="section-title mt-4">
                  Systems that rhyme with this one.
                </h2>
              </div>
              <MagneticLink href="/work" className="btn btn-ghost !min-h-10 !text-sm">
                All work
                <ArrowRight className="size-4" aria-hidden="true" />
              </MagneticLink>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} className="h-full">
                  <ProjectCard project={item} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </article>
  );
}
