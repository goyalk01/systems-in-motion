/**
 * Verified merged contributions.
 * Source: Krish_Goyal_Master_Profile.md §5.3 and §12.2.
 *
 * Only merged PRs are counted. Closed-unmerged work (Dinam #36, AEGIS #2,
 * GreenPulse #3) and the Execra issue report #163 are intentionally excluded
 * from the merged record.
 */

export interface Contribution {
  id: string;
  repo: string;
  repoLabel: string;
  pr: number;
  title: string;
  scope: string;
  detail: string;
  href: string;
  ownership: "upstream" | "owned";
  tags: string[];
}

export const contributions: Contribution[] = [
  {
    id: "dinam-28",
    repo: "AshutoshDash1999/dinam",
    repoLabel: "Dinam",
    pr: 28,
    title: "Search focus shortcuts",
    scope: "Search focus shortcuts and keyboard interaction.",
    detail:
      "Added keyboard shortcuts to move focus into search and drive the focused state from the keyboard, inside the existing dashboard interaction model.",
    href: "https://github.com/AshutoshDash1999/dinam/pull/28",
    ownership: "upstream",
    tags: ["TypeScript", "Keyboard UX"],
  },
  {
    id: "dinam-35",
    repo: "AshutoshDash1999/dinam",
    repoLabel: "Dinam",
    pr: 35,
    title: "Configurable search engines",
    scope: "Configurable search engines in the dashboard.",
    detail:
      "Extended the dashboard so search engines are configurable rather than hard-coded, keeping the change scoped to the existing component structure.",
    href: "https://github.com/AshutoshDash1999/dinam/pull/35",
    ownership: "upstream",
    tags: ["TypeScript", "Configuration"],
  },
  {
    id: "dinam-37",
    repo: "AshutoshDash1999/dinam",
    repoLabel: "Dinam",
    pr: 37,
    title: "Isolated clock state",
    scope: "Isolated clock state to limit unrelated re-renders.",
    detail:
      "Moved the clock into its own state boundary so time updates do not re-render the surrounding dashboard.",
    href: "https://github.com/AshutoshDash1999/dinam/pull/37",
    ownership: "upstream",
    tags: ["React", "Rendering"],
  },
  {
    id: "dinam-104",
    repo: "AshutoshDash1999/dinam",
    repoLabel: "Dinam",
    pr: 104,
    title: "Issue and pull-request templates",
    scope: "Repository contribution templates.",
    detail:
      "Contributed issue and pull-request templates to make incoming reports and changes easier for maintainers to review.",
    href: "https://github.com/AshutoshDash1999/dinam/pull/104",
    ownership: "upstream",
    tags: ["Open Source", "Maintainability"],
  },
  {
    id: "smart-transit-4",
    repo: "abhinav-atul/Smart-Transit",
    repoLabel: "SmartTransit",
    pr: 4,
    title: "GPS models, schema and simulator",
    scope: "FastAPI GPS request models, database schema, simulator and prediction-related work.",
    detail:
      "Contributed the backend pieces that let simulated GPS positions move through a validated request model into a schema-backed transit prototype.",
    href: "https://github.com/abhinav-atul/Smart-Transit/pull/4",
    ownership: "upstream",
    tags: ["Python", "FastAPI", "Schema"],
  },
  {
    id: "smart-transit-1",
    repo: "abhinav-atul/Smart-Transit",
    repoLabel: "SmartTransit",
    pr: 1,
    title: "Project documentation",
    scope: "Documentation contribution.",
    detail:
      "Separate documentation pull request describing the prototype and its data flow.",
    href: "https://github.com/abhinav-atul/Smart-Transit/pull/1",
    ownership: "upstream",
    tags: ["Documentation"],
  },
  {
    id: "apac-c-2-1",
    repo: "d-xypher/APAC-C-2",
    repoLabel: "APAC-C-2 / SwarmGuard",
    pr: 1,
    title: "API/web separation and telemetry relay",
    scope: "API/web separation, WebSocket relay, local caching and tests.",
    detail:
      "Worked across the API and web boundary: a WebSocket relay for simulated telemetry and alerts, a SQLite local cache, and validation tests for malformed or invalidly signed messages.",
    href: "https://github.com/d-xypher/APAC-C-2/pull/1",
    ownership: "upstream",
    tags: ["FastAPI", "WebSockets", "SQLite"],
  },
  {
    id: "steadyai-1",
    repo: "pranjalchirmade09326-hash/SteadyAI",
    repoLabel: "SteadyAI",
    pr: 1,
    title: "FastAPI migration, access checks and contract tests",
    scope: "FastAPI migration, database migrations, access checks and tests.",
    detail:
      "Contributed to migrating the backend toward FastAPI: authentication and workspace role checks, Alembic migration code and fixture-based API contract comparisons against the original backend.",
    href: "https://github.com/pranjalchirmade09326-hash/SteadyAI/pull/1",
    ownership: "upstream",
    tags: ["FastAPI", "Alembic", "pytest"],
  },
  {
    id: "stock-dashboard-1",
    repo: "goyalk01/stock-prediction-dashboard",
    repoLabel: "Stock Prediction Dashboard",
    pr: 1,
    title: "Model and dashboard work",
    scope: "Merged pull request in an owned repository.",
    detail:
      "Part of the time-series dashboard experiment covering cached symbol retrieval and regression model comparisons.",
    href: "https://github.com/goyalk01/stock-prediction-dashboard/pull/1",
    ownership: "owned",
    tags: ["Python", "ML"],
  },
  {
    id: "aegis-3",
    repo: "goyalk01/Hackora_AEGIS",
    repoLabel: "AEGIS",
    pr: 3,
    title: "Defensive event analytics",
    scope: "Merged pull request in an owned repository.",
    detail:
      "Event normalization, severity-based detection, behavioral fingerprints and graph relationships for the AEGIS defensive analytics prototype.",
    href: "https://github.com/goyalk01/Hackora_AEGIS/pull/3",
    ownership: "owned",
    tags: ["Python", "Security"],
  },
];

export const upstreamContributions = contributions.filter(
  (c) => c.ownership === "upstream",
);
export const ownedContributions = contributions.filter(
  (c) => c.ownership === "owned",
);
