import {
  ownedContributions,
  upstreamContributions,
} from "@/content/contributions";

const mono = "var(--font-mono), monospace";

function Gate({
  cx,
  label,
  tone,
}: {
  cx: number;
  label: string;
  tone: string;
}) {
  return (
    <g>
      <path
        d={`M${cx} 40 L${cx + 40} 68 L${cx} 96 L${cx - 40} 68 Z`}
        fill="var(--color-canvas-alt)"
        stroke={tone}
        strokeOpacity="0.65"
      />
      <text
        x={cx}
        y="71"
        textAnchor="middle"
        fill={tone}
        fontSize="7.5"
        fontFamily={mono}
        letterSpacing="1"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Counting flow: one decision path from an opened pull request to one of three
 * destinations. Excluded work branches off at the merge gate instead of being
 * silently folded into a total.
 */
export function CountingFlow() {
  const upstream = upstreamContributions.length;
  const owned = ownedContributions.length;
  const externalRepos = new Set(upstreamContributions.map((c) => c.repo)).size;

  const label = `Counting flow: an opened pull request passes a merge gate. Closed or unmerged work and issues branch off and are never counted. Merged pull requests pass an external-repository gate: ${upstream} merged upstream pull requests across ${externalRepos} external repositories count as upstream; ${owned} merged in owned repositories are kept separate.`;

  return (
    <div
      role="group"
      aria-label="Counting flow diagram. On small screens, scroll horizontally to pan."
      tabIndex={0}
      className="diagram-scroll -mx-1 overflow-x-auto px-1"
    >
      <svg
        viewBox="0 0 720 170"
        role="img"
        aria-label={label}
        className="h-auto w-full min-w-[680px] md:min-w-0"
      >
      {/* source ------------------------------------------------------- */}
      <rect
        x="8"
        y="44"
        width="104"
        height="48"
        rx="8"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.65"
      />
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fill="var(--color-ink)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.2"
      >
        PR OPENED
      </text>
      <text
        x="60"
        y="79"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="7"
        fontFamily={mono}
        letterSpacing="0.8"
      >
        reviewed diff
      </text>

      <line
        x1="112"
        y1="68"
        x2="138"
        y2="68"
        stroke="var(--color-signal)"
        strokeOpacity="0.6"
        className="trace-flow"
      />
      <Gate cx={178} label="MERGED?" tone="var(--color-signal)" />

      {/* rejected branch ---------------------------------------------- */}
      <line
        x1="178"
        y1="96"
        x2="178"
        y2="124"
        stroke="var(--color-warm)"
        strokeOpacity="0.5"
        strokeDasharray="2 4"
      />
      <path
        d="M173 109 L183 119 M183 109 L173 119"
        stroke="var(--color-warm)"
        strokeOpacity="0.8"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <rect
        x="108"
        y="124"
        width="140"
        height="36"
        rx="8"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.5"
        strokeDasharray="3 4"
      />
      <text
        x="178"
        y="140"
        textAnchor="middle"
        fill="var(--color-warm)"
        fontSize="7.5"
        fontFamily={mono}
        letterSpacing="1"
      >
        CLOSED / ISSUE
      </text>
      <text
        x="178"
        y="151"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="6.5"
        fontFamily={mono}
        letterSpacing="0.8"
      >
        never counted
      </text>

      {/* merged branch ------------------------------------------------- */}
      <line
        x1="218"
        y1="68"
        x2="280"
        y2="68"
        stroke="var(--color-signal)"
        strokeOpacity="0.6"
        className="trace-flow"
      />
      <Gate cx={322} label="EXTERNAL?" tone="var(--color-spectral)" />

      {/* yes → upstream ----------------------------------------------- */}
      <path
        d="M362 68 H396 V42 H436"
        fill="none"
        stroke="var(--color-signal)"
        strokeOpacity="0.65"
        className="trace-flow"
      />
      <rect
        x="436"
        y="16"
        width="276"
        height="52"
        rx="8"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-signal)"
        strokeOpacity="0.55"
      />
      <text
        x="454"
        y="36"
        fill="var(--color-muted)"
        fontSize="8"
        fontFamily={mono}
        letterSpacing="1.4"
      >
        UPSTREAM · MERGED
      </text>
      <text
        x="454"
        y="57"
        fill="var(--color-signal)"
        fontSize="20"
        fontWeight="500"
        fontFamily="var(--font-display), sans-serif"
      >
        {upstream}
      </text>
      <text
        x="484"
        y="55"
        fill="var(--color-ink-2)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="0.6"
      >
        merged PRs · {externalRepos} external repos
      </text>

      {/* no → owned ---------------------------------------------------- */}
      <path
        d="M322 96 V118 H436"
        fill="none"
        stroke="var(--color-aurora)"
        strokeOpacity="0.65"
        className="trace-flow"
        style={{ animationDelay: "-0.8s" }}
      />
      <rect
        x="436"
        y="92"
        width="276"
        height="52"
        rx="8"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-aurora)"
        strokeOpacity="0.5"
      />
      <text
        x="454"
        y="112"
        fill="var(--color-muted)"
        fontSize="8"
        fontFamily={mono}
        letterSpacing="1.4"
      >
        OWNED REPOS · MERGED
      </text>
      <text
        x="454"
        y="133"
        fill="var(--color-aurora)"
        fontSize="20"
        fontWeight="500"
        fontFamily="var(--font-display), sans-serif"
      >
        {owned}
      </text>
      <text
        x="472"
        y="131"
        fill="var(--color-ink-2)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="0.6"
      >
        kept separate from upstream
      </text>
    </svg>
    </div>
  );
}
