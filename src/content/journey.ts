/**
 * Journey timeline. Every entry carries an explicit evidence label so
 * reported achievements never read as externally verified results.
 */

export type JourneyKind =
  | "education"
  | "training"
  | "open-source"
  | "leadership"
  | "hackathon"
  | "credential";

export type EvidenceLevel = "verified" | "reported" | "pending";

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
  evidence: EvidenceLevel;
  evidenceNote: string;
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

export const evidenceLabels: Record<EvidenceLevel, string> = {
  verified: "Verified in repository",
  reported: "Résumé-reported",
  pending: "Verification pending",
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
      "CGPA 8.83 / 10 as of 17 December 2026; no active backlogs confirmed at that date.",
      "Relevant coursework: Data Structures & Algorithms, OOP, Database Management Systems, Computer Networks, Operating Systems, Probability & Statistics, Applied Linear Algebra, Cloud Computing, Software Engineering and Open Source Software.",
      "Class of 2028; currently in the pre-final-year stage of the programme.",
    ],
    evidence: "verified",
    evidenceNote: "Applicant-confirmed academic record, 17 December 2026.",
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
    evidence: "verified",
    evidenceNote:
      "Merged PRs are publicly linked on GitHub. Programme percentile is résumé-reported and not published here.",
    href: "https://github.com/AshutoshDash1999/dinam/pulls?q=is%3Apr+author%3Agoyalk01+is%3Amerged",
  },
  {
    id: "cloud-genai",
    order: 40,
    period: "Nov 2025 – Jan 2026",
    kind: "training",
    title: "Generative AI Virtual Internship",
    org: "SmartBridge / SmartInternz · AICTE-supported · Remote",
    summary:
      "Structured virtual training building retrieval-augmented generation pipelines with Vertex AI and the Gemini API.",
    detail: [
      "Built RAG pipelines that retrieve relevant passages from structured and unstructured documents using embedding-based vector search.",
      "Explored prompt design, grounding answers in retrieved context, relevance evaluation and multimodal document understanding.",
      "Studied responsible AI concepts including fairness, bias mitigation and governance.",
      "Classification: virtual training programme — not employment at Google.",
    ],
    evidence: "reported",
    evidenceNote:
      "Certificate and completion record listed in saved résumés; public verification link not yet attached.",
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
      "Résumé-reported result: top 45 of 950+ teams in the institute-level internal round. This is not a national result.",
    ],
    evidence: "reported",
    evidenceNote:
      "Institute-round ranking is résumé-reported; code contributions are publicly linked.",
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
      "Reported selection among the top 40 of 130+ teams and advancement to the hybrid semifinal round.",
    detail: [
      "Listed in saved résumés as top 40 of 130+ teams, advancing to a hybrid semifinal.",
      "Kept on the timeline as reported history; award certificate has not yet been attached for public verification.",
    ],
    evidence: "pending",
    evidenceNote:
      "Certificate or official result sheet not yet obtained; treat as unverified.",
  },
  {
    id: "servicenow",
    order: 60,
    period: "May 2026",
    kind: "training",
    title: "ServiceNow Virtual Internship Program",
    org: "ServiceNow University / SmartBridge · AICTE-supported · Remote",
    summary:
      "Structured learning in enterprise workflow automation, agentic AI and application integration.",
    detail: [
      "Studied how business workflows map onto platform capabilities for automation and integration.",
      "Classification: virtual training programme — not employment at ServiceNow.",
    ],
    evidence: "reported",
    evidenceNote:
      "Completion listed in résumés; provider wording kept explicit.",
  },
  {
    id: "mun",
    order: 70,
    period: "2025 – 2026",
    kind: "leadership",
    title: "Technical Team — MUN Club",
    org: "VIT Bhopal University",
    summary:
      "Helped build event software used for committee sessions, including a chair dashboard and auction tooling.",
    detail: [
      "Worked on session controls, speaker queue operations, timing logic and real-time auction state for club events.",
      "Saved résumé versions describe both member and technical lead titles; the exact title and tenure are being confirmed before publication.",
    ],
    evidence: "pending",
    evidenceNote: "Exact role title and dates to be confirmed.",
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
      "Announced in November 2026 as Content Lead, following earlier participation with the Finance team.",
    detail: [
      "Earlier résumé versions describe finance-team support with budgeting and event logistics.",
      "Content-lead responsibilities and specific outputs are being confirmed before being quantified.",
    ],
    evidence: "pending",
    evidenceNote: "Announced role; scope not yet documented publicly.",
  },
  {
    id: "credentials",
    order: 90,
    period: "2025 – 2026",
    kind: "credential",
    title: "Certifications and skill badges",
    org: "NPTEL · Oracle · Google Cloud · Amazon/Coursera",
    summary:
      "A compact list of completed credentials, kept separate from hands-on project evidence.",
    detail: [
      "Cloud Computing (Elite) — NPTEL / IIT Kharagpur.",
      "Oracle Cloud Infrastructure 2025 Certified Networking Professional — Oracle.",
      "Prompt Design in Vertex AI — Google Cloud Skill Badge.",
      "Multimodal RAG with Gemini — Google Cloud Skill Badge.",
      "Generative AI in Software Development — Amazon / Coursera.",
    ],
    evidence: "reported",
    evidenceNote:
      "Credential titles are listed in saved résumés. Verification URLs and IDs will be attached once the certificates are on hand; no credential IDs are published here.",
  },
];
