import { cx } from "@/lib/utils";

/** Round to 3 decimals so SSR and the browser serialize identical SVG coordinates. */
const r3 = (value: number) => Math.round(value * 1000) / 1000;

const ticks = Array.from({ length: 72 }, (_, index) => {
  const angle = (index * 360) / 72;
  const major = index % 6 === 0;
  const inner = major ? 276 : 287;
  const outer = 298;
  const rad = (angle * Math.PI) / 180;
  return {
    key: index,
    x1: r3(360 + Math.cos(rad) * inner),
    y1: r3(360 + Math.sin(rad) * inner),
    x2: r3(360 + Math.cos(rad) * outer),
    y2: r3(360 + Math.sin(rad) * outer),
    major,
  };
});

const orbitNodes = [
  { cx: 604, cy: 264, r: 5, fill: "var(--color-signal)" },
  { cx: 128, cy: 430, r: 3.5, fill: "var(--color-aurora)" },
  { cx: 388, cy: 96, r: 3, fill: "var(--color-spectral)" },
  { cx: 268, cy: 646, r: 4, fill: "var(--color-signal)" },
  { cx: 648, cy: 470, r: 2.5, fill: "var(--color-ink-2)" },
];

/**
 * The Signal Lens: the site's identity object, drawn as static SVG.
 *
 * It is intentionally decorative and fully available without JS, WebGL or
 * animation. The 3D enhancement mounts over it only when it is safe to do so.
 */
