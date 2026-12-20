import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import {
  PDFArray,
  PDFDocument,
  PDFName,
  PDFString,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import { profile } from "../src/content/profile";
import { upstreamContributions } from "../src/content/contributions";
import { flagshipProjects } from "../src/content/projects";

/**
 * Generates the downloadable résumé PDF from the same content shown on
 * /resume. Run with `bun run resume:pdf`. The output is committed to
 * public/krish-goyal-resume.pdf so the download is static and fast.
 */

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 34;
const MARGIN_BOTTOM = 30;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

const ink = rgb(0.078, 0.063, 0.059);
const muted = rgb(0.345, 0.325, 0.31);
const ink2 = rgb(0.23, 0.21, 0.2);
const accent = rgb(0.745, 0.071, 0.235);
const lineColor = rgb(0.86, 0.82, 0.82);

interface Fonts {
  regular: PDFFont;
  bold: PDFFont;
  oblique: PDFFont;
}

const summary =
  "Software Engineer · Systems Builder with a focus on full-stack products, backend services and applied AI systems. Eight merged upstream pull requests across four repositories. Most interested in where rules, data consistency and interface behaviour meet.";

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

const training = [
  {
    period: "Nov 2025 – Jan 2026",
    title: "Generative AI Virtual Internship · SmartBridge / SmartInternz",
    detail:
      "AICTE-supported structured virtual training. Built RAG pipelines with Vertex AI and the Gemini API; retrieval grounding, relevance evaluation and multimodal document understanding.",
  },
  {
    period: "May 2026",
    title: "ServiceNow Virtual Internship Program · ServiceNow / SmartBridge",
    detail:
      "AICTE-supported structured virtual training in enterprise workflow automation, agentic AI and application integration.",
  },
];

const certifications = [
  "Cloud Computing (Elite) — NPTEL / IIT Kharagpur",
  "Oracle Cloud Infrastructure 2025 Certified Networking Professional — Oracle",
  "Prompt Design in Vertex AI — Google Cloud Skill Badge",
  "Multimodal RAG with Gemini — Google Cloud Skill Badge",
  "Generative AI in Software Development — Amazon / Coursera",
];

const achievements = [
  {
    title: "Smart India Hackathon 2025 — SmartTransit",
    rest: " · Team lead, six-member team. Top 45 of 950+ teams in the institute-level internal round. Merged PRs in the shared repository are public.",
  },
  {
    title: "Rosetta Code Hackathon, NIT Hamirpur (2025)",
    rest: " · Top 40 of 130+ teams, advanced to hybrid semifinal round.",
  },
  {
    title: "Technical Lead, MUN Club · VIT Bhopal",
    rest: " · Oct 2026 – Present. Promoted from Technical Team Core Member (Apr – Sep 2026). Built event software for committee sessions and auctions.",
  },
];

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
        continue;
      }
      if (current) lines.push(current);
      if (font.widthOfTextAtSize(word, size) > maxWidth) {
        let chunk = "";
        for (const char of word) {
          if (
            chunk &&
            font.widthOfTextAtSize(chunk + char, size) > maxWidth
          ) {
            lines.push(chunk);
            chunk = char;
          } else {
            chunk += char;
          }
        }
        current = chunk;
      } else {
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

async function buildPdf(): Promise<{ bytes: Uint8Array; pages: number; finalY: number }> {
  const doc = await PDFDocument.create();
  const fonts: Fonts = {
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    oblique: await doc.embedFont(StandardFonts.HelveticaOblique),
  };

  let page: PDFPage = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - 30;

  function addPage() {
    page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - 30;
  }

  function ensure(height: number) {
    if (y - height < MARGIN_BOTTOM) addPage();
  }

  function addLink(url: string, rect: [number, number, number, number]) {
    const annotation = doc.context.register(
      doc.context.obj({
        Type: "Annot",
        Subtype: "Link",
        Rect: rect,
        Border: [0, 0, 0],
        A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
      }),
    );
    let annots = page.node.Annots();
    if (!annots) {
      annots = doc.context.obj([]) as PDFArray;
      page.node.set(PDFName.of("Annots"), annots);
    }
    annots.push(annotation);
  }

  function drawText(
    text: string,
    x: number,
    font: PDFFont,
    size: number,
    color = ink,
    options: {
      rightAligned?: boolean;
      yOffset?: number;
      link?: string;
    } = {},
  ) {
    const baseline = y - size + (options.yOffset ?? 0);
    const textWidth = font.widthOfTextAtSize(text, size);
    const drawX = options.rightAligned
      ? PAGE_WIDTH - MARGIN_X - textWidth
      : x;
    page.drawText(text, { x: drawX, y: baseline, size, font, color });
    if (options.link) {
      addLink(options.link, [drawX, y - size - 1, drawX + textWidth, y + 1]);
    }
  }

  function line(
    text: string,
    x: number,
    font: PDFFont,
    size: number,
    color = ink,
    options: {
      leading?: number;
      rightAligned?: boolean;
    } = {},
  ) {
    const leading = options.leading ?? size * 1.3;
    ensure(leading);
    drawText(text, x, font, size, color, options);
    y -= leading;
  }

  function wrapped(
    text: string,
    x: number,
    font: PDFFont,
    size: number,
    color: PDFRGB,
    maxWidth: number,
    leading = size * 1.3,
  ) {
    for (const part of wrapText(text, font, size, maxWidth)) {
      line(part, x, font, size, color, { leading });
    }
  }

  function sectionHeading(title: string, rightNote?: string) {
    ensure(22);
    y -= 3;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 8.6,
      width: 2.4,
      height: 8.6,
      color: accent,
    });
    drawText(title, MARGIN_X + 7, fonts.bold, 8.6, ink);
    if (rightNote) {
      drawText(rightNote, 0, fonts.regular, 7.1, muted, { rightAligned: true });
    }
    y -= 11.5;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_WIDTH - MARGIN_X, y },
      thickness: 0.5,
      color: lineColor,
    });
    y -= 4.5;
  }

  function bulletLine(
    text: string,
    bulletX: number,
    textX: number,
    size = 7.5,
    leading = 9.7,
    color = ink2,
  ) {
    const parts = wrapText(text, fonts.regular, size, CONTENT_WIDTH - (textX - MARGIN_X));
    for (let i = 0; i < parts.length; i += 1) {
      ensure(leading);
      if (i === 0) {
        page.drawCircle({
          x: bulletX,
          y: y - size * 0.72,
          size: 1.25,
          color: accent,
        });
      }
      drawText(parts[i], textX, fonts.regular, size, color);
      y -= leading;
    }
  }

  // Header -----------------------------------------------------------------
  line(profile.name, MARGIN_X, fonts.bold, 21, ink, { leading: 23 });
  line(
    `${profile.role} · ${profile.university}`,
    MARGIN_X,
    fonts.regular,
    9.2,
    ink2,
    { leading: 11.6 },
  );
  line(profile.location, MARGIN_X, fonts.regular, 7.8, muted, {
    leading: 10.4,
  });
  ensure(9.8);
  const contacts = [
    { text: profile.email, url: `mailto:${profile.email}` },
    {
      text: profile.links.github.replace(/^https?:\/\//, ""),
      url: profile.links.github,
    },
    {
      text: profile.links.linkedin.replace(/^https?:\/\//, ""),
      url: profile.links.linkedin,
    },
    {
      text: profile.links.leetcode.replace(/^https?:\/\//, ""),
      url: profile.links.leetcode,
    },
  ];
  {
    const size = 7.7;
    const separator = " · ";
    const separatorWidth = fonts.regular.widthOfTextAtSize(separator, size);
    let cursorX = MARGIN_X;
    contacts.forEach((contact, index) => {
      if (index > 0) {
        page.drawText(separator, {
          x: cursorX,
          y: y - size,
          size,
          font: fonts.regular,
          color: ink2,
        });
        cursorX += separatorWidth;
      }
      const width = fonts.regular.widthOfTextAtSize(contact.text, size);
      page.drawText(contact.text, {
        x: cursorX,
        y: y - size,
        size,
        font: fonts.regular,
        color: ink2,
      });
      addLink(contact.url, [cursorX, y - size - 1, cursorX + width, y + 1]);
      cursorX += width;
    });
    y -= 9.8;
  }
  y -= 3;
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: PAGE_WIDTH - MARGIN_X, y },
    thickness: 1.2,
    color: accent,
  });
  y -= 8;

  // Summary ----------------------------------------------------------------
  sectionHeading("SUMMARY");
  wrapped(summary, MARGIN_X, fonts.regular, 7.6, ink2, CONTENT_WIDTH, 9.9);
  y -= 2;

  // Education --------------------------------------------------------------
  sectionHeading("EDUCATION");
  const eduLeft = `${profile.university} — ${profile.degree}`;
  const eduRight = "Aug 2024 – May 2028 (expected)";
  ensure(10);
  drawText(eduLeft, MARGIN_X, fonts.bold, 7.8, ink);
  drawText(eduRight, 0, fonts.regular, 7.2, muted, { rightAligned: true });
  y -= 9.8;
  wrapped(
    `CGPA ${profile.cgpa} (${profile.cgpaAsOf}). Relevant coursework: Data Structures & Algorithms, DBMS, Computer Networks, Operating Systems, Cloud Computing, OOP, Software Engineering, Probability & Statistics, Applied Linear Algebra.`,
    MARGIN_X,
    fonts.regular,
    7.5,
    ink2,
    CONTENT_WIDTH,
    9.6,
  );
  y -= 2;

  // Open source ------------------------------------------------------------
  sectionHeading(
    "OPEN-SOURCE CONTRIBUTIONS · MERGED",
    `${upstreamContributions.length} upstream PRs`,
  );
  const repoGroups = new Map<string, typeof upstreamContributions>();
  for (const item of upstreamContributions) {
    const list = repoGroups.get(item.repoLabel) ?? [];
    list.push(item);
    repoGroups.set(item.repoLabel, list);
  }
  for (const [repoLabel, items] of repoGroups) {
    ensure(10);
    const repoUrl = `https://github.com/${items[0].repo}`;
    drawText(repoLabel, MARGIN_X, fonts.bold, 7.7, ink, { link: repoUrl });
    const labelWidth = fonts.bold.widthOfTextAtSize(repoLabel, 7.7);
    drawText(
      ` (${items[0].repo})`,
      MARGIN_X + labelWidth,
      fonts.regular,
      7.1,
      muted,
      { link: repoUrl },
    );
    y -= 9.5;
    for (const item of items) {
      const scope = `${item.scope.trim().replace(/\.+$/, "")}.`;
      const parts = wrapText(
        scope,
        fonts.regular,
        7.45,
        CONTENT_WIDTH - 24,
      );
      for (let i = 0; i < parts.length; i += 1) {
        ensure(9.5);
        if (i === 0) {
          drawText(`#${item.pr}`, MARGIN_X + 6, fonts.bold, 7.2, accent, {
            link: item.href,
          });
        }
        drawText(parts[i], MARGIN_X + 24, fonts.regular, 7.45, ink2);
        y -= 9.5;
      }
    }
    y -= 1.6;
  }
  y -= 1;

  // Selected projects ------------------------------------------------------
  sectionHeading("SELECTED PROJECTS");
  for (const project of flagshipProjects) {
    const isContributor = project.role.includes("Contributor");
    ensure(19);
    const githubLinks = project.evidence.filter((entry) =>
      entry.href.startsWith("https://github.com/"),
    );
    const sourceUrl = (
      githubLinks.find((entry) => !entry.href.includes("/pull/")) ??
      githubLinks[0]
    )?.href;
    drawText(project.title, MARGIN_X, fonts.bold, 7.8, ink, {
      link: sourceUrl,
    });
    const titleWidth = fonts.bold.widthOfTextAtSize(project.title, 7.8);
    drawText(
      ` — ${isContributor ? "contributor" : "independent build"}`,
      MARGIN_X + titleWidth,
      fonts.regular,
      7.3,
      muted,
    );
    drawText(
      project.stack.slice(0, 5).join(" · "),
      0,
      fonts.regular,
      6.9,
      muted,
      { rightAligned: true },
    );
    y -= 9.6;
    for (const blurb of projectBlurbs[project.slug] ?? []) {
      bulletLine(blurb, MARGIN_X + 2.2, MARGIN_X + 6.5, 7.35, 9.35);
    }
    y -= 2.2;
  }
  y -= 1;

  // Skills -----------------------------------------------------------------
  sectionHeading("SKILLS");
  for (const row of skillLines) {
    const parts = wrapText(
      row.value,
      fonts.regular,
      7.4,
      CONTENT_WIDTH - 78,
    );
    for (let i = 0; i < parts.length; i += 1) {
      ensure(9.5);
      if (i === 0) drawText(row.label, MARGIN_X, fonts.bold, 7.4, ink);
      drawText(parts[i], MARGIN_X + 78, fonts.regular, 7.4, ink2);
      y -= 9.5;
    }
    y -= 0.6;
  }
  y -= 1;

  // Training + certifications ----------------------------------------------
  sectionHeading("TRAINING");
  for (const item of training) {
    ensure(18);
    drawText(item.title, MARGIN_X, fonts.bold, 7.7, ink);
    drawText(item.period, 0, fonts.regular, 7, muted, { rightAligned: true });
    y -= 9.4;
    wrapped(item.detail, MARGIN_X, fonts.regular, 7.35, ink2, CONTENT_WIDTH, 9.3);
    y -= 2;
  }
  ensure(24);
  drawText("Certifications", MARGIN_X, fonts.bold, 7.3, accent);
  y -= 9.6;
  const certColWidth = (CONTENT_WIDTH - 16) / 2;
  for (let i = 0; i < certifications.length; i += 2) {
    const left = certifications[i];
    const right = certifications[i + 1];
    const leftLines = wrapText(left, fonts.regular, 7.2, certColWidth - 9);
    const rightLines = right
      ? wrapText(right, fonts.regular, 7.2, certColWidth - 9)
      : [];
    const rows = Math.max(leftLines.length, rightLines.length);
    for (let r = 0; r < rows; r += 1) {
      ensure(9.4);
      const baseline = y - 7.2;
      if (leftLines[r]) {
        page.drawCircle({
          x: MARGIN_X + 2.2,
          y: baseline + 2.3,
          size: 1.15,
          color: accent,
        });
        page.drawText(leftLines[r], {
          x: MARGIN_X + 6.5,
          y: baseline,
          size: 7.2,
          font: fonts.regular,
          color: ink2,
        });
      }
      if (rightLines[r]) {
        const colX = MARGIN_X + certColWidth + 16;
        page.drawCircle({
          x: colX + 2.2,
          y: baseline + 2.3,
          size: 1.15,
          color: accent,
        });
        page.drawText(rightLines[r], {
          x: colX + 6.5,
          y: baseline,
          size: 7.2,
          font: fonts.regular,
          color: ink2,
        });
      }
      y -= 9.4;
    }
    y -= 0.8;
  }
  y -= 1;

  // Achievements -----------------------------------------------------------
  sectionHeading("HACKATHONS & LEADERSHIP");
  for (const item of achievements) {
    const full = `${item.title}${item.rest}`;
    const parts = wrapText(full, fonts.regular, 7.45, CONTENT_WIDTH - 9);
    for (let i = 0; i < parts.length; i += 1) {
      ensure(9.5);
      if (i === 0) {
        page.drawCircle({
          x: MARGIN_X + 2.2,
          y: y - 7.45 * 0.72,
          size: 1.25,
          color: accent,
        });
      }
      drawText(parts[i], MARGIN_X + 8, fonts.regular, 7.45, ink2);
      y -= 9.5;
    }
    y -= 1.6;
  }

  // Footer -----------------------------------------------------------------
  ensure(12);
  y -= 2;
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: PAGE_WIDTH - MARGIN_X, y },
    thickness: 0.5,
    color: lineColor,
  });
  y -= 6;
  drawText(
    "Krish Goyal · Résumé updated 17 December 2026",
    MARGIN_X,
    fonts.regular,
    6.9,
    muted,
  );
  drawText("Systems in Motion", 0, fonts.regular, 6.9, muted, {
    rightAligned: true,
  });
  y -= 9;

  doc.setTitle(`${profile.name} — Résumé`);
  doc.setAuthor(profile.name);
  doc.setSubject(
    "Software Engineer · Systems Builder — education, open-source contributions, projects and skills",
  );
  doc.setKeywords([
    "Krish Goyal",
    "Software Engineer",
    "Systems Builder",
    "Résumé",
    "Portfolio",
  ]);
  doc.setCreator("Krish Goyal — Systems in Motion");
  doc.setProducer("pdf-lib");
  doc.setLanguage("en-IN");
  // Fixed timestamps keep regenerated PDFs byte-for-byte reproducible in CI.
  const updated = new Date("2026-12-17T00:00:00.000Z");
  doc.setCreationDate(updated);
  doc.setModificationDate(updated);

  const bytes = await doc.save();
  return { bytes, pages: doc.getPageCount(), finalY: y };
}

type PDFRGB = ReturnType<typeof rgb>;

async function main() {
  const output = resolve("public/krish-goyal-resume.pdf");
  const { bytes, pages, finalY } = await buildPdf();
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, bytes);
  console.log(
    `Wrote ${output} (${pages} page${pages === 1 ? "" : "s"}, ${bytes.length} bytes, ${finalY.toFixed(1)}pt spare)`,
  );
  if (pages > 1) {
    console.warn("Warning: résumé PDF overflowed onto more than one page.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
