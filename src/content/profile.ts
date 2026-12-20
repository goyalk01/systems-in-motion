/**
 * Public profile facts. Phone numbers, college ID, home address, date of birth,
 * availability windows, stipend expectations and application history stay
 * private. Public contact email is intentionally published on Contact and Résumé.
 */

export const profile = {
  name: "Krish Goyal",
  shortName: "Krish",
  monogram: "KG",
  role: "Software Engineer · Systems Builder",
  /** Academic details are only rendered on the Journey and Résumé pages. */
  degree: "B.Tech, Computer Science and Engineering (Core)",
  university: "VIT Bhopal University",
  studyPeriod: "2024 – 2028 (expected)",
  cohort: "Class of 2028",
  location: "Bhopal, Madhya Pradesh, India",
  cgpa: "8.83 / 10",
  cgpaAsOf: "as of 17 December 2026",
  headline: "Engineering systems that move ideas forward.",
  intro:
    "Software engineer and systems builder. I design and ship full-stack products, backend services and applied AI systems — with an eye for reliability, clean boundaries and thoughtful design.",
  positioning:
    "Open to software engineering, applied AI and collaborative technical opportunities.",
  email: "goyalk0109@gmail.com",
  links: {
    github: "https://github.com/goyalk01",
    linkedin: "https://www.linkedin.com/in/krish-goyal-b58a31320/",
    leetcode: "https://leetcode.com/u/Goyalk/",
  },
  /** Merged upstream PRs documented in the public contribution record. */
  upstreamMergedPrs: 8,
  /** Additional merged PRs inside repositories owned by Krish. */
  ownedMergedPrs: 2,
} as const;

export type SocialKey = keyof typeof profile.links;

export const socialMeta: {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  note: string;
}[] = [
  {
    key: "github",
    label: "GitHub",
    handle: "@goyalk01",
    href: profile.links.github,
    note: "Source code, feature branches and merged pull requests.",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "Krish Goyal",
    href: profile.links.linkedin,
    note: "Professional profile and work history.",
  },
  {
    key: "leetcode",
    label: "LeetCode",
    handle: "@Goyalk",
    href: profile.links.leetcode,
    note: "Data structures, algorithms and SQL practice.",
  },
];
