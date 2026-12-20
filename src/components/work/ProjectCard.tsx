import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Accent, Project } from "@/content/types";
import { categoryLabel, statusLabel } from "@/content/projects";
import { ProjectGlyph } from "./ProjectGlyph";
import { cx } from "@/lib/utils";

const accentText: Record<Accent, string> = {
  signal: "text-signal",
  warm: "text-warm",
  aurora: "text-aurora",
  spectral: "text-spectral",
};

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const accent = accentText[project.accent];

  return (
    <article className="panel tick-corners group relative flex h-full flex-col overflow-hidden transition-colors duration-500 hover:border-signal/35">
      <div
        aria-hidden="true"
        className="relative aspect-[16/9] overflow-hidden border-b border-line bg-canvas-alt"
      >
        <div className="grid-field pointer-events-none absolute inset-0 opacity-40" />
        <div className="media-zoom absolute inset-0">
          <ProjectGlyph
            motif={project.motif}
            accent={project.accent}
            slug={`card-${project.slug}`}
          />
        </div>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-canvas-alt to-transparent" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          <span className="chip border-line-strong bg-canvas/70 backdrop-blur">
            {statusLabel(project)}
          </span>
          <span className="chip border-line-strong bg-canvas/70 backdrop-blur">
            {project.year}
          </span>
        </div>

        {project.featured ? (
          <span className="absolute right-4 top-4 rounded-full border border-signal/40 bg-canvas/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-signal backdrop-blur">
            Flagship
          </span>
        ) : null}

        <p className="absolute bottom-3 left-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2">
          <span className={cx("size-1.5 rounded-full bg-current", accent)} />
          {project.motif}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="label">{project.categories.map(categoryLabel).join(" · ")}</p>
        <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-signal">
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {compact ? project.headline : project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, compact ? 3 : 4).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-5 [margin-top:1.5rem]">
          <span className="label">{project.role.split(" · ")[0]}</span>
          <span
            className={cx(
              "flex size-9 items-center justify-center rounded-full border border-line text-ink-2 transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-ink",
            )}
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">Open case study</span>
          </span>
        </div>
      </div>
    </article>
  );
}
