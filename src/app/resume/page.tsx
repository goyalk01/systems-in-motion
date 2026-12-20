import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile, socialMeta } from "@/content/profile";
import { flagshipProjects } from "@/content/projects";
import { upstreamContributions } from "@/content/contributions";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { PrintButton } from "@/components/resume/PrintButton";
import { ResumeRail } from "@/components/resume/ResumeRail";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Public-safe résumé for Krish Goyal — education, merged open-source contributions, selected projects and skills. Phone and email intentionally omitted.",
  alternates: { canonical: "/resume" },
};

const skillLines = [
  {
    label: "Languages",
    value: "Java, Python, TypeScript / JavaScript, SQL, Dart",
  },
  {
    label: "Backend & data",
    value:
      "Spring Boot, FastAPI, Next.js route handlers, PostgreSQL, Prisma, SQLite / Drift, Firestore, WebSockets",
  },
  {
    label: "Frontend",
    value:
      "React, Next.js, Tailwind CSS, GSAP / ScrollTrigger, Flutter, accessible and keyboard-first interaction",
  },
  {
    label: "ML & security",
    value: "PyTorch, scikit-learn, Snort, RAG with Gemini / Vertex AI, pytest",
  },
];

const certifications = [
  "Cloud Computing (Elite) — NPTEL / IIT Kharagpur",
  "Oracle Cloud Infrastructure 2025 Certified Networking Professional — Oracle",
  "Prompt Design in Vertex AI — Google Cloud Skill Badge",
  "Multimodal RAG with Gemini — Google Cloud Skill Badge",
  "Generative AI in Software Development — Amazon / Coursera",
];

const training = [
  {
    period: "Nov 2025 – Jan 2026",
    title: "Generative AI Virtual Internship · SmartBridge / SmartInternz",
    detail:
      "AICTE-supported structured virtual training. RAG pipelines with Vertex AI and the Gemini API; retrieval grounding, relevance evaluation and multimodal document understanding. Training programme — not employment at Google.",
  },
  {
    period: "May 2026",
    title: "ServiceNow Virtual Internship Program · ServiceNow / SmartBridge",
    detail:
      "AICTE-supported structured virtual training in enterprise workflow automation, agentic AI and application integration. Training programme — not employment at ServiceNow.",
  },
];

const projectBlurbs: Record<string, string[]> = {
  novaforms: [
    "Connected a Next.js form builder to Spring Boot endpoints for form create, publish and retrieve.",
    "Enforced visibility and access rules in backend code; added record/date-range selection feeding CSV, Excel (Apache POI) and PDF export writers.",
  ],
  payloom: [
    "Verified webhook signatures with HMAC-SHA256 before reconciliation and recorded processed event IDs to handle duplicate delivery.",
    "Modelled orders, payments and events with Prisma; grouped reconciliation writes in transactions with distinct captured and failed paths.",
  ],
  apac: [
    "Built dependency cascades with visited-node tracking and explicit depth bounds; exposed progress callbacks and structured outcome events.",
    "Recorded action logs for undo, abstracted Firestore behind a repository, and tested orchestration with mocked model/tool responses.",
  ],
  steadyai: [
    "Merged upstream PR #1: contributed to the Node-to-FastAPI migration, authentication and workspace role checks, and Alembic schema migrations.",
    "Added fixture-based API contract comparisons covering response structures and status codes while normalising known time-varying fields.",
  ],
  "mp-surya-drishti": [
    "Implemented overlapping tiled inference for large overhead imagery with Gaussian-weighted stitching across tile overlaps.",
    "Implemented Focal and Dice losses and added tests for tile coverage, output dimensions and weight-map behaviour.",
  ],
};

