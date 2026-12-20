import { categoryLabel, allProjects } from "@/content/projects";
import { navItems, secondaryNav } from "@/lib/site";

export interface SearchEntry {
  id: string;
  title: string;
  href: string;
  group: "Pages" | "Work";
  meta: string;
  keywords: string;
}

/**
 * Built on the server and passed to the client palette as plain data, so the
 * full case-study copy never enters the client bundle.
 */
export function buildSearchIndex(): SearchEntry[] {
  const pages: SearchEntry[] = [
    {
      id: "page-home",
      title: "Home",
      href: "/",
      group: "Pages",
      meta: "Identity, selected work and approach",
      keywords: "home index krish goyal signal",
    },
    ...navItems.map((item) => ({
      id: `page-${item.href.replace("/", "")}`,
      title: item.label,
      href: item.href,
      group: "Pages" as const,
      meta: item.description,
      keywords: `${item.label} ${item.description}`.toLowerCase(),
    })),
    ...secondaryNav.map((item) => ({
      id: `page-${item.href.replace("/", "")}`,
      title: item.label,
      href: item.href,
      group: "Pages" as const,
      meta:
        item.href === "/resume"
          ? "Résumé with PDF download and print support"
          : "How to get in touch",
      keywords: `${item.label} contact resume`.toLowerCase(),
    })),
  ];

  const work: SearchEntry[] = allProjects.map((project) => ({
    id: `work-${project.slug}`,
    title: project.title,
    href: `/work/${project.slug}`,
    group: "Work",
    meta: project.summary,
    keywords: [
      project.title,
      project.stack.join(" "),
      project.categories.map(categoryLabel).join(" "),
      project.year,
      project.role,
    ]
      .join(" ")
      .toLowerCase(),
  }));

  return [...pages, ...work];
}
