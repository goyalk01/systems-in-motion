import {
  Boxes,
  Layers,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface Capability {
  icon: LucideIcon;
  title: string;
  caption: string;
  label: string;
  body: string;
  items: string[];
}

const capabilities: Capability[] = [
  {
    icon: Layers,
    title: "Product surfaces",
    caption: "interface · keyboard focus",
    label: "Animated interface schematic: a browser window with a scanning highlight and a focus ring around the primary action",
    body: "Interfaces that stay fast, legible and keyboard-accessible — driven by configuration and real state, not static mockups.",
    items: ["Next.js / React", "TypeScript", "Tailwind CSS", "Accessible interaction"],
  },
  {
    icon: Boxes,
    title: "Backend & data",
    caption: "transaction · boundary rules",
    label: "Animated backend schematic: a database writing through a checked transaction boundary",
    body: "Services and schemas that hold their rules at the boundary: verification, idempotency, transactions and bounded work.",
    items: ["Spring Boot · FastAPI", "PostgreSQL · Prisma", "WebSockets · SQLite", "Transactional design"],
  },
  {
    icon: Sparkles,
    title: "Applied AI & security",
    caption: "tiled inference · bounded graph",
    label: "Animated AI schematic: a tiled image grid with overlapping tiles scanning beside a small bounded node graph",
    body: "ML and defensive tooling where the pipeline is inspectable: tiled inference, deterministic orchestration, event normalization.",
    items: ["PyTorch · scikit-learn", "Bounded orchestration", "Event correlation", "Evaluation-first tests"],
  },
];

function SurfaceSchematic() {
  return (
    <svg viewBox="0 0 320 152" className="h-full w-full" aria-hidden="true">
      <rect x="26" y="16" width="268" height="100" rx="8" fill="var(--color-canvas-alt)" stroke="var(--color-line-strong)" strokeOpacity="0.6" />
      <line x1="26" y1="36" x2="294" y2="36" stroke="var(--color-line-strong)" strokeOpacity="0.5" />
      {[38, 46, 54].map((cx, index) => (
        <circle key={cx} cx={cx} cy="26" r="2.2" fill={index === 0 ? "var(--color-signal)" : "var(--color-line-strong)"} />
      ))}
      <rect x="38" y="48" width="62" height="56" rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeOpacity="0.4" />
      {[58, 70, 82, 94].map((y, index) => (
        <rect
          key={y}
          x="48"
          y={y}
          width={index === 1 ? 40 : 32 - index * 4}
          height="3"
          rx="1.5"
          fill={index === 1 ? "var(--color-signal)" : "var(--color-muted)"}
          opacity={index === 1 ? 0.85 : 0.4}
          className={index === 1 ? "pulse-soft" : undefined}
        />
      ))}
      {[54, 70, 86].map((y, index) => (
        <g key={y}>
          <rect x="112" y={y} width={index === 0 ? 82 : 96 - index * 8} height="4" rx="2" fill="var(--color-muted)" opacity="0.34" />
          <rect x="112" y={y + 8} width={index === 0 ? 54 : 66 - index * 6} height="3" rx="1.5" fill="var(--color-muted)" opacity="0.2" />
        </g>
      ))}
      <path d="M214 60 H244 V74" stroke="var(--color-signal)" strokeOpacity="0.6" className="trace-flow" fill="none" />
      <rect x="212" y="74" width="62" height="24" rx="7" fill="var(--color-signal)" fillOpacity="0.16" stroke="var(--color-signal)" strokeOpacity="0.7" />
      <circle className="pulse-soft" cx="243" cy="86" r="20" fill="none" stroke="var(--color-signal)" strokeOpacity="0.35" />
      <circle className="node-ping" cx="243" cy="86" r="20" fill="none" stroke="var(--color-signal)" strokeOpacity="0.4" />
      <text x="243" y="89" textAnchor="middle" fill="var(--color-signal)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">
        PUBLISH
      </text>
      <rect x="150" y="104" width="120" height="3" rx="1.5" fill="var(--color-muted)" opacity="0.25" />
    </svg>
  );
}

function TransactionSchematic() {
  return (
    <svg viewBox="0 0 320 152" className="h-full w-full" aria-hidden="true">
      <g>
        <ellipse cx="66" cy="46" rx="32" ry="10" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeOpacity="0.65" />
        <path d="M34 46 V104 A32 10 0 0 0 98 104 V46" fill="var(--color-surface)" fillOpacity="0.6" stroke="var(--color-line-strong)" strokeOpacity="0.65" />
        <path d="M34 66 A32 10 0 0 0 98 66 M34 86 A32 10 0 0 0 98 86" fill="none" stroke="var(--color-line-strong)" strokeOpacity="0.45" strokeDasharray="2 4" />
        <circle className="pulse-soft" cx="66" cy="46" r="2.5" fill="var(--color-signal)" />
      </g>

      <path d="M98 76 H148 M148 76 H178" stroke="var(--color-spectral)" strokeOpacity="0.7" className="trace-flow" fill="none" />
      <circle className="pulse-soft" cx="148" cy="76" r="3.5" fill="var(--color-spectral)" />

      <rect x="122" y="22" width="66" height="28" rx="6" fill="var(--color-canvas-alt)" stroke="var(--color-line-strong)" strokeOpacity="0.55" />
      <text x="155" y="39" textAnchor="middle" fill="var(--color-ink-2)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">
        VERIFY
      </text>
      <path d="M155 50 V62" stroke="var(--color-line-strong)" strokeDasharray="2 4" />

      <rect x="122" y="62" width="66" height="28" rx="6" fill="var(--color-canvas-alt)" stroke="var(--color-signal)" strokeOpacity="0.6" />
      <text x="155" y="79" textAnchor="middle" fill="var(--color-signal)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">
        COMMIT
      </text>

      <path d="M188 76 H210" stroke="var(--color-signal)" strokeOpacity="0.7" className="trace-flow" fill="none" />
      <rect x="210" y="54" width="78" height="44" rx="9" fill="var(--color-canvas-alt)" stroke="var(--color-signal)" strokeOpacity="0.55" />
      <rect x="236" y="70" width="26" height="18" rx="4" fill="var(--color-signal)" fillOpacity="0.18" stroke="var(--color-signal)" strokeOpacity="0.75" />
      <path d="M244 70 V64 A5 5 0 0 1 254 64 V70" fill="none" stroke="var(--color-signal)" strokeOpacity="0.75" />
      <circle className="node-ping" cx="249" cy="79" r="4" fill="none" stroke="var(--color-signal)" strokeOpacity="0.6" />
      <text x="249" y="111" textAnchor="middle" fill="var(--color-muted)" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">
        ONE WRITE · ONCE
      </text>

      <path d="M66 112 V126 H249 V100" fill="none" stroke="var(--color-line-strong)" strokeOpacity="0.4" strokeDasharray="2 5" />
    </svg>
  );
}

function InferenceSchematic() {
  const tiles = Array.from({ length: 3 }, (_, row) =>
    Array.from({ length: 4 }, (_, col) => {
      const lit = (row === 1 && col === 1) || (row === 1 && col === 2) || (row === 2 && col === 1);
      return { row, col, lit };
    }),
  ).flat();

  return (
    <svg viewBox="0 0 320 152" className="h-full w-full" aria-hidden="true">
      {tiles.map((tile) => (
        <rect
          key={`${tile.row}-${tile.col}`}
          x={34 + tile.col * 26}
          y={30 + tile.row * 26}
          width="23"
          height="23"
          rx="3"
          fill={tile.lit ? "var(--color-signal)" : "var(--color-surface)"}
          fillOpacity={tile.lit ? 0.2 : 0.8}
          stroke={tile.lit ? "var(--color-spectral)" : "var(--color-line-strong)"}
          strokeOpacity={tile.lit ? 0.85 : 0.4}
          className={tile.lit ? "pulse-soft" : undefined}
          style={tile.lit ? { animationDelay: `${(tile.col + tile.row) * 0.35}s` } : undefined}
        />
      ))}
      <path d="M142 66 H176" stroke="var(--color-signal)" strokeOpacity="0.7" className="trace-flow" fill="none" />

      {[
        ["182,54", "222,38"],
        ["182,54", "222,70"],
        ["222,38", "264,54"],
        ["222,70", "264,54"],
        ["222,38", "222,70"],
        ["264,54", "288,30"],
        ["264,54", "288,78"],
      ].map(([from, to], index) => {
        const [x1, y1] = from.split(",").map(Number);
        const [x2, y2] = to.split(",").map(Number);
        return (
          <line
            key={index}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={index < 4 ? "var(--color-aurora)" : "var(--color-line-strong)"}
            strokeOpacity={index < 4 ? 0.7 : 0.4}
            strokeDasharray="3 4"
            className={index < 4 ? "trace-slow" : undefined}
            style={index < 4 ? { animationDelay: `${index * -0.5}s` } : undefined}
          />
        );
      })}
      {[
        { x: 182, y: 54, r: 6, active: true },
        { x: 222, y: 38, r: 5, active: true },
        { x: 222, y: 70, r: 5, active: false },
        { x: 264, y: 54, r: 6, active: true },
        { x: 288, y: 30, r: 3.5, active: false },
        { x: 288, y: 78, r: 3.5, active: false },
      ].map((node, index) => (
        <g key={index}>
          {node.active ? (
            <circle className="node-ping" cx={node.x} cy={node.y} r={node.r + 5} fill="none" stroke="var(--color-aurora)" strokeOpacity="0.5" style={{ animationDelay: `${index * 0.4}s` }} />
          ) : null}
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="var(--color-canvas-alt)"
            stroke={node.active ? "var(--color-aurora)" : "var(--color-line-strong)"}
            strokeOpacity={node.active ? 0.9 : 0.6}
          />
        </g>
      ))}
      <path d="M222 96 C232 108 254 110 268 96" fill="none" stroke="var(--color-signal)" strokeOpacity="0.55" strokeWidth="1.4" />
      <circle cx="245" cy="107" r="2.5" fill="var(--color-signal)" className="pulse-soft" />
    </svg>
  );
}

const schematics = [SurfaceSchematic, TransactionSchematic, InferenceSchematic];

/**
 * Replaces the old three identical icon cards with an editorial list: copy on
 * the left, a small animated instrument on the right. Each schematic is plain
 * SVG/CSS, so it stays complete without JavaScript and freezes under reduced
 * motion.
 */
export function CapabilitySpectrum() {
  return (
    <ol className="mt-12 border-t border-line">
      {capabilities.map((item, index) => {
        const Icon = item.icon;
        const Schematic = schematics[index] ?? SurfaceSchematic;
        return (
          <li
            key={item.title}
            className="group grid gap-5 border-b border-line py-8 md:grid-cols-[3rem_minmax(0,1fr)_20rem] md:items-center md:gap-8 lg:grid-cols-[4rem_minmax(0,1fr)_24rem]"
          >
            <span className="label text-signal">0{index + 1}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-canvas-alt text-signal transition-colors duration-300 group-hover:border-signal/50">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-muted">
                {item.body}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.items.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div
              role="img"
              aria-label={item.label}
              className="relative h-[9.5rem] overflow-hidden rounded-[var(--radius-control)] border border-line bg-canvas-alt/80"
            >
              <div
                aria-hidden="true"
                className="grid-field pointer-events-none absolute inset-0 opacity-30"
              />
              <div
                aria-hidden="true"
                className="scan-beam bg-gradient-to-r from-transparent via-signal/20 to-transparent"
                style={{ animationDelay: `${index * 0.8}s` }}
              />
              <div className="absolute inset-0">
                <Schematic />
              </div>
              <p className="absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {item.caption}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
