/**
 * Journey timeline: education, structured training, open-source work,
 * hackathons, campus leadership and credentials. Education details (degree,
 * university, CGPA, graduation) live here and on the Résumé only.
 */

export type JourneyKind =
  | "education"
  | "training"
  | "open-source"
  | "leadership"
  | "hackathon"
  | "credential";

export interface JourneyItem {
  id: string;
  /** Sort key: higher = more recent. */
  order: number;
  period: string;
  kind: JourneyKind;
  title: string;
  org: string;
  summary: string;
  detail: string[];
  href?: string;
}

export const journeyKindLabels: Record<JourneyKind, string> = {
  education: "Education",
  training: "Structured training",
  "open-source": "Open source",
  leadership: "Campus leadership",
  hackathon: "Hackathons",
  credential: "Credentials",
};

export const journey: JourneyItem[] = [
  {
    id: "vit",
    order: 10,
    period: "Aug 2024 – May 2028 (expected)",
    kind: "education",
    title: "B.Tech, Computer Science and Engineering (Core)",
    org: "VIT Bhopal University",
    summary:
      "Undergraduate degree spanning data structures, databases, networks, operating systems, software engineering and applied computing.",
    detail: [
      "CGPA 8.83 / 10 as of 17 December 2026.",
      "Relevant coursework: Data Structures & Algorithms, OOP, Database Management Systems, Computer Networks, Operating Systems, Probability & Statistics, Applied Linear Algebra, Cloud Computing, Software Engineering and Open Source Software.",
      "Class of 2028.",
    ],
  },
  {
    id: "gssoc",
    order: 30,
    period: "2026",
    kind: "open-source",
    title: "Open-source contributor",
    org: "GirlScript Summer of Code 2026 · Dinam",
    summary:
      "Four merged pull requests to Dinam covering keyboard focus shortcuts, configurable search engines, isolated clock state and contribution templates.",
    detail: [
      "PR #28 — search focus shortcuts and keyboard interaction.",
      "PR #35 — configurable search engines.",
      "PR #37 — isolated clock state to avoid unrelated re-renders.",
      "PR #104 — issue and pull-request templates for maintainers.",
    ],
    href: "https://github.com/AshutoshDash1999/dinam/pulls?q=is%3Apr+author%3Agoyalk01+is%3Amerged",
  },
  {
    id: "cloud-genai",
    order: 40,
    period: "Nov 2025 – Jan 2026",
    kind: "training",
    title: "Generative AI Virtual Internship",
    org: "SmartBridge / SmartInternz · AICTE-supported virtual training · Remote",
    summary:
      "Structured virtual training building retrieval-augmented generation pipelines with Vertex AI and the Gemini API.",
    detail: [
      "Built RAG pipelines that retrieve relevant passages from structured and unstructured documents using embedding-based vector search.",
      "Explored prompt design, grounding answers in retrieved context, relevance evaluation and multimodal document understanding.",
      "Covered responsible AI concepts including fairness, bias mitigation and governance.",
    ],
  },
  {
    id: "sih-2025",
    order: 50,
    period: "2025",
    kind: "hackathon",
    title: "Smart India Hackathon — SmartTransit",
    org: "VIT Bhopal internal round",
    summary:
      "Led a six-member team building a public-transit tracking prototype with simulated GPS feeds and a map-based interface.",
    detail: [
      "Team lead for a six-member team; contributed GPS simulation, backend models and map-based visualization.",
      "Merged upstream PRs added GPS request validation, schema, simulator and prediction-related scripts to the shared repository.",
      "Top 45 of 950+ teams in the institute-level internal round.",
    ],
    href: "https://github.com/abhinav-atul/Smart-Transit",
  },
  {
    id: "rosetta",
    order: 55,
    period: "2025",
    kind: "hackathon",
    title: "Rosetta Code Hackathon",
    org: "NIT Hamirpur",
    summary:
      "Top 40 of 130+ teams, advancing to the hybrid semifinal round.",
    detail: [
      "Top 40 of 130+ teams in the preliminary round.",
      "Advanced to the hybrid semifinal round.",
    ],
  },
  {
    id: "servicenow",
    order: 60,
    period: "May 2026",
    kind: "training",
    title: "ServiceNow Virtual Internship Program",
    org: "ServiceNow University / SmartBridge · AICTE-supported virtual training · Remote",
    summary:
      "Structured learning in enterprise workflow automation, agentic AI and application integration.",
    detail: [
      "Studied how business workflows map onto platform capabilities for automation and integration.",
      "Covered agentic AI and application integration workflows.",
    ],
  },
  {
    id: "mun-core",
    order: 66,
    period: "Apr 2026 – Sep 2026",
    kind: "leadership",
    title: "Technical Team Core Member",
    org: "MUN Club · VIT Bhopal University",
    summary:
      "Built event software for committee sessions, including session controls, speaker queues, timing logic and live auction state.",
    detail: [
      "Worked across session controls, speaker queue operations and timing logic.",
      "Built real-time auction state used during club events.",
    ],
  },
  {
    id: "mun-lead",
    order: 76,
    period: "Oct 2026 – Present",
    kind: "leadership",
    title: "Technical Lead",
    org: "MUN Club · VIT Bhopal University",
    summary:
      "Lead the club's technical team, setting direction for the event software used across committee sessions and auctions.",
    detail: [
      "Promoted from Technical Team Core Member in October 2026.",
      "Own technical planning and delivery for club event software.",
    ],
    href: "https://github.com/goyalk01/MUN",
  },
  {
    id: "dsa-community",
    order: 80,
    period: "2026",
    kind: "leadership",
    title: "Content Lead — DSA Community",
    org: "VIT Bhopal University",
    summary:
      "Content Lead with the DSA Community, following earlier involvement with the Finance team.",
    detail: [
      "Earlier finance-team support covered budgeting and event logistics.",
    ],
  },
  {
    id: "credentials",
    order: 90,
    period: "2025 – 2026",
    kind: "credential",
    title: "Certifications and skill badges",
    org: "NPTEL · Oracle · Google Cloud · Amazon/Coursera",
    summary: "Completed certifications and skill badges.",
    detail: [
      "Cloud Computing (Elite) — NPTEL / IIT Kharagpur.",
      "Oracle Cloud Infrastructure 2025 Certified Networking Professional — Oracle.",
      "Prompt Design in Vertex AI — Google Cloud Skill Badge.",
      "Multimodal RAG with Gemini — Google Cloud Skill Badge.",
      "Generative AI in Software Development — Amazon / Coursera.",
    ],
  },
];
