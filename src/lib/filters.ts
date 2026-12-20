import { CATEGORIES, type CategoryId, type Project } from "@/content/types";

export interface WorkFilterState {
  category: CategoryId | "all";
  query: string;
}

export const ALL_CATEGORY = "all" as const;

export function isCategoryId(value: string): value is CategoryId {
  return CATEGORIES.some((category) => category.id === value);
}

/**
 * Normalises raw URL values into a valid filter state. Unknown categories fall
 * back to "all" so a stale or hand-edited link never produces an empty page.
 */
export function parseWorkParams(params: {
  category?: string | string[];
  q?: string | string[];
}): WorkFilterState {
  const rawCategory = Array.isArray(params.category)
    ? params.category[0]
    : params.category;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;

  return {
    category:
      rawCategory && isCategoryId(rawCategory) ? rawCategory : ALL_CATEGORY,
    query: (rawQuery ?? "").trim().slice(0, 80),
  };
}

export function buildWorkQuery(state: WorkFilterState): string {
  const params = new URLSearchParams();
  if (state.category !== ALL_CATEGORY) params.set("category", state.category);
  if (state.query) params.set("q", state.query);
  const query = params.toString();
  return query ? `?${query}` : "";
}

function searchableText(project: Project): string {
  const categories = project.categories
    .map((id) => CATEGORIES.find((category) => category.id === id)?.label ?? id)
    .join(" ");

  return [
    project.title,
    project.summary,
    project.role,
    project.statusNote,
    project.stack.join(" "),
    categories,
  ]
    .join(" ")
    .toLowerCase();
}

export function filterProjects(
  projects: Project[],
  state: WorkFilterState,
): Project[] {
  const query = state.query.toLowerCase();

  return projects.filter((project) => {
    const categoryMatch =
      state.category === ALL_CATEGORY ||
      project.categories.includes(state.category);
    if (!categoryMatch) return false;
    if (!query) return true;
    return searchableText(project).includes(query);
  });
}

export function categoryCounts(
  projects: Project[],
): Record<CategoryId | "all", number> {
  const counts = { all: projects.length } as Record<CategoryId | "all", number>;
  for (const category of CATEGORIES) {
    counts[category.id] = projects.filter((project) =>
      project.categories.includes(category.id),
    ).length;
  }
  return counts;
}