export function SignalLens({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 720"
      role="img"
      aria-label="Signal Lens — a schematic aperture instrument made of concentric rings, orbital nodes and a central lens"
      className={cx("h-auto w-full", className)}
    >
      <defs>
        <radialGradient id="sl-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.16" />
          <stop offset="52%" stopColor="var(--color-signal)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sl-core" cx="42%" cy="36%" r="68%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.95" />
          <stop offset="34%" stopColor="var(--color-signal)" stopOpacity="0.75" />
          <stop offset="72%" stopColor="var(--color-signal-deep)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--color-signal-core)" stopOpacity="0.1" />
        </radialGradient>
        <linearGradient id="sl-ring-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.75" />
          <stop offset="46%" stopColor="var(--color-signal)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--color-aurora)" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="sl-ring-b" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-spectral)" stopOpacity="0.5" />
          <stop offset="50%" stopColor="var(--color-spectral)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="sl-plane" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.16" />
          <stop offset="55%" stopColor="var(--color-signal)" stopOpacity="0.03" />
          <stop offset="100%" stopColor="var(--color-aurora)" stopOpacity="0.14" />
        </linearGradient>
        <clipPath id="sl-lens-clip">
          <path d="M360 214 L506 360 L360 506 L214 360 Z" />
        </clipPath>
        <filter id="sl-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* ambient field */}
      <circle cx="360" cy="360" r="330" fill="url(#sl-glow)" />

      {/* outer graduations */}
      <g stroke="var(--color-ink-2)" strokeOpacity="0.34" strokeWidth="1">
        {ticks.map((tick) => (
          <line
            key={tick.key}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            strokeOpacity={tick.major ? 0.5 : 0.18}
          />
        ))}
      </g>
      <circle
        cx="360"
        cy="360"
        r="298"
        fill="none"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.5"
      />
      <circle
        cx="360"
        cy="360"
        r="236"
        fill="none"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.26"
        strokeDasharray="1 7"
      />

      {/* orbital planes */}
      <g fill="none">
        <ellipse
          cx="360"
          cy="360"
          rx="286"
          ry="104"
          stroke="url(#sl-ring-a)"
          strokeWidth="1.25"
          transform="rotate(-18 360 360)"
        />
        <ellipse
          cx="360"
          cy="360"
          rx="286"
          ry="104"
          stroke="url(#sl-ring-b)"
          strokeWidth="1"
          transform="rotate(26 360 360)"
          strokeDasharray="2 9"
        />
        <ellipse
          cx="360"
          cy="360"
          rx="252"
          ry="86"
          stroke="url(#sl-ring-a)"
          strokeWidth="0.9"
          transform="rotate(74 360 360)"
          strokeOpacity="0.5"
        />
      </g>

      {/* axis crosshairs */}
      <g stroke="var(--color-ink-2)" strokeOpacity="0.22">
        <line x1="360" y1="24" x2="360" y2="112" />
        <line x1="360" y1="608" x2="360" y2="696" />
        <line x1="24" y1="360" x2="112" y2="360" />
        <line x1="608" y1="360" x2="696" y2="360" />
      </g>

      {/* lens body */}
      <g>
        <path
          d="M360 214 L506 360 L360 506 L214 360 Z"
          fill="url(#sl-plane)"
          stroke="var(--color-signal)"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <path
          d="M360 246 L474 360 L360 474 L246 360 Z"
          fill="none"
          stroke="var(--color-signal)"
          strokeOpacity="0.24"
          strokeWidth="0.8"
          strokeDasharray="3 6"
        />
        <g clipPath="url(#sl-lens-clip)" stroke="var(--color-signal)" strokeOpacity="0.14">
          {Array.from({ length: 15 }, (_, index) => (
            <line
              key={`h-${index}`}
              x1="214"
              y1={234 + index * 18}
              x2="506"
              y2={234 + index * 18}
            />
          ))}
          {Array.from({ length: 15 }, (_, index) => (
            <line
              key={`v-${index}`}
              x1={234 + index * 18}
              y1="214"
              x2={234 + index * 18}
              y2="506"
            />
          ))}
        </g>

        {/* refraction core */}
        <circle
          cx="360"
          cy="360"
          r="86"
          fill="var(--color-signal)"
          opacity="0.18"
          filter="url(#sl-soft)"
        />
        <circle cx="360" cy="360" r="58" fill="url(#sl-core)" />
        <circle
          cx="360"
          cy="360"
          r="58"
          fill="none"
          stroke="var(--color-ink)"
          strokeOpacity="0.5"
        />
        <circle
          cx="360"
          cy="360"
          r="34"
          fill="none"
          stroke="var(--color-signal-ink)"
          strokeOpacity="0.4"
          strokeWidth="6"
        />
        <circle cx="344" cy="342" r="12" fill="var(--color-signal-highlight)" opacity="0.7" />
        <path
          d="M360 302 L360 418 M302 360 L418 360"
          stroke="var(--color-signal-ink)"
          strokeOpacity="0.22"
        />

        {/* aperture blades */}
        <g stroke="var(--color-signal)" strokeOpacity="0.35" fill="none">
          <path d="M330 330 L390 330 L360 390 Z" />
          <path d="M390 330 L390 390 L330 390 Z" strokeOpacity="0.18" />
        </g>
      </g>

      {/* orbital nodes */}
      <g>
        {orbitNodes.map((node, index) => (
          <g key={index}>
            <circle cx={node.cx} cy={node.cy} r={node.r + 6} fill={node.fill} opacity="0.14" />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
          </g>
        ))}
        <line
          x1="388"
          y1="96"
          x2="360"
          y2="302"
          stroke="var(--color-spectral)"
          strokeOpacity="0.28"
          strokeDasharray="2 5"
        />
        <line
          x1="604"
          y1="264"
          x2="406"
          y2="318"
          stroke="var(--color-signal)"
          strokeOpacity="0.22"
          strokeDasharray="2 5"
        />
        <line
          x1="128"
          y1="430"
          x2="304"
          y2="382"
          stroke="var(--color-aurora)"
          strokeOpacity="0.22"
          strokeDasharray="2 5"
        />
      </g>

      {/* annotations */}
      <g
        fill="var(--color-muted)"
        fontFamily="var(--font-mono), monospace"
        fontSize="9.5"
        letterSpacing="2.2"
      >
        <text x="24" y="42">SIGNAL LENS</text>
        <text x="596" y="42">01 / 04</text>
        <text x="524" y="352">FOCUS</text>
        <line x1="486" y1="356" x2="514" y2="356" stroke="var(--color-line-strong)" />
      </g>
    </svg>
  );
}
