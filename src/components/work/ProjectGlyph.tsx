import type { Accent, Motif } from "@/content/types";
import { cx } from "@/lib/utils";

const accentVar: Record<Accent, string> = {
  signal: "#75F5CF",
  warm: "#F4C389",
  aurora: "#9E9CFF",
  spectral: "#5FB6F5",
};

/**
 * Schematic project artwork. These are deliberately diagrams, not fake
 * screenshots: each one illustrates the project's interaction model.
 */
export function ProjectGlyph({
  motif,
  accent,
  slug,
  className,
}: {
  motif: Motif;
  accent: Accent;
  slug: string;
  className?: string;
}) {
  const color = accentVar[accent];
  const id = `pg-${slug}`;

  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={`${motif} diagram`}
      className={cx("h-full w-full", className)}
    >
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.16" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="200" fill={`url(#${id}-glow)`} />
      <g
        stroke="#536173"
        strokeOpacity="0.32"
        strokeWidth="0.6"
        fill="none"
      >
        <path d="M0 40 H320 M0 80 H320 M0 120 H320 M0 160 H320" />
        <path d="M40 0 V200 M80 0 V200 M120 0 V200 M160 0 V200 M200 0 V200 M240 0 V200 M280 0 V200" />
      </g>

      {motif === "pipeline" && (
        <g>
          {[28, 88, 148, 208, 268].map((x, index) => (
            <g key={x}>
              <rect
                x={x - 18}
                y={index === 2 ? 76 : 82}
                width="36"
                height={index === 2 ? 48 : 36}
                rx="6"
                fill={index === 2 ? color : "#10151D"}
                fillOpacity={index === 2 ? 0.16 : 0.85}
                stroke={index === 2 ? color : "#536173"}
                strokeOpacity={index === 2 ? 0.8 : 0.5}
              />
              <path
                d={`M${x - 7} ${index === 2 ? 96 : 94} h14 M${x - 7} ${index === 2 ? 104 : 102} h9`}
                stroke={index === 2 ? color : "#8F9BAD"}
                strokeWidth="1.2"
              />
              {index < 4 && (
                <path
                  d={`M${x + 19} 100 H${x + 41}`}
                  stroke={color}
                  strokeOpacity="0.5"
                  strokeDasharray="2 4"
                />
              )}
            </g>
          ))}
          <circle cx="148" cy="60" r="2.5" fill={color} />
          <text
            x="148"
            y="52"
            textAnchor="middle"
            fill="#8F9BAD"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1.4"
          >
            STAGE 03
          </text>
        </g>
      )}

      {motif === "state" && (
        <g>
          <path
            d="M96 66 H224 A34 34 0 0 1 224 134 H96 A34 34 0 0 1 96 66 Z"
            fill="none"
            stroke="#536173"
            strokeOpacity="0.5"
          />
          <path
            d="M224 78 L214 70 M224 78 L214 86"
            stroke={color}
            strokeWidth="1.4"
            fill="none"
          />
          {[
            { x: 96, y: 100, label: "AWAIT" },
            { x: 160, y: 100, label: "VERIFY" },
            { x: 224, y: 100, label: "APPLY" },
          ].map((node, index) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r="24"
                fill="#0B0E13"
                stroke={index === 2 ? color : "#536173"}
                strokeOpacity={index === 2 ? 0.9 : 0.55}
              />
              {index === 2 && (
                <circle cx={node.x} cy={node.y} r="30" fill="none" stroke={color} strokeOpacity="0.2" />
              )}
              <text
                x={node.x}
                y={node.y + 2.5}
                textAnchor="middle"
                fill={index === 2 ? color : "#B4BECF"}
                fontSize="7"
                fontFamily="monospace"
                letterSpacing="1"
              >
                {node.label}
              </text>
            </g>
          ))}
          <path d="M120 100 H136 M184 100 H200" stroke="#75F5CF" strokeOpacity="0.4" strokeDasharray="2 4" />
          <text x="28" y="178" fill="#8F9BAD" fontSize="7" fontFamily="monospace" letterSpacing="1.4">
            IDEMPOTENT REPLAY
          </text>
        </g>
      )}

      {motif === "graph" && (
        <g>
          {[
            ["60,100", "140,60"],
            ["60,100", "140,140"],
            ["140,60", "224,100"],
            ["140,140", "224,100"],
            ["224,100", "278,62"],
            ["224,100", "278,142"],
            ["140,60", "140,140"],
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
                stroke={index === 2 ? color : "#536173"}
                strokeOpacity={index === 2 ? 0.8 : 0.4}
                strokeDasharray={index === 6 ? "2 4" : undefined}
              />
            );
          })}
          {[
            { x: 60, y: 100, r: 10, label: "ROOT" },
            { x: 140, y: 60, r: 8 },
            { x: 140, y: 140, r: 8 },
            { x: 224, y: 100, r: 11, label: "VISITED" },
            { x: 278, y: 62, r: 6 },
            { x: 278, y: 142, r: 6 },
          ].map((node, index) => (
            <g key={index}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r + 5}
                fill={color}
                opacity={index === 3 ? 0.14 : 0.06}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill="#0B0E13"
                stroke={index === 3 ? color : "#8F9BAD"}
                strokeOpacity={index === 3 ? 1 : 0.6}
              />
              {node.label && (
                <text
                  x={node.x}
                  y={node.y + node.r + 14}
                  textAnchor="middle"
                  fill="#8F9BAD"
                  fontSize="6.5"
                  fontFamily="monospace"
                  letterSpacing="1.2"
                >
                  {node.label}
                </text>
              )}
            </g>
          ))}
        </g>
      )}

      {motif === "compare" && (
        <g>
          <rect x="30" y="40" width="120" height="120" rx="8" fill="#0B0E13" stroke="#536173" strokeOpacity="0.5" />
          <rect x="170" y="40" width="120" height="120" rx="8" fill={`url(#${id}-fade)`} stroke={color} strokeOpacity="0.55" />
          <line x1="160" y1="30" x2="160" y2="170" stroke="#536173" strokeDasharray="3 5" />
          {[62, 84, 106, 128].map((y, index) => (
            <g key={y}>
              <rect x="44" y={y} width={index === 0 ? 58 : 86 - index * 8} height="4" rx="2" fill="#8F9BAD" opacity="0.5" />
              <rect x="184" y={y} width={index === 0 ? 74 : 92 - index * 6} height="4" rx="2" fill={color} opacity={0.7 - index * 0.1} />
            </g>
          ))}
          <text x="30" y="32" fill="#8F9BAD" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">BEFORE</text>
          <text x="254" y="32" fill={color} fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">AFTER</text>
        </g>
      )}

      {motif === "tiles" && (
        <g>
          {Array.from({ length: 4 }, (_, row) =>
            Array.from({ length: 6 }, (_, col) => {
              const highlighted = (row === 1 && col === 2) || (row === 1 && col === 3) || (row === 2 && col === 2);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={44 + col * 40}
                  y={28 + row * 40}
                  width="34"
                  height="34"
                  rx="3"
                  fill={highlighted ? color : "#10151D"}
                  fillOpacity={highlighted ? 0.14 : 0.8}
                  stroke={highlighted ? color : "#536173"}
                  strokeOpacity={highlighted ? 0.7 : 0.3}
                />
              );
            }),
          )}
          <path d="M124 100 H160 M160 60 V140" stroke={color} strokeOpacity="0.5" strokeDasharray="2 4" />
          <text x="44" y="188" fill="#8F9BAD" fontSize="7" fontFamily="monospace" letterSpacing="1.4">
            OVERLAP → GAUSSIAN STITCH
          </text>
        </g>
      )}

      {motif === "relay" && (
        <g>
          <circle cx="64" cy="100" r="9" fill={color} opacity="0.9" />
          {[1, 2, 3].map((ring) => (
            <path
              key={ring}
              d={`M${74 + ring * 16} ${100 - ring * 22} A ${ring * 28} ${ring * 28} 0 0 1 ${74 + ring * 16} ${100 + ring * 22}`}
              fill="none"
              stroke={color}
              strokeOpacity={0.5 - ring * 0.1}
            />
          ))}
          {[
            { x: 236, y: 54 },
            { x: 262, y: 100 },
            { x: 236, y: 146 },
          ].map((node, index) => (
            <g key={index}>
              <line x1="64" y1="100" x2={node.x} y2={node.y} stroke="#536173" strokeOpacity="0.4" strokeDasharray="2 5" />
              <rect
                x={node.x - 10}
                y={node.y - 10}
                width="20"
                height="20"
                rx="4"
                fill="#0B0E13"
                stroke="#8F9BAD"
                strokeOpacity="0.6"
              />
              <circle cx={node.x} cy={node.y} r="2.5" fill={color} />
            </g>
          ))}
          <text x="196" y="180" fill="#8F9BAD" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">WS RELAY</text>
        </g>
      )}

      {motif === "ledger" && (
        <g>
          {[54, 76, 98, 120, 142].map((y, index) => (
            <g key={y}>
              <rect x="40" y={y} width={index === 0 ? 62 : 94 - index * 6} height="4" rx="2" fill="#8F9BAD" opacity={0.5 - index * 0.06} />
              <rect x="224" y={y} width="56" height="4" rx="2" fill={index === 4 ? color : "#B4BECF"} opacity={index === 4 ? 0.9 : 0.35} />
            </g>
          ))}
          <line x1="40" y1="134" x2="280" y2="134" stroke="#536173" strokeOpacity="0.5" />
          <rect x="40" y="156" width="240" height="6" rx="3" fill="#10151D" stroke="#536173" strokeOpacity="0.4" />
          <rect x="40" y="156" width="152" height="6" rx="3" fill={color} opacity="0.75" />
          <text x="40" y="180" fill="#8F9BAD" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">ALLOCATED</text>
          <text x="280" y="180" textAnchor="end" fill={color} fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">BALANCE</text>
        </g>
      )}

      {motif === "interface" && (
        <g>
          <rect x="34" y="34" width="252" height="132" rx="8" fill="#0B0E13" stroke="#536173" strokeOpacity="0.55" />
          <line x1="34" y1="58" x2="286" y2="58" stroke="#536173" strokeOpacity="0.5" />
          {[46, 54, 62].map((cx, index) => (
            <circle key={cx} cx={cx} cy="46" r="2.5" fill={index === 0 ? color : "#536173"} />
          ))}
          <rect x="46" y="70" width="106" height="82" rx="5" fill="#10151D" stroke="#536173" strokeOpacity="0.4" />
          {[80, 94, 108, 122, 136].map((y, index) => (
            <rect key={y} x="56" y={y} width={index === 1 ? 60 : 78 - index * 6} height="3" rx="1.5" fill={index === 1 ? color : "#8F9BAD"} opacity={index === 1 ? 0.8 : 0.4} />
          ))}
          <rect x="166" y="70" width="106" height="30" rx="5" fill={`url(#${id}-fade)`} stroke={color} strokeOpacity="0.5" />
          <text x="176" y="88" fill={color} fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">⌘K PALETTE</text>
          <rect x="166" y="108" width="106" height="44" rx="5" fill="#10151D" stroke="#536173" strokeOpacity="0.4" />
          <text x="176" y="126" fill="#8F9BAD" fontSize="6" fontFamily="monospace" letterSpacing="1">FOCUS TRAP</text>
          <text x="176" y="140" fill="#8F9BAD" fontSize="6" fontFamily="monospace" letterSpacing="1">ESC RESTORE</text>
        </g>
      )}

      {motif === "timeline" && (
        <g>
          <line x1="34" y1="100" x2="286" y2="100" stroke="#536173" strokeOpacity="0.6" />
          {[50, 104, 158, 212, 266].map((x, index) => (
            <g key={x}>
              <line x1={x} y1="90" x2={x} y2="110" stroke={index === 2 ? color : "#536173"} />
              <circle cx={x} cy="100" r={index === 2 ? 5 : 3} fill={index === 2 ? color : "#0B0E13"} stroke={index === 2 ? color : "#8F9BAD"} strokeOpacity="0.6" />
              {index % 2 === 0 && (
                <rect x={x - 14} y={index === 0 ? 60 : 124} width="28" height="3" rx="1.5" fill="#8F9BAD" opacity="0.35" />
              )}
            </g>
          ))}
          <text x="34" y="180" fill="#8F9BAD" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">2024 — 2028</text>
        </g>
      )}
    </svg>
  );
}
