import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";
import { profile } from "@/content/profile";

/* ------------------------------------------------------------------ */
/* Toolkit board                                                       */
/* ------------------------------------------------------------------ */

function ToolkitSchematic({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 160 64" className="h-full w-full" aria-hidden="true">
        <path d="M38 18 L24 32 L38 46" fill="none" stroke="var(--color-signal)" strokeWidth="1.6" strokeOpacity="0.8" />
        <path d="M122 18 L136 32 L122 46" fill="none" stroke="var(--color-signal)" strokeWidth="1.6" strokeOpacity="0.8" />
        {[57, 68, 79].map((y, i) => (
          <rect key={y} x="52" y={y - 30} width={i === 1 ? 44 : 32 + i * 6} height="3" rx="1.5" fill="var(--color-muted)" opacity={i === 1 ? 0.75 : 0.35} className={i === 1 ? "pulse-soft" : undefined} />
        ))}
        <rect className="glyph-blink" x="108" y="44" width="2.5" height="11" fill="var(--color-signal)" />
        <rect x="52" y="48" width="48" height="3" rx="1.5" fill="var(--color-muted)" opacity="0.3" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 160 64" className="h-full w-full" aria-hidden="true">
        <ellipse cx="34" cy="20" rx="18" ry="6" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeOpacity="0.7" />
        <path d="M16 20 V46 A18 6 0 0 0 52 46 V20" fill="var(--color-surface)" fillOpacity="0.6" stroke="var(--color-line-strong)" strokeOpacity="0.7" />
        <path d="M16 33 A18 6 0 0 0 52 33" fill="none" stroke="var(--color-line-strong)" strokeOpacity="0.45" strokeDasharray="2 4" />
        <path d="M52 34 H72" stroke="var(--color-signal)" strokeOpacity="0.7" fill="none" className="trace-flow" />
        {[18, 32, 46].map((y, i) => (
          <g key={y}>
            <rect x="78" y={y} width="68" height="10" rx="3" fill={i === 1 ? "var(--color-signal)" : "var(--color-surface)"} fillOpacity={i === 1 ? 0.16 : 0.85} stroke={i === 1 ? "var(--color-signal)" : "var(--color-line-strong)"} strokeOpacity={i === 1 ? 0.7 : 0.45} />
            <rect x="86" y={y + 4} width={i === 1 ? 38 : 26} height="2.5" rx="1.25" fill={i === 1 ? "var(--color-signal)" : "var(--color-muted)"} opacity={i === 1 ? 0.85 : 0.5} />
          </g>
        ))}
        <circle className="node-ping" cx="112" cy="37" r="4" fill="none" stroke="var(--color-signal)" strokeOpacity="0.6" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <div className="relative h-full w-full">
        <span aria-hidden="true" className="scan-beam bg-gradient-to-r from-transparent via-signal/25 to-transparent" />
        <svg viewBox="0 0 160 64" className="relative h-full w-full" aria-hidden="true">
          <rect x="22" y="10" width="116" height="44" rx="5" fill="var(--color-canvas-alt)" stroke="var(--color-line-strong)" strokeOpacity="0.6" />
          <line x1="22" y1="21" x2="138" y2="21" stroke="var(--color-line-strong)" strokeOpacity="0.5" />
          {[30, 35, 40].map((cx, i) => (
            <circle key={cx} cx={cx} cy="15.5" r="1.7" fill={i === 0 ? "var(--color-signal)" : "var(--color-line-strong)"} />
          ))}
          {[29, 37, 45].map((y, i) => (
            <rect key={y} x="30" y={y} width={i === 0 ? 40 : 26 - i * 4} height="3" rx="1.5" fill="var(--color-muted)" opacity="0.4" />
          ))}
          <rect x="88" y="27" width="38" height="18" rx="5" fill="var(--color-signal)" fillOpacity="0.16" stroke="var(--color-signal)" strokeOpacity="0.7" />
          <circle className="node-ping" cx="107" cy="36" r="12" fill="none" stroke="var(--color-signal)" strokeOpacity="0.45" />
          <path d="M101 36 H113 M107 30 V42" stroke="var(--color-signal)" strokeOpacity="0.7" />
        </svg>
      </div>
    );
  }
  return (
    <svg viewBox="0 0 160 64" className="h-full w-full" aria-hidden="true">
      {[
        [28, 20, 58, 42],
        [28, 20, 76, 16],
        [58, 42, 76, 16],
        [76, 16, 104, 30],
        [58, 42, 104, 30],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i < 3 ? "var(--color-aurora)" : "var(--color-line-strong)"} strokeOpacity={i < 3 ? 0.65 : 0.45} strokeDasharray="3 4" className={i < 3 ? "trace-slow" : undefined} style={i < 3 ? { animationDelay: `${i * -0.5}s` } : undefined} />
      ))}
      {(
        [
          [28, 20, 4.5, false],
          [58, 42, 4.5, true],
          [76, 16, 4.5, true],
          [104, 30, 5, false],
        ] as const
      ).map(([cx, cy, r, lit], i) => (
        <g key={i}>
          {lit ? <circle className="node-ping" cx={cx} cy={cy} r={r + 4} fill="none" stroke="var(--color-aurora)" strokeOpacity="0.5" /> : null}
          <circle cx={cx} cy={cy} r={r} fill="var(--color-canvas-alt)" stroke={lit ? "var(--color-aurora)" : "var(--color-line-strong)"} strokeOpacity="0.9" />
        </g>
      ))}
      <path d="M126 16 L146 26 V38 C146 46 136 50 126 52 C116 50 106 46 106 38 V26 Z" fill="var(--color-signal)" fillOpacity="0.14" stroke="var(--color-signal)" strokeOpacity="0.8" />
      <path d="M119 34 L124 39 L134 28" fill="none" stroke="var(--color-signal)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Toolkit: four lanes with a tiny animated schematic each (code cursor, data
 * rows, scanning interface, tether to a checked boundary) instead of four
 * identical cards. Server-rendered and readable with motion off.
 */
