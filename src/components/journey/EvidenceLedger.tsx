import {
  evidenceLabels,
  journey,
  type EvidenceLevel,
} from "@/content/journey";

const order: EvidenceLevel[] = ["verified", "reported", "pending"];

const tone: Record<EvidenceLevel, { bar: string; dot: string }> = {
  verified: { bar: "bg-signal", dot: "bg-signal" },
  reported: { bar: "bg-warm", dot: "bg-warm" },
  pending: { bar: "bg-line-strong", dot: "bg-line-strong" },
};

/**
 * Evidence ledger: instead of three stat boxes, the whole journey is drawn as
 * one segmented strip so the honest mix — verified, résumé-reported and
 * pending — reads at a glance. Widths come straight from the content file.
 */
export function EvidenceLedger() {
  const total = journey.length;
  const counts = order.map((level) => ({
    level,
    count: journey.filter((item) => item.evidence === level).length,
  }));

  return (
    <div className="mt-9 max-w-2xl">
      <div className="flex items-center justify-between gap-4">
        <p className="label">Evidence ledger</p>
        <p className="label">
          {total} entries · {counts[0].count} verified
        </p>
      </div>

      <div
        className="mt-3 flex h-2 gap-1"
        role="img"
        aria-label={`Evidence mix across ${total} journey entries: ${counts
          .map((c) => `${c.count} ${evidenceLabels[c.level]}`)
          .join(", ")}`}
      >
        {counts.map(({ level, count }, index) => (
          <span
            key={level}
            className={`meter-fill block h-full rounded-[2px] ${tone[level].bar}`}
            style={{
              width: `${(count / total) * 100}%`,
              animationDelay: `${index * 140 + 120}ms`,
              minWidth: count > 0 ? "0.5rem" : 0,
            }}
          />
        ))}
      </div>

      <dl className="mt-3.5 flex flex-wrap gap-x-7 gap-y-2">
        {counts.map(({ level, count }) => (
          <div key={level} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${tone[level].dot}`}
            />
            <dt className="font-mono text-[11px] font-medium text-ink">
              {String(count).padStart(2, "0")}
            </dt>
            <dd className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {evidenceLabels[level]}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
