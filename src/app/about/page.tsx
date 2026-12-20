import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Eyebrow, SectionHeader } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";
import {
  AcademicPath,
  OperatingLoop,
  SitePipeline,
  ToolkitBoard,
} from "@/components/about/AboutInstruments";

export const metadata: Metadata = {
  title: "About",
  description:
    "Krish Goyal is a Computer Science & Engineering undergraduate at VIT Bhopal University building full-stack software, backend services and applied AI.",
  alternates: { canonical: "/about" },
};

const skillGroups = [
  {
    title: "Languages",
    items: ["Java", "Python", "TypeScript / JavaScript", "SQL", "Dart"],
  },
  {
    title: "Backend & data",
    items: [
      "Spring Boot",
      "FastAPI",
      "Next.js route handlers",
      "PostgreSQL",
      "Prisma",
      "SQLite / Drift",
      "Firestore",
      "WebSockets",
    ],
  },
  {
    title: "Frontend & interface",
    items: [
      "React / Next.js",
      "Tailwind CSS",
      "GSAP / ScrollTrigger",
      "Flutter",
      "Accessibility & keyboard interaction",
      "Figma",
    ],
  },
  {
    title: "Applied AI & security",
    items: [
      "PyTorch",
      "scikit-learn",
      "Snort",
      "RAG with Gemini / Vertex AI",
      "pytest",
    ],
  },
];

const interests = [
  {
    title: "Reliability as a design material",
    body: "Signature checks, transactions, idempotent handlers and bounded traversal are not polish. They change how a system can fail, so they belong in the first sketch of the architecture.",
  },
  {
    title: "Interfaces that explain themselves",
    body: "A dashboard should say why an alert was grouped, which stage failed or what a payment state currently is. I like motion and visual polish most when they make system state easier to read.",
  },
  {
    title: "Contributing without owning",
    body: "Working in someone else’s repository teaches a different discipline: small diffs, matching conventions and asking what the maintainer will have to maintain after the merge.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-14 md:py-20">
          <Eyebrow index="About / 02">The person behind the systems</Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 max-w-[17ch] text-ink"
            lines={[
              "Curious about why",
              "systems fail — then",
              <span key="line-3">
                building ones that hold<span className="text-signal">.</span>
              </span>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-8 text-lg">
              I’m {profile.name}, a Computer Science & Engineering undergraduate
              at {profile.university}. I build full-stack products, backend
              services and applied AI systems, and I care most about the part
              where rules, data and interfaces have to agree with each other.
            </p>
          </Reveal>

          <Reveal delay={0.45} className="mt-8 flex flex-wrap gap-3">
            <MagneticLink href="/work" className="btn btn-primary">
              See the work
              <ArrowRight className="size-4" aria-hidden="true" />
            </MagneticLink>
            <MagneticLink
              href={profile.links.github}
              external
              className="btn btn-ghost"
            >
              GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </MagneticLink>
          </Reveal>
        </div>
      </header>

      <div className="container-page">
        {/* Story -------------------------------------------------------- */}
        <section className="section-tight">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Eyebrow index="01">The short version</Eyebrow>
              <h2 className="section-title mt-5">
                Undergraduate now, systems builder throughout.
              </h2>
            </div>
            <div className="space-y-5">
              <p className="prose-editorial">
                My work usually starts with a constraint rather than a
                framework. A form builder has to enforce visibility on the
                server because the browser cannot be trusted. A payment
                callback can arrive twice, so duplicate protection matters more
                than a happy-path demo. A graph traversal needs a depth bound
                or one cycle turns an agent workflow into a hang.
              </p>
              <p className="prose-editorial">
                I’m in my B.Tech programme at VIT Bhopal{" "}
                <span className="text-ink">({profile.studyPeriod})</span> and
                maintain a {profile.cgpa} CGPA. Alongside coursework I contribute
                to open-source repositories, build independent prototypes and
                lead or join campus technical teams — including a six-member
                Smart India Hackathon team and technical work for the university
                MUN club.
              </p>
              <p className="prose-editorial">
                I don’t present coursework or prototypes as production systems.
                This site separates what is verified at the source from what is
                my own report, and says so on every page where it matters.
              </p>
            </div>
          </div>
        </section>

        {/* What I work with --------------------------------------------- */}
        <section className="border-t border-line py-16">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Toolkit"
              title="What I actually reach for."
              description="A working toolkit, not a claim of expertise in all of it. Each item appears in at least one documented project or contribution."
            />
          </Reveal>

          <ToolkitBoard groups={skillGroups} />
        </section>

        {/* Interests ---------------------------------------------------- */}
        <section className="border-t border-line py-16">
          <Reveal>
            <SectionHeader
              index="03"
              eyebrow="What keeps me interested"
              title="Three themes that recur in every project."
            />
          </Reveal>
          <OperatingLoop items={interests} />
        </section>

        {/* Education + site --------------------------------------------- */}
        <section className="border-t border-line py-16">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <AcademicPath />
            </Reveal>
            <Reveal delay={0.08}>
              <SitePipeline />
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
