/**
 * Public-safe profile facts. Source: Krish_Goyal_Master_Profile.md (Section 1, 4, 5).
 * Deliberately omitted: phone, email addresses, college ID, home town, DOB,
 * availability windows, stipend expectations and application history.
 */

export const profile = {
  name: "Krish Goyal",
  shortName: "Krish",
  monogram: "KG",
  role: "Computer Science & Engineering undergraduate",
  degree: "B.Tech, Computer Science and Engineering (Core)",
  university: "VIT Bhopal University",
  studyPeriod: "2024 – 2028 (expected)",
  cohort: "Class of 2028",
  location: "Bhopal, Madhya Pradesh, India",
  cgpa: "8.83 / 10",
  cgpaAsOf: "as of 17 December 2026",
  headline: "Engineering systems that move ideas forward.",
  intro:
    "Computer Science & Engineering undergraduate at VIT Bhopal University. I build full-stack software, backend services and applied AI with an eye for reliability and thoughtful design.",
  positioning:
    "Open to software engineering, applied AI and collaborative technical opportunities.",
  links: {
    github: "https://github.com/goyalk01",
    linkedin: "https://www.linkedin.com/in/krish-goyal-b58a31320/",
    leetcode: "https://leetcode.com/u/Goyalk/",
  },
  /** Verified merged upstream PRs documented in Section 5.3 of the profile. */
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
    note: "Preferred professional contact channel.",
  },
  {
    key: "leetcode",
    label: "LeetCode",
    handle: "@Goyalk",
    href: profile.links.leetcode,
    note: "Data structures, algorithms and SQL practice.",
  },
];
