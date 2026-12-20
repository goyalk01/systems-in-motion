import type { Metadata } from "next";
import { allProjects } from "@/content/projects";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { Eyebrow } from "@/components/ui/primitives";
import { LineHeading, Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Every documented project by Krish Goyal in one index: full-stack systems, payments backends, bounded orchestration, applied AI and merged open-source contributions.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const flagship = allProjects.filter((project) => project.featured).length;

  return (
    <div className="pb-24">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 -z-10"
        />
        <div className="container-page py-14 md:py-20">
          <Eyebrow index="Archive / Work">Case-study index</Eyebrow>
          <LineHeading
            as="h1"
            className="route-title mt-6 text-ink"
            lines={[
              "All work, with the",
              <span key="line-2">
                caveats attached<span className="text-signal">.</span>
              </span>,
            ]}
          />
          <Reveal delay={0.35}>
            <p className="prose-editorial mt-7">
              {allProjects.length} documented projects on one page —{" "}
              {flagship} flagship builds and {allProjects.length - flagship}{" "}
              archive studies. Each entry says whether it is an independent
              prototype or a merged contribution to someone else’s repository,
              and links to the source.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container-page pt-10 md:pt-12">
        <Reveal delay={0.1}>
          <WorkExplorer all={allProjects} />
        </Reveal>
      </div>
    </div>
  );
}
