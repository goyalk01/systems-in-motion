import type { MetadataRoute } from "next";
import { allProjects } from "@/content/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const today = new Date();

  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
  }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/journey", priority: 0.6, changeFrequency: "monthly" },
    { path: "/open-source", priority: 0.7, changeFrequency: "monthly" },
    { path: "/lab", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/resume", priority: 0.5, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route.path === "/" ? "" : route.path}`,
      lastModified: today,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...allProjects.map((project) => ({
      url: `${base}/work/${project.slug}`,
      lastModified: today,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.8 : 0.5,
    })),
  ];
}
