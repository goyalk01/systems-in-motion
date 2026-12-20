import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { categoryLabel, statusLabel } from "@/content/projects";
import { ProjectGlyph } from "./ProjectGlyph";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <article className="panel tick-corners group relative flex h-full flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="relative aspect-[16/9] overflow-hidden border-b border-line bg-canvas-alt"
      >
        <div className="media-zoom absolute inset-0">
          <ProjectGlyph
            motif={project.motif}
            accent={project.accent}
            slug={`card-${project.slug}`}
          />
        </div>
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          <span className="chip border-line-strong bg-canvas/70 backdrop-blur">
            {statusLabel(project)}
          </span>
          <span className="chip border-line-strong bg-canvas/70 backdrop-blur">
            {project.year}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="label">
          {project.categories.map(categoryLabel).join(" · ")}
        </p>
        <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink">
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
          <span className="flex size-9 items-center justify-center rounded-full border border-line text-ink-2 transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-ink">
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">Open case study</span>
          </span>
        </div>
      </div>
    </article>
  );
}