export function ToolkitBoard({
  groups,
}: {
  groups: { title: string; items: string[] }[];
}) {
  return (
    <ul className="mt-10 border-y border-line">
      {groups.map((group, index) => (
        <li
          key={group.title}
          className="group grid gap-4 border-b border-line py-7 last:border-b-0 md:grid-cols-[2.5rem_minmax(0,1fr)_10rem] md:items-center md:gap-8"
        >
          <span className="label text-signal">0{index + 1}</span>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-medium tracking-tight text-ink">
              {group.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            aria-hidden="true"
            className="relative h-16 overflow-hidden rounded-[var(--radius-control)] border border-line bg-canvas-alt/70 transition-colors duration-300 group-hover:border-line-strong"
          >
            <ToolkitSchematic index={index} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Operating loop                                                      */
/* ------------------------------------------------------------------ */

const loopNodes = [
  { cx: 210, cy: 60, n: "01", label: "RELIABILITY", accent: "var(--color-signal)" },
  { cx: 340, cy: 285, n: "02", label: "LEGIBILITY", accent: "var(--color-spectral)" },
  { cx: 80, cy: 285, n: "03", label: "CONTRIBUTION", accent: "var(--color-aurora)" },
];

/**
 * The three recurring themes drawn as an actual loop: an orbiting trace passes
 * through reliability, legibility and contribution in turn. Copy sits beside
 * the instrument instead of inside three equal boxes.
 */
export function OperatingLoop({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
      <div className="relative mx-auto w-full max-w-[24rem]">
        <svg
          viewBox="0 0 420 420"
          role="img"
          aria-label="Animated operating loop: a signal travels around a ring through reliability, legibility and contribution"
          className="h-auto w-full"
        >
          <circle cx="210" cy="210" r="182" fill="none" stroke="var(--color-line)" strokeDasharray="1 9" />
          <circle cx="210" cy="210" r="150" fill="none" stroke="var(--color-line)" />
          <circle cx="210" cy="210" r="118" fill="none" stroke="var(--color-line)" strokeOpacity="0.5" strokeDasharray="3 7" />

          <g className="orbit-spin">
            <circle cx="210" cy="60" r="14" fill="var(--color-signal)" opacity="0.14" />
            <circle cx="210" cy="60" r="5" fill="var(--color-signal)" />
          </g>
          <g className="orbit-spin-reverse">
            <circle cx="210" cy="360" r="3.5" fill="var(--color-aurora)" />
          </g>

          {loopNodes.map((node) => (
            <g key={node.n}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="30"
                fill="var(--color-canvas)"
                stroke={node.accent}
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              <circle
                className="node-ping"
                cx={node.cx}
                cy={node.cy}
                r="30"
                fill="none"
                stroke={node.accent}
                strokeOpacity="0.35"
              />
              <text
                x={node.cx}
                y={node.cy + 4}
                textAnchor="middle"
                fill={node.accent}
                fontSize="12"
                fontFamily="var(--font-mono), monospace"
                letterSpacing="1.6"
              >
                {node.n}
              </text>
              <text
                x={node.cx}
                y={node.cy > 210 ? node.cy + 52 : node.cy - 42}
                textAnchor="middle"
                fill="var(--color-muted)"
                fontSize="9.5"
                fontFamily="var(--font-mono), monospace"
                letterSpacing="1.8"
              >
                {node.label}
              </text>
            </g>
          ))}

          <text
            x="210"
            y="204"
            textAnchor="middle"
            fill="var(--color-ink-2)"
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
            letterSpacing="2"
          >
            RECURRING
          </text>
          <text
            x="210"
            y="222"
            textAnchor="middle"
            fill="var(--color-muted)"
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
            letterSpacing="2"
          >
            THEMES
          </text>
        </svg>
      </div>

      <ol className="space-y-6">
        {items.map((item, index) => {
          const node = loopNodes[index];
          return (
            <li key={item.title} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
              <p className="label flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: node?.accent }}
                />
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Academic path                                                       */
/* ------------------------------------------------------------------ */

export function AcademicPath() {
  return (
    <div className="panel relative overflow-hidden p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <GraduationCap className="size-5 text-signal" aria-hidden="true" />
        <span className="label">Academic record</span>
      </div>
      <h2 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink">
        {profile.degree}
      </h2>
      <p className="mt-2 text-sm text-ink-2">
        {profile.university} · {profile.studyPeriod}
      </p>

      <div className="mt-7 grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-end sm:gap-8">
        <div>
          <p className="label">CGPA</p>
          <p className="mt-1.5 font-display text-5xl font-medium tracking-tight text-signal">
            {profile.cgpa}
          </p>
          <p className="mt-1 text-[11px] text-muted">{profile.cgpaAsOf}</p>
        </div>

        <svg
          viewBox="0 0 360 104"
          role="img"
          aria-label="Programme timeline from August 2024 to expected graduation May 2028, currently around December 2026"
          className="h-auto w-full"
        >
          <line x1="20" y1="58" x2="340" y2="58" stroke="var(--color-line)" strokeDasharray="2 5" />
          <line x1="20" y1="58" x2="220" y2="58" stroke="var(--color-signal)" strokeOpacity="0.7" />
          <line x1="20" y1="58" x2="220" y2="58" stroke="var(--color-signal)" strokeOpacity="0.8" className="trace-flow" />
          {[
            { x: 20, label: "2024", sub: "start", accent: "var(--color-muted)" },
            { x: 220, label: "DEC 2026", sub: "CGPA 8.83", accent: "var(--color-signal)" },
            { x: 340, label: "2028", sub: "expected", accent: "var(--color-aurora)" },
          ].map((point) => (
            <g key={point.label}>
              <line x1={point.x} y1="46" x2={point.x} y2="70" stroke={point.accent} strokeOpacity="0.6" />
              {point.accent === "var(--color-signal)" ? (
                <>
                  <circle className="pulse-soft" cx={point.x} cy="58" r="14" fill="none" stroke={point.accent} strokeOpacity="0.35" />
                  <circle className="node-ping" cx={point.x} cy="58" r="14" fill="none" stroke={point.accent} strokeOpacity="0.45" />
                </>
              ) : null}
              <circle cx={point.x} cy="58" r={point.accent === "var(--color-signal)" ? 6 : 4} fill="var(--color-canvas-alt)" stroke={point.accent} strokeWidth="1.5" />
              <text x={point.x} y="32" textAnchor="middle" fill={point.accent === "var(--color-muted)" ? "var(--color-muted)" : point.accent} fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
                {point.label}
              </text>
              <text x={point.x} y="86" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.1">
                {point.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
        <div className="bg-canvas-alt p-4">
          <dt className="label">Graduating</dt>
          <dd className="mt-1.5 font-display text-2xl font-medium tracking-tight text-ink">
            2028
          </dd>
          <dd className="mt-1 text-[11px] text-muted">Expected · {profile.cohort}</dd>
        </div>
        <div className="bg-canvas-alt p-4">
          <dt className="label">Programme</dt>
          <dd className="mt-1.5 font-display text-2xl font-medium tracking-tight text-ink">
            B.Tech CSE
          </dd>
          <dd className="mt-1 text-[11px] text-muted">Core · {profile.university}</dd>
        </div>
      </dl>

      <p className="mt-5 text-xs leading-relaxed text-muted">
        Coursework includes Data Structures & Algorithms, DBMS, Computer
        Networks, Operating Systems, Cloud Computing, Applied Linear Algebra and
        Probability & Statistics.
      </p>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <MapPin className="size-3.5" aria-hidden="true" />
        {profile.location}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* This site pipeline                                                  */
/* ------------------------------------------------------------------ */

export function SitePipeline() {
  return (
    <div className="panel relative overflow-hidden p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-canvas-alt font-mono text-[10px] text-signal">
          &lt;/&gt;
        </span>
        <span className="label">This site</span>
      </div>
      <h2 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink">
        Systems in Motion, built as a small system.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        The portfolio itself is part of the argument. It is a Next.js App Router
        application with strict TypeScript, self-hosted variable fonts, and
        hand-authored SVG schematics instead of staged product screenshots.
      </p>

      <div
        role="img"
        aria-label="Static-first rendering pipeline: a server-rendered SVG is enhanced by GSAP reveals, and the WebGL layer mounts only when idle and allowed; reduced motion or missing WebGL stays on the SVG"
        className="relative mt-6 overflow-hidden rounded-[var(--radius-control)] border border-line bg-canvas-alt/70"
      >
        <div aria-hidden="true" className="grid-field pointer-events-none absolute inset-0 opacity-25" />
        <svg viewBox="0 0 360 136" className="relative h-auto w-full" aria-hidden="true">
          <g>
            <rect x="10" y="18" width="94" height="38" rx="7" fill="var(--color-surface)" stroke="var(--color-signal)" strokeOpacity="0.6" />
            <text x="57" y="35" textAnchor="middle" fill="var(--color-signal)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">STATIC SVG</text>
            <text x="57" y="46" textAnchor="middle" fill="var(--color-muted)" fontSize="6" fontFamily="monospace" letterSpacing="1">server first</text>
          </g>
          <path d="M104 37 H128" stroke="var(--color-signal)" strokeOpacity="0.6" className="trace-flow" fill="none" />
          <path d="M128 31 L136 37 L128 43" stroke="var(--color-signal)" strokeOpacity="0.7" fill="none" />

          <g>
            <rect x="140" y="18" width="96" height="38" rx="7" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeOpacity="0.7" />
            <text x="188" y="35" textAnchor="middle" fill="var(--color-ink-2)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">GSAP + LENIS</text>
            <text x="188" y="46" textAnchor="middle" fill="var(--color-muted)" fontSize="6" fontFamily="monospace" letterSpacing="1">scoped reveals</text>
          </g>
          <path d="M236 37 H260" stroke="var(--color-aurora)" strokeOpacity="0.6" className="trace-slow" fill="none" />
          <path d="M260 31 L268 37 L260 43" stroke="var(--color-aurora)" strokeOpacity="0.7" fill="none" />

          <g>
            <rect x="272" y="18" width="78" height="38" rx="7" fill="var(--color-surface)" stroke="var(--color-aurora)" strokeOpacity="0.55" strokeDasharray="3 3" />
            <text x="311" y="35" textAnchor="middle" fill="var(--color-aurora)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">R3F LAYER</text>
            <text x="311" y="46" textAnchor="middle" fill="var(--color-muted)" fontSize="6" fontFamily="monospace" letterSpacing="1">idle · optional</text>
          </g>

          <path d="M188 56 V84 H40 V76" fill="none" stroke="var(--color-signal)" strokeOpacity="0.45" strokeDasharray="2 5" />
          <circle className="pulse-soft" cx="188" cy="84" r="3" fill="var(--color-signal)" />
          <g>
            <rect x="24" y="92" width="312" height="30" rx="7" fill="var(--color-canvas-alt)" stroke="var(--color-line-strong)" strokeOpacity="0.55" />
            <circle className="pulse-soft" cx="42" cy="107" r="3" fill="var(--color-signal)" />
            <text x="54" y="110" fill="var(--color-ink-2)" fontSize="7.5" fontFamily="monospace" letterSpacing="1.2">
              REDUCED MOTION / NO WEBGL → STAYS ON THE SVG
            </text>
          </g>
        </svg>
      </div>

      <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-ink-2">
        {[
          "GSAP + ScrollTrigger for reveal and scrub work, scoped and cleaned up per component.",
          "One Lenis instance driven by GSAP’s ticker, enabled only for fine pointers with motion allowed.",
          "An SVG Signal Lens renders first; a React Three Fiber layer mounts only after idle, with WebGL available, and never blocks content.",
          "Every continuous or scroll-linked motion has a reduced-motion path, and the interactive schematics are keyboard operable.",
        ].map((line) => (
          <li key={line} className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
            />
            {line}
          </li>
        ))}
      </ul>
      <Link
        href="/lab"
        className="link-underline mt-6 inline-flex text-sm font-medium text-signal"
      >
        Try the Lab demos
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
