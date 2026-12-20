import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { ProjectGlyph } from "./ProjectGlyph";
import { statusLabel } from "@/content/projects";
import { cx } from "@/lib/utils";

export function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <li className="group relative border-t border-line last:border-b">
      <Link
        href={`/work/${project.slug}`}
        className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-5 py-7 transition-colors duration-300 md:grid-cols-[3.5rem_1.4fr_1fr_auto] md:items-center md:gap-x-8 md:py-8"
        aria-label={`${project.title} — ${project.headline}`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-[calc(var(--page-gutter)*-1)] right-[calc(var(--page-gutter)*-1)] -z-10 bg-surface/0 transition-colors duration-300 group-hover:bg-surface/50"
        />
        <span className="label hidden md:block">
          {String(index).padStart(2, "0")}
        </span>

        <span className="col-span-2 md:col-span-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-2xl font-medium tracking-tight text-ink transition-colors group-hover:text-signal md:text-[1.75rem]">
              {project.title}
            </span>
            <span className="chip">{statusLabel(project)}</span>
          </span>
          <span className="mt-2 block max-w-[46ch] text-sm leading-relaxed text-muted">
            {project.summary}
          </span>
        </span>

        <span className="col-span-2 flex flex-wrap gap-1.5 md:col-span-1">
          {project.stack.slice(0, 3).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </span>

        <span className="col-span-2 flex items-center justify-between gap-4 md:col-span-1 md:justify-end">
          <span
            className={cx(
              "hidden h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-canvas-alt transition-colors lg:block",
              "group-hover:border-line-strong",
            )}
            aria-hidden="true"
          >
            <ProjectGlyph
              motif={project.motif}
              accent={project.accent}
              slug={`row-${project.slug}`}
            />
          </span>
          <span className="card-arrow flex size-10 items-center justify-center rounded-full border border-line text-ink-2 transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-ink">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </li>
  );
}