export default function ResumePage() {
  return (
    <div className="pb-24">
      <ResumeRail />
      <header className="no-print relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-12 md:py-16">
          <Link
            href="/contact"
            className="label inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-signal"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Contact
          </Link>
          <Eyebrow index="Résumé / 07" className="mt-8">
            Public-safe, print-ready
          </Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 text-ink"
            lines={[
              "The one-page version.",
              <span key="line-2">
                Nothing private<span className="text-signal">.</span>
              </span>,
            ]}
          />
          <Reveal delay={0.3}>
            <p className="prose-editorial mt-6 text-base">
              This page prints cleanly to A4 or US Letter. Phone number, email
              addresses, campus IDs and home address are intentionally omitted.
              The same content is available as case studies across the site.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PrintButton />
              <Link href="/work" className="btn btn-ghost">
                Read the full case studies
              </Link>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="container-page mt-10 print:mt-0">
        <article id="resume-article" className="print-sheet panel p-6 sm:p-8 md:p-12">
          {/* Identity --------------------------------------------------- */}
          <header className="border-b border-line pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
                  {profile.name}
                </h2>
                <p className="mt-1 text-sm text-ink-2">
                  {profile.role} · {profile.university}
                </p>
                <p className="mt-0.5 text-xs text-muted">{profile.location}</p>
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {socialMeta.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-2 underline-offset-4 hover:text-signal hover:underline"
                    >
                      {social.label}
                    </a>
                    <span className="ml-2 hidden font-mono text-[10px] text-muted print:inline">
                      {social.href.replace(/^https?:\/\//, "")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* Summary ---------------------------------------------------- */}
          <section id="resume-summary" className="scroll-mt-28 pt-6">
            <p className="max-w-none text-sm leading-relaxed text-ink-2">
              Computer Science & Engineering undergraduate ({profile.studyPeriod},
              expected graduation May 2028; CGPA {profile.cgpa} as of 17 December
              2026) who builds full-stack products, backend services and applied
              AI systems. Eight merged upstream pull requests across four
              repositories. Most interested in where rules, data consistency and
              interface behaviour meet.
            </p>
          </section>

          {/* Education -------------------------------------------------- */}
          <section
            id="resume-education"
            className="mt-6 scroll-mt-28 border-t border-line pt-5"
          >
            <h3 className="label label-strong">Education</h3>
            <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-sm font-medium text-ink">
                {profile.university} — {profile.degree}
              </p>
              <p className="whitespace-nowrap font-mono text-[11px] text-muted">
                Aug 2024 – May 2028 (expected)
              </p>
            </div>
            <p className="mt-1 text-sm text-ink-2">
              CGPA {profile.cgpa} ({profile.cgpaAsOf}). Relevant coursework: Data
              Structures & Algorithms, DBMS, Computer Networks, Operating
              Systems, Cloud Computing, OOP, Software Engineering, Probability &
              Statistics, Applied Linear Algebra.
            </p>
          </section>

          {/* Open source ------------------------------------------------ */}
          <section
            id="resume-open-source"
            className="mt-6 scroll-mt-28 border-t border-line pt-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="label label-strong">
                Open-source contributions · merged
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                8 upstream PRs · public links on GitHub
              </p>
            </div>
            <ul className="mt-3 space-y-3">
              {Array.from(
                upstreamContributions.reduce((map, item) => {
                  const list = map.get(item.repoLabel) ?? [];
                  list.push(item);
                  map.set(item.repoLabel, list);
                  return map;
                }, new Map<string, typeof upstreamContributions>()),
              ).map(([repoLabel, items]) => (
                <li key={repoLabel}>
                  <p className="text-sm font-medium text-ink">
                    {repoLabel}{" "}
                    <span className="font-mono text-[10px] font-normal text-muted">
                      ({items[0].repo})
                    </span>
                  </p>
                  <ul className="mt-1 space-y-1">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="flex gap-2 text-sm leading-relaxed text-ink-2"
                      >
                        <span className="shrink-0 font-mono text-[11px] text-signal">
                          #{item.pr}
                        </span>
                        <span>
                          {item.scope}
                          {item.pr === 1 && item.repo.includes("Smart-Transit")
                            ? " (documentation)."
                            : "."}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          {/* Projects --------------------------------------------------- */}
          <section
            id="resume-projects"
            className="mt-6 scroll-mt-28 border-t border-line pt-5"
          >
            <h3 className="label label-strong">
              Selected projects · prototypes and merged contributions
            </h3>
            <ul className="mt-3 space-y-4">
              {flagshipProjects.map((project) => (
                <li key={project.slug} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="text-sm font-medium text-ink">
                      {project.title}
                      <span className="font-normal text-muted">
                        {" "}
                        — {project.role.includes("Contributor") ? "contributor" : "independent build"}
                      </span>
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      {project.stack.slice(0, 5).join(" · ")}
                    </p>
                  </div>
                  <ul className="mt-1 space-y-1">
                    {(projectBlurbs[project.slug] ?? []).map((line) => (
                      <li
                        key={line}
                        className="flex gap-2 text-sm leading-relaxed text-ink-2"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1 shrink-0 rounded-full bg-line-strong"
                        />
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              All projects above are source-backed prototypes or reviewed
              contributions. No production usage, revenue or accuracy metric is
              claimed.
            </p>
          </section>

          {/* Skills ----------------------------------------------------- */}
          <section
            id="resume-skills"
            className="mt-6 scroll-mt-28 border-t border-line pt-5"
          >
            <h3 className="label label-strong">Skills</h3>
            <dl className="mt-2 grid gap-1.5 text-sm sm:grid-cols-[9.5rem_1fr]">
              {skillLines.map((line) => (
                <div key={line.label} className="contents">
                  <dt className="font-medium text-ink">{line.label}</dt>
                  <dd className="text-ink-2">{line.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Training --------------------------------------------------- */}
          <section
            id="resume-training"
            className="mt-6 scroll-mt-28 border-t border-line pt-5"
          >
            <h3 className="label label-strong">
              Training · self-reported completion
            </h3>
            <ul className="mt-3 space-y-3">
              {training.map((item) => (
                <li key={item.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <p className="label">Certifications listed in my records</p>
              <ul className="mt-1.5 grid gap-1 sm:grid-cols-2">
                {certifications.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-relaxed text-ink-2"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1 shrink-0 rounded-full bg-line-strong"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Credential titles are listed as self-reported; verification URLs
                and credential IDs are not yet attached.
              </p>
            </div>
          </section>

          {/* Achievements ---------------------------------------------- */}
          <section
            id="resume-achievements"
            className="mt-6 scroll-mt-28 border-t border-line pt-5"
          >
            <h3 className="label label-strong">
              Hackathons & leadership · labelled
            </h3>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink-2">
              <li>
                <span className="font-medium text-ink">
                  Smart India Hackathon 2025 — SmartTransit
                </span>{" "}
                · Team lead, six-member team. Résumé-reported institute internal
                round placement: top 45 of 950+ teams. Not a national result.
                Merged PRs in the shared repository are public.
              </li>
              <li>
                <span className="font-medium text-ink">
                  Rosetta Code Hackathon, NIT Hamirpur (2025)
                </span>{" "}
                · Résumé-reported top 40 of 130+ teams, advanced to hybrid
                semifinal. Certificate pending; treat as unverified.
              </li>
              <li>
                <span className="font-medium text-ink">
                  Technical team, MUN Club · VIT Bhopal
                </span>{" "}
                · Worked on event software for committee sessions and auctions;
                exact role title and tenure being confirmed.
              </li>
            </ul>
          </section>

          <footer className="mt-6 flex flex-col gap-1 border-t border-line pt-4 text-[11px] leading-relaxed text-muted sm:flex-row sm:justify-between">
            <p>
              Public-safe résumé · reviewed 17 December 2026 · phone and email
              intentionally omitted.
            </p>
            <p>Full case studies, evidence links and interactive schematics on this site.</p>
          </footer>
        </article>
      </div>
    </div>
  );
}
