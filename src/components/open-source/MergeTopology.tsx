import {
  ownedContributions,
  upstreamContributions,
  type Contribution,
} from "@/content/contributions";

function groupByRepo(items: Contribution[]) {
  const groups = new Map<string, { label: string; items: Contribution[] }>();
  for (const item of items) {
    const group = groups.get(item.repo) ?? { label: item.repoLabel, items: [] };
    group.items.push(item);
    groups.set(item.repo, group);
  }
  return Array.from(groups.entries());
}

const mono = "var(--font-mono), monospace";

/**
 * Merge topology: external repo branches converge into the upstream count,
 * owned repositories route to a visibly separate counter, and closed work
 * hits a blocked gate. Every number comes from the content layer.
 */
export function MergeTopology({
  excludedPrCount,
  excludedIssueCount,
}: {
  excludedPrCount: number;
  excludedIssueCount: number;
}) {
  const upstream = groupByRepo(upstreamContributions);
  const owned = groupByRepo(ownedContributions);
  const upstreamTotal = upstreamContributions.length;
  const ownedTotal = ownedContributions.length;

  const upstreamY = (index: number) => 32 + index * 30;
  const upstreamMid = (upstreamY(0) + upstreamY(upstream.length - 1)) / 2;
  const ownedY = (index: number) => 175 + index * 24;
  const ownedMid = (ownedY(0) + ownedY(owned.length - 1)) / 2;

  return (
    <div
      role="group"
      aria-label="Merge topology diagram. On small screens, scroll horizontally to pan."
      tabIndex={0}
      className="diagram-scroll -mx-1 overflow-x-auto px-1"
    >
      <svg
        viewBox="0 0 720 304"
        role="img"
        aria-label={`Merge topology: ${upstreamTotal} merged pull requests across ${upstream.length} external repositories route into the upstream count; ${ownedTotal} merged pull requests in owned repositories route to a separate counter; ${excludedPrCount} closed unmerged pull requests and ${excludedIssueCount} issue report are blocked from every count.`}
        className="h-auto w-full min-w-[680px] md:min-w-0"
      >
      {/* upstream lanes ------------------------------------------------ */}
      {upstream.map(([repo, group], index) => {
        const cy = upstreamY(index);
        return (
          <g key={repo}>
            <text
              x="18"
              y={cy + 3.5}
              fill="var(--color-ink-2)"
              fontSize="10.5"
              fontFamily={mono}
              letterSpacing="0.6"
            >
              {group.label}
            </text>
            <text
              x="352"
              y={cy + 3.5}
              textAnchor="end"
              fill="var(--color-muted)"
              fontSize="8.5"
              fontFamily={mono}
              letterSpacing="1"
            >
              {group.items.length} {group.items.length === 1 ? "PR" : "PRs"}
            </text>
            <circle cx="362" cy={cy} r="2.5" fill="var(--color-signal)" />
            <line
              x1="362"
              y1={cy}
              x2="404"
              y2={cy}
              stroke="var(--color-signal)"
              strokeOpacity="0.6"
              className="trace-flow"
              style={{ animationDelay: `${index * -0.45}s` }}
            />
          </g>
        );
      })}
      <line
        x1="404"
        y1={upstreamY(0)}
        x2="404"
        y2={upstreamY(upstream.length - 1)}
        stroke="var(--color-signal)"
        strokeOpacity="0.45"
      />
      <line
        x1="404"
        y1={upstreamMid}
        x2="432"
        y2={upstreamMid}
        stroke="var(--color-signal)"
        strokeOpacity="0.7"
        className="trace-flow"
      />
      <circle
        className="node-ping"
        cx="404"
        cy={upstreamMid}
        r="6"
        fill="none"
        stroke="var(--color-signal)"
        strokeOpacity="0.55"
      />
      <circle
        cx="404"
        cy={upstreamMid}
        r="5"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-signal)"
        strokeOpacity="0.9"
      />

      {/* destination: upstream merged ---------------------------------- */}
      <rect
        x="432"
        y="14"
        width="274"
        height="126"
        rx="10"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-signal)"
        strokeOpacity="0.5"
      />
      <text
        x="452"
        y="40"
        fill="var(--color-muted)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.6"
      >
        UPSTREAM · MERGED
      </text>
      <text
        x="452"
        y="88"
        fill="var(--color-signal)"
        fontSize="44"
        fontWeight="500"
        fontFamily="var(--font-display), sans-serif"
      >
        {upstreamTotal}
      </text>
      <text
        x="500"
        y="76"
        fill="var(--color-ink-2)"
        fontSize="9.5"
        fontFamily={mono}
        letterSpacing="0.8"
      >
        merged pull requests
      </text>
      <text
        x="500"
        y="90"
        fill="var(--color-muted)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="0.8"
      >
        across {upstream.length} external repos
      </text>
      <g>
        {upstreamContributions.map((item, index) => (
          <rect
            key={item.id}
            className="bar-grow"
            style={{ animationDelay: `${index * 110}ms` }}
            x={452 + index * 23}
            y="112"
            width="16"
            height="5"
            rx="2.5"
            fill="var(--color-signal)"
            opacity={0.4 + (index / upstreamContributions.length) * 0.5}
          />
        ))}
      </g>

      {/* owned lanes --------------------------------------------------- */}
      {owned.map(([repo, group], index) => {
        const cy = ownedY(index);
        return (
          <g key={repo}>
            <text
              x="18"
              y={cy + 3.5}
              fill="var(--color-ink-2)"
              fontSize="10"
              fontFamily={mono}
              letterSpacing="0.4"
            >
              {repo.length > 30 ? `${repo.slice(0, 29)}…` : repo}
            </text>
            <text
              x="352"
              y={cy + 3.5}
              textAnchor="end"
              fill="var(--color-muted)"
              fontSize="8.5"
              fontFamily={mono}
              letterSpacing="1"
            >
              {group.items.length} PR
            </text>
            <circle cx="362" cy={cy} r="2.5" fill="var(--color-aurora)" />
            <line
              x1="362"
              y1={cy}
              x2="404"
              y2={cy}
              stroke="var(--color-aurora)"
              strokeOpacity="0.55"
              className="trace-slow"
              style={{ animationDelay: `${index * -0.6}s` }}
            />
          </g>
        );
      })}
      <line
        x1="404"
        y1={ownedY(0)}
        x2="404"
        y2={ownedY(owned.length - 1)}
        stroke="var(--color-aurora)"
        strokeOpacity="0.45"
      />
      <line
        x1="404"
        y1={ownedMid}
        x2="432"
        y2={ownedMid}
        stroke="var(--color-aurora)"
        strokeOpacity="0.7"
        className="trace-slow"
      />
      <circle
        cx="404"
        cy={ownedMid}
        r="4.5"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-aurora)"
        strokeOpacity="0.9"
      />

      {/* destination: owned merged ------------------------------------- */}
      <rect
        x="432"
        y="154"
        width="274"
        height="60"
        rx="10"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-aurora)"
        strokeOpacity="0.45"
      />
      <text
        x="452"
        y="175"
        fill="var(--color-muted)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.6"
      >
        OWNED REPOS · MERGED
      </text>
      <text
        x="452"
        y="199"
        fill="var(--color-aurora)"
        fontSize="23"
        fontWeight="500"
        fontFamily="var(--font-display), sans-serif"
      >
        {ownedTotal}
      </text>
      <text
        x="478"
        y="189"
        fill="var(--color-ink-2)"
        fontSize="9"
        fontFamily={mono}
        letterSpacing="0.6"
      >
        owned repositories
      </text>
      <text
        x="478"
        y="201"
        fill="var(--color-muted)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="0.4"
      >
        kept separate from upstream
      </text>

      {/* excluded lane ------------------------------------------------- */}
      <text
        x="18"
        y="262"
        fill="var(--color-muted)"
        fontSize="10"
        fontFamily={mono}
        letterSpacing="0.4"
      >
        Closed unmerged PRs + issue report
      </text>
      <text
        x="352"
        y="262"
        textAnchor="end"
        fill="var(--color-warm)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1"
      >
        excluded
      </text>
      <line
        x1="362"
        y1="258"
        x2="400"
        y2="258"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.6"
        strokeDasharray="2 4"
      />
      <line
        x1="408"
        y1="258"
        x2="432"
        y2="258"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.5"
        strokeDasharray="2 4"
      />
      <path
        d="M399 253 L409 263 M409 253 L399 263"
        stroke="var(--color-warm)"
        strokeOpacity="0.85"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <rect
        x="432"
        y="232"
        width="274"
        height="58"
        rx="10"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.55"
        strokeDasharray="4 4"
      />
      <text
        x="452"
        y="253"
        fill="var(--color-muted)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.4"
      >
        CLOSED / ISSUE · NEVER COUNTED
      </text>
      <text
        x="452"
        y="274"
        fill="var(--color-muted)"
        fontSize="9.5"
        fontFamily={mono}
        letterSpacing="0.6"
      >
        0 counted · {excludedPrCount} closed PRs + {excludedIssueCount} issue
      </text>
    </svg>
    </div>
  );
}
