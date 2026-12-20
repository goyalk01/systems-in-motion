"use client";

import type { Interaction } from "@/content/types";
import { PipelineStepper } from "./PipelineStepper";
import { StateReplay } from "./StateReplay";
import { DependencyGraph } from "./DependencyGraph";
import { CompareToggle } from "./CompareToggle";
import { SliderCompare } from "./SliderCompare";
import { EventInspector } from "./EventInspector";
import { LedgerSteps } from "./LedgerSteps";
import { Eyebrow } from "@/components/ui/primitives";

/**
 * One frame for every case-study interaction. Each variant has its own
 * component and semantics; this shell only provides the title, note and the
 * consistent "illustrative schematic" disclaimer.
 */
export function CaseStudyInteractive({ interaction }: { interaction: Interaction }) {
  return (
    <section
      aria-label={`Interactive: ${interaction.title}`}
      className="panel relative overflow-hidden p-5 md:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent"
      />
      <Eyebrow index="Interactive">Schematic · not live output</Eyebrow>
      <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink md:text-[1.75rem]">
        {interaction.title}
      </h2>
      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
        {interaction.note}
      </p>

      <div className="mt-7">
        {interaction.kind === "pipeline" && <PipelineStepper data={interaction} />}
        {interaction.kind === "state" && <StateReplay data={interaction} />}
        {interaction.kind === "graph" && <DependencyGraph data={interaction} />}
        {interaction.kind === "compare" && <CompareToggle data={interaction} />}
        {interaction.kind === "slider" && <SliderCompare data={interaction} />}
        {interaction.kind === "events" && <EventInspector data={interaction} />}
        {interaction.kind === "ledger" && <LedgerSteps data={interaction} />}
      </div>
    </section>
  );
}
