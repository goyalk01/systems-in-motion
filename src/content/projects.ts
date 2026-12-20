import { CATEGORIES, type CategoryId, type Project } from "./types";
import { flagshipProjects } from "./projects.flagship";
import { archiveProjects } from "./projects.archive";

export * from "./types";
export { flagshipProjects, archiveProjects };

/** Curated order: flagship narrative first, then the archive. */
export const allProjects: Project[] = [...flagshipProjects, ...archiveProjects].sort(
  (a, b) => a.order - b.order,
);

export const featuredProjects = allProjects.filter((project) => project.featured);

export const defaultArchiveProjects = allProjects.filter(
  (project) => !project.archiveOnly,
);

export function getProject(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project): Project[] {
  return project.related
    .map((slug) => getProject(slug))
    .filter((related): related is Project => Boolean(related));
}

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}

export function projectCategories(project: Project): string[] {
  return project.categories.map(categoryLabel);
}

export function projectHref(slug: string): `/work/${string}` {
  return `/work/${slug}`;
}

export function statusLabel(project: Project): string {
  return project.status === "merged-contribution"
    ? "Merged contribution"
    : "Independent build";
}

export const projectSlugs = allProjects.map((project) => project.slug);

export const totalProjectCount = allProjects.length;
