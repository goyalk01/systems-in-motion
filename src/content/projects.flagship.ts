import type { Project } from "./types";

/**
 * Flagship projects. Content is derived from the master profile's project
 * catalog and evidence index; no metrics, customers or deployment claims are
 * invented.
 */

export const flagshipProjects: Project[] = [
  {
    slug: "novaforms",
    title: "NovaForms",
    headline: "A configurable form system, built around rules.",
    summary:
      "A form builder where publishing, visibility and response exports are decided by the backend, not the browser.",
    year: "2026",
    categories: ["full-stack", "backend"],
    accent: "signal",
    motif: "pipeline",
    role: "Solo build · backend and interface",
    status: "prototype",
    statusNote:
      "Source-backed prototype. No confirmed deployed customer or usage data.",
    stack: [
      "Java",
      "Spring Boot",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Apache POI",
    ],
    featured: true,
    order: 1,
    problem:
      "A configurable form system has to represent arbitrary questions, publish and retrieve those definitions, accept submissions, and export responses — without rewriting the interface for every new form. The hard part is not rendering fields; it is keeping access rules, stored data and exports consistent as the form definition changes.",
    constraints: [
      "Form definitions vary in structure, so the UI must be driven by configuration rather than per-form components.",
      "Visibility and access decisions cannot depend only on client state.",
      "Exports must support record selection and date ranges across three formats.",
      "Response generation should not be entangled with format-specific serialization.",
    ],
    contributions: [
      "Connected a Next.js form builder to Spring Boot endpoints for form creation, publishing and retrieval.",
      "Applied visibility and access decisions in backend code rather than relying on frontend state alone.",
      "Implemented record and date-range filtering for response exports.",
      "Generated CSV, Excel (Apache POI) and PDF output through separate format-specific paths.",
      "Wired response persistence through the Spring Boot data layer with PostgreSQL connection logic present in the repository.",
    ],
    implementation: [
      "The interface composes a form definition from configurable fields, then hands that definition to the API. Publishing is an explicit backend action, which keeps a draft definition separate from the version clients can retrieve.",
      "When a form is requested or submitted, the backend evaluates visibility rules before returning or accepting data. That decision lives in the service/controller layer so a different client cannot bypass it by skipping a React check.",
      "Export generation is split in two: first the response set is selected using record and date filters, then a format-specific writer serializes the selected set. That keeps CSV, Excel and PDF concerns from leaking into the query logic.",
    ],
    decisions: [
      {
        title: "Backend owns visibility",
        choice:
          "Visibility and access checks run server-side, with the client treated as a presentation layer.",
        tradeoff:
          "More requests and duplicated rule awareness on the UI side, but a single authoritative place to enforce who can see which form and response.",
      },
      {
        title: "Configuration over per-form code",
        choice:
          "A form definition model drives rendering instead of hand-built components for each form.",
        tradeoff:
          "Less freedom for one-off layouts, but new forms do not require new frontend code paths.",
      },
      {
        title: "Selection separated from serialization",
        choice:
          "One selection step feeds three export writers rather than three independent query implementations.",
        tradeoff:
          "A shared intermediate representation is required, but filter behaviour stays consistent across CSV, Excel and PDF.",
      },
    ],
    validation: [
      "The repository contains backend controller and service tests around form configuration and export behaviour.",
      "Export paths were exercised against selected record sets while building the filtering step.",
      "This case study has not re-run the full test suite; commands and results are not claimed here.",
    ],
    limitations: [
      "Older résumé versions reference Flyway migrations, Clerk, Bucket4j, SSE collaboration and Gemini assistance. Those are treated as unverified until the current code path is re-checked, and are not presented as features here.",
      "No deployed customer, submission volume or performance metric is claimed.",
    ],
    nextSteps: [
      "Add an end-to-end export test that compares the selected record set with each generated file.",
      "Document the form definition schema so future field types have an explicit contract.",
      "Re-verify the collaboration and migration claims against the current branch before promoting them.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/novaforms",
        kind: "source",
      },
    ],
    related: ["payloom", "steadyai", "auction"],
    interaction: {
      kind: "pipeline",
      title: "Configuration to export",
      note: "Illustrative pipeline of the components described in the repository. Scroll to advance the stage highlight.",
      stages: [
        {
          label: "Form builder",
          detail:
            "Next.js UI composes fields and sends a form definition to the API.",
        },
        {
          label: "Spring Boot API",
          detail:
            "Endpoints handle create, publish and retrieve operations for form definitions.",
        },
        {
          label: "Access rules",
          detail:
            "Visibility decisions are evaluated in backend code before data is returned.",
        },
        {
          label: "Submission store",
          detail:
            "Responses pass through the service layer into the configured relational store.",
        },
        {
          label: "Selection",
          detail:
            "Record and date-range filters narrow the response set before generation.",
        },
        {
          label: "Export writers",
          detail:
            "CSV, Excel (Apache POI) and PDF serializers run over the selected set.",
        },
      ],
    },
  },

  {
    slug: "payloom",
    title: "PayLoom",
    headline: "Payment state should survive repeated events.",
    summary:
      "Webhook signature verification, processed-event checks and transactional reconciliation for a payment workflow.",
    year: "2026",
    categories: ["full-stack", "backend"],
    accent: "warm",
    motif: "state",
    role: "Solo build · payments backend",
    status: "prototype",
    statusNote:
      "Source-backed prototype using test-mode payment flows. No live transactions or revenue claimed.",
    stack: [
      "TypeScript",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Razorpay",
      "HMAC-SHA256",
    ],
    featured: true,
    order: 2,
    problem:
      "Payment callbacks are not a reliable single event. They can be forged, retried, delivered twice, or arrive before a database write succeeds. If payment state is derived from a client-side success message, the order record and the payment record can disagree.",
    constraints: [
      "An unauthenticated caller must not be able to change payment state.",
      "The same event may arrive more than once.",
      "A failure partway through reconciliation must not leave a half-updated order.",
      "Exactly-once delivery cannot be assumed from the provider.",
    ],
    contributions: [
      "Verified callback signatures with HMAC-SHA256 before accepting relevant payment events.",
      "Recorded and checked processed webhook identifiers to handle repeated notifications.",
      "Implemented distinct reconciliation paths for payment states including captured and failed cases.",
      "Grouped related application writes inside Prisma transactions to protect consistency on partial failure.",
      "Modelled orders, payments and events with a relational Prisma schema.",
    ],
    implementation: [
      "The webhook route treats the request body as untrusted input. Signature verification happens before reconciliation logic, so an invalid payload never reaches state mutation.",
      "Processed event identifiers provide idempotency-style handling: a repeated notification is recognised and skipped rather than applied twice. This is deliberately described as duplicate protection, not an exactly-once guarantee.",
      "Reconciliation maps provider events onto explicit internal payment states. Captured and failed events take different paths instead of being collapsed into a boolean.",
      "Related writes are grouped in a Prisma transaction so a failure in the middle of an update does not leave the order and payment records in contradictory states.",
    ],
    decisions: [
      {
        title: "Verify before you parse",
        choice:
          "The raw request is authenticated against the signature before any reconciliation work begins.",
        tradeoff:
          "Requires careful handling of the raw body, but removes an entire class of forged-event bugs.",
      },
      {
        title: "Duplicate protection, not exactly-once",
        choice:
          "Processed event IDs prevent repeated application of the same notification.",
        tradeoff:
          "Honest about the remaining edge cases: provider retries and concurrent deliveries still require operational monitoring.",
      },
      {
        title: "Transactions around reconciliation",
        choice:
          "Order and payment updates are committed together inside a transaction boundary.",
        tradeoff:
          "Longer-held database locks and the need to design retries, but no partially reconciled payment.",
      },
    ],
    validation: [
      "Webhook and reconciliation modules exist as separate units, which keeps signature handling testable in isolation.",
      "The failure path is designed around transaction rollback and provider retry rather than silent partial success.",
      "Automated replay coverage for duplicate and invalid signatures is a documented next step, not a completed claim.",
    ],
    limitations: [
      "No exactly-once guarantee is claimed; duplicate protection is one layer, not a proof.",
      "No live transaction volume, revenue or production uptime is presented.",
      "Secrets, real payment identifiers and customer records are excluded from the case study.",
    ],
    nextSteps: [
      "Add fixture-driven tests for replay, invalid signature and mid-transaction failure.",
      "Expose an operator view of reconciliation state for failed events.",
      "Document the event-to-state mapping so new provider events have an explicit contract.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/PayLoom",
        kind: "source",
      },
    ],
    related: ["novaforms", "parchi", "auction"],
    interaction: {
      kind: "state",
      title: "Event replay",
      note: "Synthetic event sequence. Step through it to see how duplicate, invalid and failed callbacks are handled.",
      initial: "AWAITING",
      states: [
        {
          label: "AWAITING",
          description: "Order created; no verified payment event applied yet.",
        },
        {
          label: "CAPTURED",
          description: "Verified event reconciled and committed with the order.",
        },
        {
          label: "PENDING",
          description: "Verified event seen, but the write did not commit.",
        },
        {
          label: "REJECTED",
          description: "Signature check failed; reconciliation never ran.",
        },
      ],
      events: [
        {
          label: "Valid capture",
          kind: "valid",
          input: "POST /webhook · signature valid · evt_A",
          outcome:
            "HMAC verified, evt_A not seen, order and payment reconciled inside one transaction.",
          stateAfter: "CAPTURED",
        },
        {
          label: "Duplicate delivery",
          kind: "duplicate",
          input: "POST /webhook · signature valid · evt_A (again)",
          outcome:
            "Processed-event check finds evt_A; the handler returns without applying a second write.",
          stateAfter: "CAPTURED",
        },
        {
          label: "Forged callback",
          kind: "invalid",
          input: "POST /webhook · signature mismatch",
          outcome:
            "Request rejected before parsing into reconciliation logic. No state mutation occurs.",
          stateAfter: "CAPTURED",
        },
        {
          label: "Mid-transaction failure",
          kind: "failure",
          input: "POST /webhook · signature valid · evt_B · write fails",
          outcome:
            "Prisma transaction rolls back the grouped writes; payment is not marked captured.",
          stateAfter: "PENDING",
        },
        {
          label: "Provider retry",
          kind: "valid",
          input: "POST /webhook · signature valid · evt_B (retry)",
          outcome:
            "Dedupe check passes because evt_B never committed; reconciliation completes.",
          stateAfter: "CAPTURED",
        },
      ],
    },
  },

  {
    slug: "apac",
    title: "APAC",
    headline: "Orchestrating changes without runaway dependencies.",
    summary:
      "An agentic workflow orchestrator with bounded dependency cascades, streamed progress and undo records.",
    year: "2026",
    categories: ["ai-ml", "backend"],
    accent: "aurora",
    motif: "graph",
    role: "Solo build · orchestration and persistence",
    status: "prototype",
    statusNote:
      "Source-backed prototype. No production usage or customer data claimed.",
    stack: ["Python", "FastAPI", "Firestore", "Agent orchestration", "pytest"],
    featured: true,
    order: 3,
    problem:
      "When one record changes inside a linked workflow, related records may need updates too. Uncontrolled propagation can revisit the same record, run past a safe depth, hide intermediate failures, or make the resulting changes impossible to reverse.",
    constraints: [
      "Traversal must terminate even when the record graph contains cycles.",
      "Intermediate progress has to be observable while a cascade is running.",
      "Changes should be reversible through recorded actions.",
      "Model and tool responses are non-deterministic, so tests cannot depend on live inference.",
    ],
    contributions: [
      "Implemented dependency cascades with visited-node tracking and explicit depth bounds.",
      "Exposed progress callbacks and structured success/failure events so execution is inspectable.",
      "Recorded action information used for undo handling.",
      "Organized persistence behind a Firestore repository abstraction.",
      "Built orchestrator tests with mocked model and tool responses, asserting returned summaries, stored event changes and action records.",
    ],
    implementation: [
      "A request is interpreted into a planned set of actions. Before any related record is updated, the cascade engine checks a visited set and a depth limit, which prevents a cycle from becoming an infinite loop.",
      "Each step emits progress and outcome events rather than failing silently. A caller can see which record was processed, which was skipped as already visited, and where a depth bound stopped expansion.",
      "Applied changes append action records. Undo is therefore a matter of replaying recorded actions in reverse, not reconstructing intent from the final state.",
      "Firestore access sits behind a repository interface so orchestration tests can run with controlled doubles instead of a live database.",
    ],
    decisions: [
      {
        title: "Bounded traversal over completeness",
        choice:
          "Depth limits and a visited set are enforced by default, with skipped nodes reported.",
        tradeoff:
          "Some deep relationships are intentionally not updated; predictable termination is worth more than unbounded propagation.",
      },
      {
        title: "Observable execution",
        choice:
          "Progress callbacks and structured events are part of the orchestrator contract.",
        tradeoff:
          "More plumbing and event shapes to maintain, but partial failure stops being invisible.",
      },
      {
        title: "Action log for undo",
        choice:
          "Every applied change writes an action record used for reversal.",
        tradeoff:
          "Extra storage and write overhead, but undo becomes deterministic rather than heuristic.",
      },
      {
        title: "Mocked model responses in tests",
        choice:
          "Tests inject fixed tool/model outputs and assert on orchestration behaviour.",
        tradeoff:
          "Does not evaluate model quality; it does verify control flow, which is where the real risk lives.",
      },
    ],
    validation: [
      "Orchestrator tests use mocked model and tool responses and assert returned summaries, event/note changes and action records.",
      "Cascade tests cover visited-node behaviour and depth bounds.",
      "No accuracy or task-success rate is claimed, because the tests validate control flow rather than model output quality.",
    ],
    limitations: [
      "Not a production service; no confirmed external usage.",
      "The quality of agent decisions is outside what the mocked tests can establish.",
      "Firestore rules, authentication and multi-tenant isolation are not presented as complete.",
    ],
    nextSteps: [
      "Add a concurrency test where two cascades touch the same record.",
      "Expose an undo endpoint with an explicit conflict policy.",
      "Record per-step latency to make the progress stream operationally useful.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/APAC",
        kind: "source",
      },
    ],
    related: ["ksp-shodhana", "swarmshield", "steadyai"],
    interaction: {
      kind: "graph",
      title: "Bounded cascade",
      note: "Select a node to inspect it, then run propagation from the request node. Visited nodes are not revisited.",
      root: "request",
      maxDepth: 2,
      nodes: [
        { id: "request", label: "Request", x: 0.6, y: 2 },
        { id: "plan", label: "Plan", x: 2.2, y: 2 },
        { id: "taskA", label: "Task A", x: 3.9, y: 0.9 },
        { id: "taskB", label: "Task B", x: 3.9, y: 2 },
        { id: "taskC", label: "Task C", x: 3.9, y: 3.1 },
        { id: "rec1", label: "Record 1", x: 5.7, y: 1.4 },
        { id: "rec2", label: "Record 2", x: 5.7, y: 2.8 },
        { id: "rec3", label: "Record 3", x: 7.1, y: 2.1 },
      ],
      edges: [
        ["request", "plan"],
        ["plan", "taskA"],
        ["plan", "taskB"],
        ["plan", "taskC"],
        ["taskA", "rec1"],
        ["taskB", "rec1"],
        ["taskB", "rec2"],
        ["taskC", "rec2"],
        ["rec1", "rec3"],
        ["rec2", "rec3"],
      ],
      inspector: {
        request:
          "Entry point. Parsed into a plan before any record is touched.",
        plan: "Depth 1. Expands into the task set; each task is queued once.",
        taskA: "Depth 2. Updates Record 1, then stops expanding at the bound.",
        taskB:
          "Depth 2. Touches Record 1 and Record 2; Record 1 is already visited.",
        taskC: "Depth 2. Updates Record 2, which is already visited.",
        rec1:
          "Reached from two tasks. The visited set means the second arrival is skipped rather than re-applied.",
        rec2: "Reached from two tasks. Also marked visited on first arrival.",
        rec3:
          "Sits at depth 3, beyond the configured bound. Reported as skipped, not silently dropped.",
      },
    },
  },

  {
    slug: "steadyai",
    title: "SteadyAI",
    headline: "Migrating a backend, preserving its contracts.",
    summary:
      "A merged contribution to a Node-to-FastAPI migration: role checks, Alembic migrations and fixture-based API contract tests.",
    year: "2026",
    categories: ["backend", "open-source"],
    accent: "spectral",
    motif: "compare",
    role: "Contributor · collaborative repository",
    status: "merged-contribution",
    statusNote:
      "Merged upstream contribution (PR #1). Krish did not author the whole platform.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "pytest"],
    featured: true,
    order: 4,
    problem:
      "Replacing a backend framework is only safe if documented client behaviour survives the change. Routes, response shapes, status codes and workspace permissions all have to keep working while the implementation underneath is rewritten.",
    constraints: [
      "The existing Node.js backend defined the behaviour clients already depended on.",
      "Authentication and workspace role checks had to move without changing outcomes.",
      "Database schema changes needed a repeatable migration path.",
      "Some response fields vary with time, so naive snapshot comparison would fail.",
    ],
    contributions: [
      "Contributed to the Node-to-FastAPI migration, including authentication and workspace role checks.",
      "Worked with Alembic schema migration code.",
      "Added fixture-based API contract comparisons covering response structures and status codes.",
      "Handled known time-varying fields in the comparison logic so tests stayed meaningful.",
      "Worked inside an existing codebase rather than presenting the platform as a personal build.",
    ],
    implementation: [
      "The migration ran as an incremental replacement: routers were introduced in FastAPI while the documented client contract stayed the reference point.",
      "Workspace role checks were carried across so authorisation behaviour did not depend on which framework served the request.",
      "Alembic migration code keeps schema changes reproducible rather than applied by hand.",
      "Golden contract tests record a request, compare the migrated response structure and status code with the expected shape, and normalise fields that legitimately change between runs.",
    ],
    decisions: [
      {
        title: "Contract tests before unit tests",
        choice:
          "Fixture-based comparisons check the client-facing shape of responses and status codes.",
        tradeoff:
          "Slower and more brittle than isolated unit tests, but they catch the failure mode that matters during a migration: a shape change nobody noticed.",
      },
      {
        title: "Normalise variable fields",
        choice:
          "Known time-varying values are stabilised before comparison.",
        tradeoff:
          "The test knows about specific fields, which must be maintained, but the suite stops failing for the wrong reason.",
      },
      {
        title: "Incremental parity",
        choice:
          "Migrate route groups and verify each against the old behaviour instead of a big-bang switch.",
        tradeoff:
          "Longer migration window, but a failing group is isolated rather than mixed into a total rewrite.",
      },
    ],
    validation: [
      "Golden contract tests compare response structures and status codes against the existing backend.",
      "Known time-varying fields are normalised in the comparison logic.",
      "The change is merged upstream as PR #1, which is the strongest available evidence of review.",
    ],
    limitations: [
      "This is a contribution, not whole-platform ownership.",
      "Full migration parity is not claimed; only the reviewed scope is described.",
      "Private environment details, customer data and internal configuration are omitted.",
    ],
    nextSteps: [
      "Extend contract coverage to error responses and edge-case payloads.",
      "Document which fields are intentionally variable and why.",
      "Add a CI check that fails when the contract fixture drifts without a migration note.",
    ],
    evidence: [
      {
        label: "Merged pull request #1",
        href: "https://github.com/pranjalchirmade09326-hash/SteadyAI/pull/1",
        kind: "pull-request",
      },
      {
        label: "Upstream repository",
        href: "https://github.com/pranjalchirmade09326-hash/SteadyAI",
        kind: "source",
      },
    ],
    related: ["payloom", "apac", "novaforms"],
    interaction: {
      kind: "compare",
      title: "Before / after contract",
      note: "Toggle between the original backend shape and the migrated FastAPI shape. This is a schematic, not a live diff.",
      beforeLabel: "Node.js / Express",
      afterLabel: "Python / FastAPI",
      before: [
        "Route handlers and auth middleware in one runtime",
        "Workspace role checks in the original backend",
        "Schema changes applied outside a migration tool",
      ],
      after: [
        "Routers with dependencies for auth and workspace roles",
        "Alembic-managed schema migrations",
        "Fixture-based contract comparison in pytest",
      ],
      changed: [
        "Framework and routing layer",
        "Migration mechanism",
        "Test harness for client-facing contracts",
      ],
      unchanged: [
        "Documented response shapes",
        "Status codes for covered routes",
        "Workspace permission outcomes",
      ],
    },
  },

  {
    slug: "mp-surya-drishti",
    title: "MP Surya-Drishti",
    headline: "Making tiled segmentation connect cleanly.",
    summary:
      "Overlapping tiled inference with Gaussian-weighted stitching and Focal/Dice losses for rooftop segmentation experiments.",
    year: "2026",
    categories: ["ai-ml"],
    accent: "spectral",
    motif: "tiles",
    role: "Solo build · ML pipeline",
    status: "prototype",
    statusNote:
      "Research prototype. No verified accuracy, savings or municipal deployment claimed.",
    stack: ["Python", "PyTorch", "NumPy", "SegFormer", "Focal / Dice loss"],
    featured: true,
    order: 5,
    problem:
      "Large overhead images do not fit through a segmentation model in one pass. Splitting them into tiles is straightforward; recombining the tiles without visible seams or lost edge coverage is not. Class imbalance makes the training objective another design decision.",
    constraints: [
      "Tile boundaries must not create obvious prediction artifacts.",
      "Edge regions need adequate coverage even when a tile is only partially filled.",
      "Rooftop pixels are a minority class, so plain cross-entropy is a weak objective.",
      "Implementation correctness must be testable without claiming real-world accuracy.",
    ],
    contributions: [
      "Implemented overlapping tiled inference for large overhead imagery.",
      "Combined predictions in overlapping regions using Gaussian weighting.",
      "Implemented Focal and Dice losses in the training pipeline.",
      "Added tests around tile coverage, output dimensions and weight-map behaviour.",
    ],
    implementation: [
      "Imagery is cut into overlapping tiles. Each tile runs through the segmentation model independently, which bounds memory use per forward pass.",
      "Predictions are stitched back into a full-resolution map. In overlap regions, a Gaussian weight emphasises the tile centre and reduces the influence of tile edges, where context is weakest.",
      "Training uses Focal and Dice terms to address class imbalance and region overlap rather than relying on pixel accuracy alone.",
      "Tests target the parts that can be checked deterministically: coverage of the source image, output shape, and the weight map used during stitching.",
    ],
    decisions: [
      {
        title: "Overlap instead of hard tiling",
        choice:
          "Tiles share a margin so predictions near boundaries are blended.",
        tradeoff:
          "More inference work per image, but fewer visible seams and better edge coverage.",
      },
      {
        title: "Gaussian weighting",
        choice:
          "Overlap contributions are weighted toward tile centres.",
        tradeoff:
          "A tunable sigma and extra memory for the weight map, but a smoother and more defensible stitch.",
      },
      {
        title: "Focal + Dice objective",
        choice:
          "Loss combines region overlap and hard-example emphasis.",
        tradeoff:
          "More hyperparameters to tune, but a better fit for sparse rooftop masks than unweighted cross-entropy.",
      },
      {
        title: "Test the implementation, not the metric",
        choice:
          "Tests assert coverage, shapes and weight behaviour.",
        tradeoff:
          "They cannot prove model quality; they do prove the pipeline is not silently broken.",
      },
    ],
    validation: [
      "Tests cover tiled dataset coverage, inference output dimensions and loss/weight-map behaviour.",
      "The stitching path is checked for shape consistency across overlaps.",
      "No accuracy, IoU or solar-savings figure is published, because a repeatable held-out evaluation is not part of the evidence index.",
    ],
    limitations: [
      "SegFormer-B2 configuration and the PM Surya Ghar alignment appear in résumé sources and need re-verification against the current code.",
      "Prediction quality on held-out imagery has not been published.",
      "Imagery rights and dataset licensing must be confirmed before any sample is shown publicly.",
    ],
    nextSteps: [
      "Run a held-out evaluation and publish the split, metric and failure cases.",
      "Compare hard tiling against weighted overlap on the same scenes.",
      "Expose tile size and overlap as configuration with validation.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/MP-Surya-Drishti",
        kind: "source",
      },
    ],
    related: ["iot-ids", "aegis", "smarttransit"],
    interaction: {
      kind: "slider",
      title: "Tile seam inspection",
      note: "Drag the divider, or focus it and use the arrow keys. The scene is a synthetic illustration of tile overlap — not model output.",
      caption:
        "Illustrative only: a synthetic rooftop scene with an overlap-weighted mask overlay. No model prediction or accuracy claim is implied.",
      leftLabel: "Source tiles",
      rightLabel: "Weighted stitch",
    },
  },
];
