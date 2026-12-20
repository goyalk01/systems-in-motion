import type { Project } from "./types";

/**
 * Archive projects. Same evidence rules as the flagship set: prototypes stay
 * prototypes, collaborative work is attributed, and reported results are
 * labelled rather than promoted to facts.
 */

export const archiveProjects: Project[] = [
  {
    slug: "iot-ids",
    title: "IoT Intrusion Detection",
    headline: "Turning raw traffic into inspectable alerts.",
    summary:
      "A defensive monitoring prototype combining network features, Snort alert parsing and configurable RF/KNN classifiers.",
    year: "2026",
    categories: ["security", "ai-ml"],
    accent: "signal",
    motif: "pipeline",
    role: "Solo build · security ML prototype",
    status: "prototype",
    statusNote:
      "Prototype and coursework-level system. No live detection rate or protection guarantee claimed.",
    stack: ["Python", "scikit-learn", "FastAPI", "Snort", "Random Forest", "KNN"],
    archiveOnly: true,
    order: 6,
    problem:
      "Network traffic and rule-based alerts speak different languages. A defensive prototype has to extract usable features, parse Snort output, run a classifier and present an alert an operator can actually read.",
    constraints: [
      "Traffic features and classifier inputs must stay aligned.",
      "Rule alerts and model scores need a common processing path.",
      "Training evaluation must avoid train/test leakage.",
      "No unauthorised network testing is acceptable.",
    ],
    contributions: [
      "Connected network-traffic feature extraction with Snort alert parsing and classifier output.",
      "Implemented configurable random-forest and KNN training paths.",
      "Used stratified splitting, cross-validation and hyperparameter search where present in the training code.",
      "Added an alert-processing layer and backend/API components with implementation tests.",
    ],
    implementation: [
      "Feature extraction normalises raw traffic attributes into a tabular row the classical models can consume. Snort output is parsed into structured alerts rather than free text.",
      "Training supports more than one classifier so the trade-off between a tree ensemble and a distance-based model can be inspected rather than assumed.",
      "Alert processing combines rule output with model output, giving the API a single alert shape to serve.",
      "Tests focus on the integration seams — feature extraction and alert parsing — because those are where silent mismatches appear.",
    ],
    decisions: [
      {
        title: "Interpretable classical models",
        choice: "Random forest and KNN instead of a deep model.",
        tradeoff:
          "Less expressive on complex traffic patterns, but far easier to explain and evaluate in a prototype.",
      },
      {
        title: "Rules plus model, not either/or",
        choice: "Snort alerts and classifier scores share one processing path.",
        tradeoff:
          "Two sources of noise to tune, but signature coverage and statistical detection complement each other.",
      },
      {
        title: "Stratified evaluation",
        choice: "Splits preserve class proportions, with cross-validation where implemented.",
        tradeoff:
          "Slower experiments, but evaluation numbers mean more than a single lucky split.",
      },
    ],
    validation: [
      "Implementation tests exist for the IDS components.",
      "Training code includes structured evaluation rather than a single accuracy print.",
      "Branch-specific feature/model alignment should be re-verified before any integrated-inference claim.",
    ],
    limitations: [
      "No live detection rate, false-positive rate or protection guarantee is published.",
      "Traffic was simulated or dataset-based; no production network was monitored.",
      "Feature alignment across branches is a known risk and is called out rather than hidden.",
    ],
    nextSteps: [
      "Pin the feature schema and fail loudly when a model expects a different one.",
      "Add a reproducible evaluation notebook with the exact split and seed.",
      "Record alert precision at a fixed recall target instead of a single aggregate score.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/iot-ids-system",
        kind: "source",
      },
    ],
    related: ["aegis", "swarmshield", "mp-surya-drishti"],
    interaction: {
      kind: "pipeline",
      title: "Detection pipeline",
      note: "Illustrative flow across the components described in the repository.",
      stages: [
        { label: "Traffic", detail: "Simulated or dataset traffic enters the prototype." },
        { label: "Features", detail: "Network attributes are normalised into model input rows." },
        { label: "Snort", detail: "Rule alerts are parsed into structured records." },
        { label: "Classifier", detail: "Random forest or KNN produces a label and score." },
        { label: "Alert processing", detail: "Rule and model output are combined into one alert shape." },
        { label: "API", detail: "Processed alerts are exposed to the monitoring interface." },
      ],
    },
  },

  {
    slug: "aegis",
    title: "AEGIS",
    headline: "Normalizing events before correlating them.",
    summary:
      "A defensive analytics prototype that normalises mixed security events, applies severity rules and groups related alerts by fingerprint.",
    year: "2026",
    categories: ["security"],
    accent: "spectral",
    motif: "relay",
    role: "Project contributor · defensive analytics",
    status: "prototype",
    statusNote:
      "Hackathon prototype with synthetic events. No real-world attribution or guaranteed detection.",
    stack: ["Python", "Event normalization", "Rule-based detection", "Graph analysis"],
    archiveOnly: true,
    order: 7,
    problem:
      "Security events from different tools have inconsistent schemas. Before anything can be correlated, the fields have to mean the same thing — otherwise grouping is just string matching on unrelated data.",
    constraints: [
      "Source schemas differ in field names, timestamps and severity vocabulary.",
      "Grouping must be explainable, not a black box.",
      "Sample data must be synthetic; no real network identifiers.",
      "Correlation must not imply identification of a person.",
    ],
    contributions: [
      "Normalized multiple event schemas into a shared structure.",
      "Applied severity and detection rules to normalized events.",
      "Derived related-alert fingerprints and organised them as graph relationships.",
      "Produced interpretable reasons for flagged nodes in the prototype.",
      "Merged work documented in PR #3.",
    ],
    implementation: [
      "Each source adapter maps its raw event into a shared record: timestamp, source, actor, action, target and severity.",
      "Rule evaluation runs over the normalized shape, so a rule does not need to know which tool produced the event.",
      "Behavioural fingerprints are derived from event features and used to connect related alerts in a graph.",
      "Each flagged node carries a reason string, which keeps the dashboard explainable during a demo.",
    ],
    decisions: [
      {
        title: "Normalize first",
        choice: "A shared event schema precedes any detection logic.",
        tradeoff:
          "Up-front adapter work, but every later rule is simpler and source-independent.",
      },
      {
        title: "Rule-based grouping",
        choice: "Fingerprints and severity rules instead of an opaque clusterer.",
        tradeoff:
          "Less adaptive to novel patterns, but an analyst can read why two alerts were connected.",
      },
      {
        title: "Explain every flag",
        choice: "Flagged nodes carry a human-readable reason.",
        tradeoff:
          "More text to maintain, but correlation stops looking like magic.",
      },
    ],
    validation: [
      "The prototype was demonstrated against synthetic events.",
      "Merged work is documented in PR #3.",
      "No detection rate or attribution accuracy is claimed.",
    ],
    limitations: [
      "No real-world attribution; grouping comes from rules and observed features.",
      "Synthetic data only — no customer or network logs are published.",
      "The dashboard is a prototype, not a production SOC tool.",
    ],
    nextSteps: [
      "Version the shared event schema and validate adapters against it.",
      "Add a rule-coverage report so gaps are visible.",
      "Test grouping behaviour on deliberately ambiguous event sequences.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/Hackora_AEGIS",
        kind: "source",
      },
      {
        label: "Merged pull request #3",
        href: "https://github.com/goyalk01/Hackora_AEGIS/pull/3",
        kind: "pull-request",
      },
    ],
    related: ["iot-ids", "swarmshield", "ksp-shodhana"],
    interaction: {
      kind: "events",
      title: "Event inspector",
      note: "Synthetic events only. Select one to see its normalized shape, severity and grouping reason.",
      events: [
        {
          id: "evt-01",
          raw: "auth.failed ×14 / 90s from one source",
          source: "auth-service",
          severity: "high",
          signal: "repeated authentication failure",
          group: "FP-8A2",
          reason:
            "Fourteen failures inside the window exceeded the rule threshold; the fingerprint groups them as one behavioural cluster rather than fourteen separate rows.",
        },
        {
          id: "evt-02",
          raw: "port sweep: 22, 80, 443, 3389",
          source: "snort",
          severity: "medium",
          signal: "sequential service probing",
          group: "FP-3C1",
          reason:
            "Four destination ports contacted in sequence matched the probing rule. Grouped by source and time window, not by any identity claim.",
        },
        {
          id: "evt-03",
          raw: "DNS: 40 queries / 60s, long subdomains",
          source: "dns-sensor",
          severity: "high",
          signal: "possible tunnelling pattern",
          group: "FP-9D4",
          reason:
            "Query rate and label length exceeded the rule bound. Flagged as a pattern to inspect, not as proven exfiltration.",
        },
        {
          id: "evt-04",
          raw: "session open → close, one user",
          source: "vpn",
          severity: "low",
          signal: "routine session lifecycle",
          group: "—",
          reason:
            "Below every threshold. Retained as context so a later correlated alert can reference it, but not flagged.",
        },
      ],
    },
  },

  {
    slug: "parchi",
    title: "Parchi",
    headline: "Billing logic that holds at the database layer.",
    summary:
      "A local-first Flutter billing app where invoices, partial payments and outstanding balances are enforced by a relational schema.",
    year: "2026",
    categories: ["mobile"],
    accent: "warm",
    motif: "ledger",
    role: "Solo build · Flutter application",
    status: "prototype",
    statusNote:
      "Local application prototype. No live store, customer records or payment processing claimed.",
    stack: ["Flutter", "Dart", "Drift", "SQLite"],
    archiveOnly: true,
    order: 8,
    problem:
      "Small-business billing is not a single total. A bill can be paid in parts, discounts and rounding change the amount due, and a payment record must not be edited after the fact. If those rules live only in the UI, the ledger eventually disagrees with itself.",
    constraints: [
      "Partial payments must allocate against a bill predictably.",
      "Rounding and discounts must produce one defensible total.",
      "Payment records should be immutable.",
      "Customer relationships must stay consistent across bills.",
    ],
    contributions: [
      "Modelled bills and payments in a relational Drift/SQLite schema.",
      "Used database triggers for customer consistency and payment immutability.",
      "Added test coverage for partial payments, FIFO allocation, discount calculations and rounding.",
      "Built the billing flow on top of database-enforced rules rather than UI-only checks.",
    ],
    implementation: [
      "Bills and payments are separate tables with a defined relationship. Allocation is computed against outstanding balance rather than overwriting a paid flag.",
      "FIFO allocation applies payments to the oldest outstanding bill first, which makes partial payment behaviour deterministic.",
      "Triggers protect invariants: a payment cannot be silently rewritten, and a bill cannot reference an inconsistent customer.",
      "Tests exercise the edge cases that usually break billing: part payments, discounts, rounding and repeated allocation.",
    ],
    decisions: [
      {
        title: "Constraints in the database",
        choice: "Triggers and relational rules enforce immutability and consistency.",
        tradeoff:
          "Harder to change later and less familiar to UI-first developers, but the ledger stays correct regardless of entry point.",
      },
      {
        title: "FIFO allocation",
        choice: "Payments settle the oldest outstanding balance first.",
        tradeoff:
          "Not always what a shopkeeper wants manually, but it is predictable and testable.",
      },
      {
        title: "Integer-safe rounding",
        choice: "Rounding is applied once at a defined step in the total.",
        tradeoff:
          "Requires discipline about where arithmetic happens, but avoids accumulating fractional drift.",
      },
    ],
    validation: [
      "Tests cover partial payments, FIFO allocation, discount calculations and rounding behaviour.",
      "Database triggers are exercised through the billing flow.",
      "Screens shown in the case study use synthetic data only.",
    ],
    limitations: [
      "Local-first prototype; no live store or payment gateway integration.",
      "No real customer, invoice or financial records are included.",
      "Latest repository changes should be inspected before claiming additional features.",
    ],
    nextSteps: [
      "Add an export/import path with schema versioning.",
      "Test concurrent payment entry against the same bill.",
      "Add a reconciliation report comparing allocated payments with outstanding balances.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/parchi",
        kind: "source",
      },
    ],
    related: ["payloom", "auction", "novaforms"],
    interaction: {
      kind: "ledger",
      title: "Invoice walkthrough",
      note: "Synthetic amounts. Step through the calculation to see where each rule is applied.",
      steps: [
        {
          label: "Draft bill",
          detail: "Line items are recorded before any discount is applied.",
          rows: [
            { label: "Consultation", value: "₹ 3,200.00" },
            { label: "Materials", value: "₹ 1,600.00" },
            { label: "Subtotal", value: "₹ 4,800.00" },
          ],
        },
        {
          label: "Discount + rounding",
          detail: "Discount applies to the subtotal; rounding happens once.",
          rows: [
            { label: "Subtotal", value: "₹ 4,800.00" },
            { label: "Discount 5%", value: "− ₹ 240.00" },
            { label: "Rounded total", value: "₹ 4,560.00" },
          ],
        },
        {
          label: "Payment allocation",
          detail: "Two part payments settle against the bill in order.",
          rows: [
            { label: "Payment 01", value: "₹ 1,200.00" },
            { label: "Payment 02", value: "₹ 1,800.00" },
            { label: "Allocated", value: "₹ 3,000.00" },
          ],
        },
        {
          label: "Outstanding balance",
          detail: "Balance is derived, never stored as a mutable flag.",
          rows: [
            { label: "Total", value: "₹ 4,560.00" },
            { label: "Allocated", value: "− ₹ 3,000.00" },
            { label: "Balance", value: "₹ 1,560.00" },
          ],
        },
      ],
    },
  },

  {
    slug: "auction",
    title: "Auction Dashboard",
    headline: "Consistent bids under a shared clock.",
    summary:
      "A real-time auction interface with a repository abstraction, transactional bid updates and price-tier tests.",
    year: "2026",
    categories: ["frontend", "full-stack"],
    accent: "aurora",
    motif: "state",
    role: "Team build · frontend and auction state",
    status: "prototype",
    statusNote:
      "Event tooling prototype. No confirmed deployed URL or concurrent usage metrics.",
    stack: ["Next.js", "TypeScript", "Firebase Firestore", "Browser mock", "Tests"],
    archiveOnly: true,
    order: 9,
    problem:
      "An auction has to keep several views agreeing on one truth: current bid, bid increment, team purse and whether bidding is still open. A stale client must not be able to win a lot with an invalid bid.",
    constraints: [
      "Bid increments change by price tier.",
      "A team cannot bid beyond its remaining purse.",
      "Closed or inactive auction state must reject bids.",
      "Development and testing must work without a live Firebase project.",
    ],
    contributions: [
      "Created a repository abstraction with Firestore and browser-mock implementations.",
      "Implemented a Firestore transaction path for bid updates.",
      "Added tests around bid increments at three price tiers and related invalid bid conditions.",
      "Worked across auction, team and admin views for a club event workflow.",
    ],
    implementation: [
      "A repository interface isolates persistence. The Firestore implementation uses a transaction so reading the current bid and writing the next one happen atomically.",
      "Bid rules — increment by tier, purse check, auction-active check — are evaluated before a write rather than after.",
      "The browser mock lets the interface and tests run without credentials or a network connection.",
      "Unit tests pin the tier boundaries, which is where off-by-one bid rules usually break.",
    ],
    decisions: [
      {
        title: "Repository abstraction",
        choice: "One interface, two implementations: Firestore and an in-browser mock.",
        tradeoff:
          "More indirection, but the whole UI is testable offline and the event can run without cloud setup.",
      },
      {
        title: "Transactional bids",
        choice: "Bid validation and update happen inside a Firestore transaction.",
        tradeoff:
          "Retries under contention, but two teams cannot both read the same stale bid and both write.",
      },
      {
        title: "Rules near the write",
        choice: "Tier, purse and state checks run immediately before persisting.",
        tradeoff:
          "Some duplication with UI affordances, but the client is never the authority.",
      },
    ],
    validation: [
      "Tests cover bid increments at three price tiers.",
      "Tests cover insufficient funds and inactive auction state.",
      "The mock repository allows deterministic test runs.",
    ],
    limitations: [
      "No confirmed deployment URL or concurrent-user metrics.",
      "Historical event configuration and exact counts should be confirmed against the current repository.",
      "Screens use synthetic teams and players.",
    ],
    nextSteps: [
      "Add an integration test against the Firestore emulator.",
      "Record an auction event log for post-event review.",
      "Add optimistic UI with rollback on transaction failure.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/Auction-Frontend",
        kind: "source",
      },
    ],
    related: ["payloom", "parchi", "dinam"],
    interaction: {
      kind: "state",
      title: "Bid replay",
      note: "Synthetic teams and amounts. Step through valid and rejected bids.",
      initial: "LIVE",
      states: [
        { label: "LIVE", description: "Auction open; bids accepted within the rules." },
        { label: "HIGHEST", description: "A valid bid is the current highest." },
        { label: "CLOSED", description: "Auction ended; further bids rejected." },
      ],
      events: [
        {
          label: "Opening bid",
          kind: "valid",
          input: "Team A · ₹ 2,00,000 · tier 1",
          outcome: "Meets the base price and increment; transaction commits.",
          stateAfter: "HIGHEST",
        },
        {
          label: "Below increment",
          kind: "invalid",
          input: "Team B · ₹ 2,05,000 · tier 1",
          outcome: "Increment at this tier is ₹ 10,000; bid rejected before writing.",
          stateAfter: "HIGHEST",
        },
        {
          label: "Insufficient purse",
          kind: "invalid",
          input: "Team C · ₹ 2,20,000 · purse ₹ 1,80,000",
          outcome: "Purse check fails; no transaction is attempted.",
          stateAfter: "HIGHEST",
        },
        {
          label: "Valid raise",
          kind: "valid",
          input: "Team B · ₹ 2,10,000 · tier 1",
          outcome: "Increment satisfied, purse sufficient, transaction commits.",
          stateAfter: "HIGHEST",
        },
        {
          label: "Late bid",
          kind: "failure",
          input: "Team A · ₹ 2,30,000 · auction closed",
          outcome: "Auction-active check fails; the write is refused.",
          stateAfter: "CLOSED",
        },
      ],
    },
  },

  {
    slug: "dinam",
    title: "Dinam Contributions",
    headline: "Small changes, merged upstream.",
    summary:
      "Four merged pull requests to an existing open-source dashboard: keyboard shortcuts, configurable search, isolated clock state and templates.",
    year: "2026",
    categories: ["open-source", "frontend"],
    accent: "signal",
    motif: "interface",
    role: "Open-source contributor · upstream",
    status: "merged-contribution",
    statusNote:
      "Four merged upstream PRs. Krish does not own the Dinam project.",
    stack: ["React", "TypeScript", "Open Source", "Git"],
    archiveOnly: true,
    order: 10,
    problem:
      "Contributing to a project you did not write means fitting into decisions someone else already made. Each change has to be small enough to review, useful enough to merge, and careful enough not to break surrounding behaviour.",
    constraints: [
      "Existing component structure and conventions had to be respected.",
      "Keyboard behaviour must not conflict with browser or input shortcuts.",
      "State changes should not trigger unrelated re-renders.",
      "Maintainers review every line, so scope must stay tight.",
    ],
    contributions: [
      "PR #28 — added search focus shortcuts and keyboard interaction.",
      "PR #35 — made search engines configurable instead of fixed.",
      "PR #37 — isolated clock state to prevent unrelated re-renders.",
      "PR #104 — added issue and pull-request templates for maintainers.",
    ],
    implementation: [
      "The keyboard work reuses the dashboard's existing focus model and only intercepts keys outside editable fields.",
      "Configurable search engines moved a hard-coded list into configuration, keeping the change inside the existing settings surface.",
      "The clock was separated into its own state boundary so a per-second update no longer re-renders the wider dashboard tree.",
      "Contribution templates are a maintainability change: they shape future reports rather than application behaviour.",
    ],
    decisions: [
      {
        title: "Minimal diffs",
        choice: "Each PR addresses one behaviour instead of bundling improvements.",
        tradeoff:
          "More PRs to manage, but each one is reviewable in isolation.",
      },
      {
        title: "Respect existing patterns",
        choice: "New behaviour follows the project's existing hooks and component structure.",
        tradeoff:
          "Less freedom to restructure, but a much higher chance of merge.",
      },
      {
        title: "Isolate frequent updates",
        choice: "The clock owns its own state.",
        tradeoff:
          "A small extra component boundary, but the render cost stops spreading.",
      },
    ],
    validation: [
      "All four pull requests were reviewed and merged upstream.",
      "Merged status is publicly visible on GitHub.",
      "Programme percentile is résumé-reported and intentionally not published as a verified figure.",
    ],
    limitations: [
      "Four PRs are a focused contribution record, not ownership of the dashboard.",
      "Closed-unmerged PRs are excluded from the merged count.",
      "No usage or performance metric is attributed to these changes.",
    ],
    nextSteps: [
      "Add a keyboard-shortcut reference to the project documentation.",
      "Follow up on accessibility of the search configuration controls.",
      "Continue with small, reviewed changes rather than a large rewrite.",
    ],
    evidence: [
      {
        label: "Merged PR #28",
        href: "https://github.com/AshutoshDash1999/dinam/pull/28",
        kind: "pull-request",
      },
      {
        label: "Merged PR #35",
        href: "https://github.com/AshutoshDash1999/dinam/pull/35",
        kind: "pull-request",
      },
      {
        label: "Merged PR #37",
        href: "https://github.com/AshutoshDash1999/dinam/pull/37",
        kind: "pull-request",
      },
      {
        label: "Merged PR #104",
        href: "https://github.com/AshutoshDash1999/dinam/pull/104",
        kind: "pull-request",
      },
    ],
    related: ["steadyai", "swarmshield", "design2code"],
  },

  {
    slug: "smarttransit",
    title: "SmartTransit",
    headline: "Modeling a bus network from GPS to map.",
    summary:
      "A hackathon transit-tracking prototype with simulated GPS feeds, validated request models and a map interface.",
    year: "2025",
    categories: ["full-stack", "cloud-platform"],
    accent: "spectral",
    motif: "pipeline",
    role: "Team lead · backend and simulation",
    status: "prototype",
    statusNote:
      "Hackathon prototype. No transport-agency deployment claimed.",
    stack: ["Python", "FastAPI", "JavaScript", "Map UI", "GPS simulator"],
    archiveOnly: true,
    order: 11,
    problem:
      "Smaller cities often lack accessible live bus information. A prototype can still model the complete path from a GPS update to a rider-facing map, including validation and storage.",
    constraints: [
      "No hardware feed was available, so positions had to be simulated.",
      "Incoming coordinates needed validation before storage.",
      "The map should read from a schema rather than ad-hoc objects.",
      "Team scope had to stay achievable inside a hackathon.",
    ],
    contributions: [
      "Led a six-member team for the Smart India Hackathon internal round.",
      "Contributed a Python GPS simulator and map-based visualization.",
      "Merged upstream PR #4 with GPS request models, database schema, simulator and prediction scripts.",
      "Merged a separate documentation PR #1.",
    ],
    implementation: [
      "A simulator emits GPS positions along a route so the rest of the system can be built without hardware.",
      "FastAPI request models validate incoming positions before they reach storage.",
      "A schema-backed position record feeds the map interface, keeping the display a consumer rather than the source of truth.",
      "Prediction-related scripts explore ETA behaviour at prototype level; they are not presented as a validated forecasting system.",
    ],
    decisions: [
      {
        title: "Simulate first",
        choice: "A GPS simulator stands in for vehicle hardware.",
        tradeoff:
          "No real-world signal noise, but the full data path can be developed and demonstrated.",
      },
      {
        title: "Validate at the edge",
        choice: "Request models reject malformed coordinates before storage.",
        tradeoff:
          "A little extra work per update, but the map never renders nonsense positions.",
      },
      {
        title: "Schema before screen",
        choice: "Position storage is defined before the map consumes it.",
        tradeoff:
          "Slower initial UI work, but the interface and simulator agree on one shape.",
      },
    ],
    validation: [
      "Merged PR #4 is publicly reviewable.",
      "The simulator and map were demonstrated together.",
      "Résumé-reported internal-round result: top 45 of 950+ teams. This is not a national result and is not presented as one.",
    ],
    limitations: [
      "No transport-agency deployment or real vehicle feed.",
      "ETA/SOS features mentioned in earlier résumés need re-verification against the current code.",
      "No measured prediction accuracy is claimed.",
    ],
    nextSteps: [
      "Replace the simulator with a recorded trace to test irregular updates.",
      "Evaluate ETA error against a labelled route.",
      "Document the position schema and simulator contract together.",
    ],
    evidence: [
      {
        label: "Merged PR #4",
        href: "https://github.com/abhinav-atul/Smart-Transit/pull/4",
        kind: "pull-request",
      },
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/Smart-Transit",
        kind: "source",
      },
    ],
    related: ["swarmshield", "ksp-shodhana", "auction"],
    interaction: {
      kind: "pipeline",
      title: "GPS to map",
      note: "Illustrative flow of the prototype's data path.",
      stages: [
        { label: "Simulator", detail: "Python script emits positions along a route." },
        { label: "Request models", detail: "FastAPI models validate incoming GPS payloads." },
        { label: "Schema", detail: "Validated positions are stored against a defined schema." },
        { label: "Map UI", detail: "The interface reads stored positions and renders the route." },
        { label: "ETA scripts", detail: "Prediction experiments run over the recorded positions." },
      ],
    },
  },

  {
    slug: "ksp-shodhana",
    title: "KSP-Shodhana",
    headline: "Bounded traversal, structured reporting.",
    summary:
      "A multi-component prototype with bounded graph traversal, report generation and a separate text-anonymization service.",
    year: "2026",
    categories: ["backend", "ai-ml"],
    accent: "aurora",
    motif: "graph",
    role: "Multi-component prototype · Java and Python",
    status: "prototype",
    statusNote:
      "Prototype using synthetic data. No police deployment, prediction or compliance guarantee.",
    stack: ["Java", "Spring Boot", "Python", "Graph traversal", "Reporting"],
    archiveOnly: true,
    order: 12,
    problem:
      "An investigative workspace needs to traverse connected records without wandering indefinitely, generate a structured report, and reduce exposure of personally identifying text in sample data.",
    constraints: [
      "Traversal must terminate and stay within a configured depth.",
      "Reports need a stable structure, not ad-hoc strings.",
      "Anonymization is a separate concern from graph traversal.",
      "Only synthetic data can be used publicly.",
    ],
    contributions: [
      "Implemented bounded breadth-first network traversal and report-generation services in Java.",
      "Worked on a separate Python text-anonymization component.",
      "Contributed test coverage for forecasting and anonymization components.",
    ],
    implementation: [
      "The network service performs a breadth-first traversal with a visited set and a depth bound, so a cycle cannot stall a request.",
      "Report services consume traversal results and assemble a structured document rather than printing raw graph output.",
      "The Python anonymization service handles PII reduction as an independent component, which keeps it replaceable.",
      "Tests target traversal bounds and anonymization behaviour with synthetic fixtures.",
    ],
    decisions: [
      {
        title: "Bound the graph walk",
        choice: "Breadth-first traversal with an explicit depth limit.",
        tradeoff:
          "Some distant relationships are excluded, but response time and termination are predictable.",
      },
      {
        title: "Separate anonymization",
        choice: "A Python service rather than logic embedded in Java report code.",
        tradeoff:
          "An extra boundary to operate, but the PII component can evolve independently.",
      },
      {
        title: "Synthetic fixtures only",
        choice: "Public demonstrations use generated records.",
        tradeoff:
          "Less realistic demos, but no personal data exposure.",
      },
    ],
    validation: [
      "Test coverage exists for forecasting and anonymization components.",
      "Traversal bounds are enforced in the service layer.",
      "No real-person prediction or operational accuracy is claimed.",
    ],
    limitations: [
      "Older résumé references to PostGIS, Neo4j, Gemini and multilingual query need source verification before being described as features.",
      "No police or government deployment is implied.",
      "Anonymization is a prototype component, not a compliance guarantee.",
    ],
    nextSteps: [
      "Add a traversal benchmark at increasing depth.",
      "Document the anonymization policy and its known failure modes.",
      "Add schema validation for report input.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/KSP-Shodhana",
        kind: "source",
      },
    ],
    related: ["apac", "aegis", "smarttransit"],
    interaction: {
      kind: "graph",
      title: "Depth-limited traversal",
      note: "Synthetic records. Select a node, then run traversal from the case record.",
      root: "case",
      maxDepth: 2,
      nodes: [
        { id: "case", label: "Case", x: 0.6, y: 2 },
        { id: "entityA", label: "Entity A", x: 2.3, y: 1.1 },
        { id: "entityB", label: "Entity B", x: 2.3, y: 2.9 },
        { id: "phone", label: "Phone X", x: 4.1, y: 0.8 },
        { id: "location", label: "Location Y", x: 4.1, y: 2.2 },
        { id: "account", label: "Account Z", x: 4.1, y: 3.3 },
        { id: "report", label: "Report", x: 6.0, y: 2 },
      ],
      edges: [
        ["case", "entityA"],
        ["case", "entityB"],
        ["entityA", "phone"],
        ["entityA", "location"],
        ["entityB", "location"],
        ["entityB", "account"],
        ["phone", "report"],
        ["account", "report"],
      ],
      inspector: {
        case: "Root of the traversal. Depth 0.",
        entityA: "Depth 1. Expands to Phone X and Location Y.",
        entityB: "Depth 1. Expands to Location Y and Account Z.",
        phone: "Depth 2. Reached once; a second path would be skipped.",
        location: "Depth 2. Shared by two entities — visited once.",
        account: "Depth 2. Linked to the report node beyond the bound.",
        report:
          "Depth 3 from the case. Outside the configured bound, so it is reported as skipped rather than followed.",
      },
    },
  },

  {
    slug: "swarmshield",
    title: "SwarmGuard / APAC-C-2",
    headline: "Relaying telemetry with the interface kept separate.",
    summary:
      "A merged collaborative contribution covering API/web separation, a WebSocket telemetry relay, local caching and validation tests.",
    year: "2026",
    categories: ["security", "cloud-platform"],
    accent: "signal",
    motif: "relay",
    role: "Contributor · collaborative repository",
    status: "merged-contribution",
    statusNote:
      "Merged upstream PR #1. Simulated telemetry prototype, not a production security platform.",
    stack: ["Python", "FastAPI", "Next.js", "WebSockets", "SQLite", "pytest"],
    archiveOnly: true,
    order: 13,
    problem:
      "A distributed telemetry prototype has to keep the API and the web client separable while relaying state, caching locally and rejecting invalid messages. Mixing those responsibilities makes both testing and deployment harder.",
    constraints: [
      "The API and web client must not share implementation details.",
      "Telemetry arrives continuously and must reach the interface.",
      "Messages may be malformed or incorrectly signed.",
      "Local cache behaviour needs test coverage.",
    ],
    contributions: [
      "Contributed to API and web-client separation.",
      "Worked on a WebSocket relay for simulated telemetry and alerts.",
      "Added SQLite local caching.",
      "Contributed tests for cache behaviour, alert handling and invalid signature/key validation.",
    ],
    implementation: [
      "The API owns ingestion and relay; the web client consumes events. Neither reaches into the other's internals.",
      "A WebSocket relay pushes simulated telemetry and alerts to connected clients.",
      "A SQLite cache keeps recent state available locally, which also makes cache behaviour testable without a network.",
      "Validation tests cover malformed messages and invalid signatures so a bad payload is rejected rather than forwarded.",
    ],
    decisions: [
      {
        title: "Separate API and client",
        choice: "Explicit boundary between ingestion/relay and presentation.",
        tradeoff:
          "More contract surface to maintain, but each side can be tested and replaced independently.",
      },
      {
        title: "Local cache",
        choice: "SQLite for recent state instead of memory-only.",
        tradeoff:
          "Disk I/O and schema management, but state survives a restart and cache logic becomes testable.",
      },
      {
        title: "Validate at ingestion",
        choice: "Signature and key checks run before relaying.",
        tradeoff:
          "Extra work per message, but invalid payloads never reach other clients.",
      },
    ],
    validation: [
      "Tests cover cache behaviour and alert handling.",
      "Tests cover malformed messages and invalid signature/key validation.",
      "The change is merged upstream as PR #1.",
    ],
    limitations: [
      "Telemetry is simulated; no production mesh or security platform.",
      "No detection rate or uptime claim is made.",
      "The prototype does not claim to replace a real security operations platform.",
    ],
    nextSteps: [
      "Add reconnection and backpressure tests for the relay.",
      "Version the telemetry message schema.",
      "Add cache eviction policy and a size bound.",
    ],
    evidence: [
      {
        label: "Merged PR #1",
        href: "https://github.com/d-xypher/APAC-C-2/pull/1",
        kind: "pull-request",
      },
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/APAC-C-2",
        kind: "source",
      },
    ],
    related: ["iot-ids", "aegis", "apac"],
    interaction: {
      kind: "pipeline",
      title: "Telemetry relay",
      note: "Illustrative flow of the collaborative prototype.",
      stages: [
        { label: "Sensors", detail: "Simulated telemetry and alert sources." },
        { label: "Validation", detail: "Signature and key checks reject invalid messages." },
        { label: "Relay", detail: "A WebSocket relay pushes accepted events." },
        { label: "Cache", detail: "SQLite keeps recent state available locally." },
        { label: "Web client", detail: "The interface renders live and cached state." },
      ],
    },
  },

  {
    slug: "design2code",
    title: "Design2Code",
    headline: "Interaction prototypes with keyboard parity.",
    summary:
      "A frontend prototype exploring command navigation, modal previews and validated contact fields.",
    year: "2026",
    categories: ["frontend"],
    accent: "warm",
    motif: "interface",
    role: "Solo build · interaction prototype",
    status: "prototype",
    statusNote:
      "Frontend prototype. The name does not imply a working Figma-to-code engine.",
    stack: ["React", "TypeScript", "Keyboard interaction", "Form validation"],
    archiveOnly: true,
    order: 14,
    problem:
      "Interactive interface patterns are easy to demo with a mouse and hard to make genuinely usable. Command palettes, modals and forms all need keyboard paths, focus management and honest validation states.",
    constraints: [
      "Every command action needs a keyboard route.",
      "Modal focus must be trapped and restored.",
      "Validation must explain what is wrong, not just block submit.",
      "The prototype must remain responsive at small widths.",
    ],
    contributions: [
      "Implemented a keyboard-accessible command palette.",
      "Built a project modal with focus management.",
      "Added contact-field validation with visible error states.",
      "Composed the prototype as reusable, responsive components.",
    ],
    implementation: [
      "The palette opens from a shortcut, filters locally, supports arrow-key selection and closes on Escape.",
      "The modal moves focus inside on open, traps it while active and returns focus to the trigger on close.",
      "Form validation reports field-level errors and blocks submission until the fields are valid.",
      "Components are structured for reuse rather than as a single page demo.",
    ],
    decisions: [
      {
        title: "Keyboard first",
        choice: "Shortcuts and focus management are part of the component contract.",
        tradeoff:
          "More state to manage, but the interface does not depend on pointer discovery.",
      },
      {
        title: "Native dialog semantics",
        choice: "Modal behaviour follows established dialog patterns.",
        tradeoff:
          "Less visual freedom, but focus trapping and Escape work predictably.",
      },
      {
        title: "Visible validation",
        choice: "Errors are rendered next to the field that caused them.",
        tradeoff:
          "More layout work, but the user is not left guessing.",
      },
    ],
    validation: [
      "Keyboard paths were exercised for palette, modal and form.",
      "Validation states were checked with empty and malformed input.",
      "No automated accessibility audit is claimed for this prototype.",
    ],
    limitations: [
      "Not a Figma-to-code conversion engine despite the repository name.",
      "No production deployment or user testing results are claimed.",
      "Accessibility was designed for but not formally audited.",
    ],
    nextSteps: [
      "Add automated keyboard and focus tests.",
      "Run an accessibility audit and fix findings.",
      "Document the component contracts.",
    ],
    evidence: [
      {
        label: "Source repository",
        href: "https://github.com/goyalk01/Design2Code",
        kind: "source",
      },
    ],
    related: ["dinam", "auction", "novaforms"],
  },
];
