const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const siteUrl =
  configuredSiteUrl && /^https?:\/\/[^/\s]+/.test(configuredSiteUrl)
    ? configuredSiteUrl
    : "http://localhost:3000";

export const site = {
  name: "Krish Goyal",
  title: "Krish Goyal — Systems in Motion",
  description:
    "Portfolio of Krish Goyal, a Computer Science & Engineering undergraduate at VIT Bhopal building full-stack software, backend services and applied AI systems.",
  shortDescription:
    "Software engineering × applied AI. Full-stack products, backend services and applied AI systems.",
  url: siteUrl,
  locale: "en_IN",
  creator: "Krish Goyal",
  keywords: [
    "Krish Goyal",
    "software engineer",
    "backend engineer",
    "full stack developer",
    "applied AI",
    "computer vision",
    "VIT Bhopal",
    "portfolio",
  ],
} as const;

export interface NavItem {
  href: string;
  label: string;
  index: string;
  description: string;
}

export const navItems: NavItem[] = [
  {
    href: "/work",
    label: "Work",
    index: "01",
    description: "Selected projects and case studies",
  },
  {
    href: "/about",
    label: "About",
    index: "02",
    description: "The person behind the systems",
  },
  {
    href: "/journey",
    label: "Journey",
    index: "03",
    description: "Education, training and milestones",
  },
  {
    href: "/open-source",
    label: "Open Source",
    index: "04",
    description: "Merged upstream contributions",
  },
  {
    href: "/lab",
    label: "Lab",
    index: "05",
    description: "Experiments in motion and interaction",
  },
];

export const secondaryNav = [
  { href: "/contact", label: "Contact" },
  { href: "/resume", label: "Résumé" },
] as const;
