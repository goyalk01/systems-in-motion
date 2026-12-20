/**
 * Public content schema for the portfolio.
 *
 * Everything in `src/content` is safe to publish: no phone numbers, university
 * IDs, home address, customer data, secrets or application history. The public
 * contact email is intentionally published on the Contact and Résumé pages.
 *
 * Wording rules used throughout this folder:
 *  - "Independent build" / "Merged contribution" describe the nature and
 *    ownership of the work, not production usage.
 *  - Contributions to repositories owned by others are always attributed.
 *  - Keep technical limitations factual and concise.
 */

export const CATEGORIES = [
  { id: "full-stack", label: "Full Stack" },
  { id: "backend", label: "Backend" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "security", label: "Security" },
  { id: "cloud-platform", label: "Cloud / Platform" },
  { id: "mobile", label: "Mobile" },
  { id: "open-source", label: "Open Source" },
  { id: "frontend", label: "Frontend" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type ProjectStatus = "prototype" | "merged-contribution";

export type Accent = "signal" | "warm" | "aurora" | "spectral";

export type Motif =
  | "pipeline"
  | "state"
  | "graph"
  | "compare"
  | "tiles"
  | "relay"
  | "ledger"
  | "interface"
  | "timeline";

export interface EvidenceLink {
  label: string;
  href: string;
  kind: "source" | "pull-request";
}

export interface Decision {
  title: string;
  choice: string;
  tradeoff: string;
}

/* ------------------------------------------------------------------ */
/* Case-study interactive variants                                     */
/* ------------------------------------------------------------------ */

export interface PipelineStage {
  label: string;
  detail: string;
}

export interface PipelineInteraction {
  kind: "pipeline";
  title: string;
  note: string;
  stages: PipelineStage[];
}

export type ReplayEventKind = "valid" | "duplicate" | "invalid" | "failure";

export interface ReplayEvent {
  label: string;
  kind: ReplayEventKind;
  input: string;
  outcome: string;
  stateAfter: string;
}

export interface ReplayState {
  label: string;
  description: string;
}

export interface StateReplayInteraction {
  kind: "state";
  title: string;
  note: string;
  initial: string;
  states: ReplayState[];
  events: ReplayEvent[];
}

export interface GraphNode {
  id: string;
  label: string;
  /** Grid coordinates in an 8 x 4 layout space. */
  x: number;
  y: number;
}

export interface DependencyGraphInteraction {
  kind: "graph";
  title: string;
  note: string;
  root: string;
  maxDepth: number;
  nodes: GraphNode[];
  edges: [string, string][];
  inspector: Record<string, string>;
}

export interface CompareInteraction {
  kind: "compare";
  title: string;
  note: string;
  beforeLabel: string;
  afterLabel: string;
  before: string[];
  after: string[];
  changed: string[];
  unchanged: string[];
}

export interface SliderInteraction {
  kind: "slider";
  title: string;
  note: string;
  caption: string;
  /** Short legend labels shown over the split view. */
  leftLabel: string;
  rightLabel: string;
}

export interface SecurityEventSample {
  id: string;
  raw: string;
  source: string;
  severity: "low" | "medium" | "high";
  signal: string;
  group: string;
  reason: string;
}

export interface EventStreamInteraction {
  kind: "events";
  title: string;
  note: string;
  events: SecurityEventSample[];
}

export interface LedgerStep {
  label: string;
  detail: string;
  rows: { label: string; value: string }[];
}

export interface LedgerInteraction {
  kind: "ledger";
  title: string;
  note: string;
  steps: LedgerStep[];
}

export type Interaction =
  | PipelineInteraction
  | StateReplayInteraction
  | DependencyGraphInteraction
  | CompareInteraction
  | SliderInteraction
  | EventStreamInteraction
  | LedgerInteraction;

/* ------------------------------------------------------------------ */
/* Project                                                             */
/* ------------------------------------------------------------------ */

export interface Project {
  slug: string;
  title: string;
  /** Case-study H1 — a specific engineering claim, not a slogan. */
  headline: string;
  /** 1–2 sentence card summary. */
  summary: string;
  year: string;
  categories: CategoryId[];
  accent: Accent;
  motif: Motif;
  role: string;
  status: ProjectStatus;
  statusNote: string;
  stack: string[];
  /** Flagship = appears in the Selected Work narrative on Home. */
  featured?: boolean;
  /** Shown only after "Show all work" on the archive. */
  archiveOnly?: boolean;
  order: number;
  problem: string;
  constraints: string[];
  contributions: string[];
  implementation: string[];
  decisions: Decision[];
  validation: string[];
  limitations: string[];
  nextSteps: string[];
  evidence: EvidenceLink[];
  related: string[];
  interaction?: Interaction;
}
