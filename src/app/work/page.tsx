import type { Metadata } from "next";
import { allProjects, defaultArchiveProjects } from "@/content/projects";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects and archive: full-stack systems, payments backends, bounded orchestration, applied AI and merged open-source contributions by Krish Goyal.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="container-page pb-24 pt-12 md:pt-16">
      <header className="max-w-4xl">
        <Eyebrow index="Archive / Work">Case-study index</Eyebrow>
        <LineHeading
          as="h1"
          className="route-title mt-6 text-ink"
          lines={[
            "All work, with the",
            <>
              caveats attached<span className="text-signal">.</span>
            </>,
          ]}
        />
        <Reveal delay={0.35}>
          <p className="prose-editorial mt-7">
            Five flagship projects open by default. Expanded, the archive holds
            every documented build. Each entry says whether it is an independent
            prototype or a merged contribution to someone else’s repository —
            and links to the source.
          </p>
        </Reveal>
      </header>

      <Reveal delay={0.15} className="mt-12">
        <WorkExplorer curated={defaultArchiveProjects} all={allProjects} />
      </Reveal>
    </div>
  );
}
