import {
  ArrowUpRight,
  Braces,
  Briefcase,
  CodeXml,
  GitBranch,
  Info,
  Mail,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { socialMeta } from "@/content/profile";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { cx } from "@/lib/utils";

const mono = "var(--font-mono), monospace";

const channelIcons: Record<string, LucideIcon> = {
  github: GitBranch,
  linkedin: Briefcase,
  leetcode: Braces,
};

function RouterDiagram() {
  const routes = [
    {
      y: 22,
      name: "LINKEDIN",
      note: "preferred · professional enquiries",
      color: "var(--color-signal)",
      flow: "trace-flow",
      delay: "0s",
    },
    {
      y: 56,
      name: "GITHUB",
      note: "code · issues · pull requests",
      color: "var(--color-spectral)",
      flow: "trace-flow",
      delay: "-0.7s",
    },
    {
      y: 90,
      name: "LEETCODE",
      note: "algorithms & SQL practice",
      color: "var(--color-aurora)",
      flow: "trace-slow",
      delay: "0s",
    },
  ];

  return (
    <svg
      viewBox="0 0 720 148"
      role="img"
      aria-label="Channel router: one enquiry routes to LinkedIn (preferred), GitHub or LeetCode along animated traces. The email and contact-form route is blocked before it reaches a destination: not published, not stored."
      className="h-auto w-full"
    >
      {/* source */}
      <rect
        x="12"
        y="52"
        width="140"
        height="44"
        rx="9"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.7"
      />
      <text
        x="82"
        y="71"
        textAnchor="middle"
        fill="var(--color-ink)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.3"
      >
        ANY ENQUIRY
      </text>
      <text
        x="82"
        y="85"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="7"
        fontFamily={mono}
        letterSpacing="0.8"
      >
        one starting point
      </text>

      {/* bus */}
      <line
        x1="152"
        y1="74"
        x2="176"
        y2="74"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.6"
      />
      <line
        x1="176"
        y1="22"
        x2="176"
        y2="124"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.45"
      />

      {/* active routes */}
      {routes.map((route) => (
        <g key={route.name}>
          <circle cx="176" cy={route.y} r="3" fill={route.color} />
          <line
            x1="176"
            y1={route.y}
            x2="424"
            y2={route.y}
            stroke={route.color}
            strokeOpacity="0.6"
            className={route.flow}
            style={{ animationDelay: route.delay }}
          />
          <circle
            cx="424"
            cy={route.y}
            r="2.6"
            fill="var(--color-canvas-alt)"
            stroke={route.color}
            strokeOpacity="0.9"
          />
          <rect
            x="436"
            y={route.y - 14}
            width="270"
            height="28"
            rx="7"
            fill="var(--color-canvas-alt)"
            stroke={route.color}
            strokeOpacity={route.name === "LINKEDIN" ? "0.6" : "0.32"}
            strokeDasharray={route.name === "LINKEDIN" ? undefined : "3 4"}
          />
          <text
            x="450"
            y={route.y + 3}
            fill={route.color}
            fontSize="8"
            fontFamily={mono}
            letterSpacing="1.2"
          >
            {route.name}
          </text>
          <text
            x="524"
            y={route.y + 3}
            fill="var(--color-muted)"
            fontSize="8"
            fontFamily={mono}
            letterSpacing="0.5"
          >
            {route.note}
          </text>
        </g>
      ))}

      {/* blocked route */}
      <circle
        cx="176"
        cy="124"
        r="3"
        fill="var(--color-line-strong)"
      />
      <line
        x1="176"
        y1="124"
        x2="398"
        y2="124"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.55"
        strokeDasharray="2 4"
      />
      <path
        d="M404 118 L414 128 M414 118 L404 128"
        stroke="var(--color-warm)"
        strokeOpacity="0.85"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <line
        x1="420"
        y1="124"
        x2="436"
        y2="124"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.4"
        strokeDasharray="2 4"
      />
      <rect
        x="436"
        y="110"
        width="270"
        height="28"
        rx="7"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.55"
        strokeDasharray="3 4"
      />
      <text
        x="450"
        y="127"
        fill="var(--color-muted)"
        fontSize="8"
        fontFamily={mono}
        letterSpacing="1.2"
      >
        EMAIL / FORM
      </text>
      <text
        x="548"
        y="127"
        fill="var(--color-muted)"
        fontSize="8"
        fontFamily={mono}
        letterSpacing="0.5"
      >
        not published · not stored
      </text>
    </svg>
  );
}

/**
 * Channel router: replaces three equal contact cards with a single routed bus.
 * Each channel is a row on the bus; the preferred route (LinkedIn) owns the
 * primary button, while the others stay ghost buttons.
 */
export function ChannelRouter() {
  return (
    <div className="panel tick-corners overflow-hidden">
      <div className="relative border-b border-line bg-canvas-alt/70 p-4 md:p-6">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 opacity-25"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <p className="label label-strong">Channel router</p>
          <p className="label">preferred route · LinkedIn</p>
        </div>
        <div className="relative mt-3">
          <RouterDiagram />
        </div>
      </div>

      <ul className="divide-y divide-line">
        {socialMeta.map((social, index) => {
          const preferred = social.key === "linkedin";
          const Icon = channelIcons[social.key] ?? CodeXml;
          return (
            <li
              key={social.key}
              className={cx(
                "relative grid gap-4 px-5 py-5 md:grid-cols-[3rem_minmax(0,1fr)_auto] md:items-center md:gap-6 md:px-6 md:py-6",
                preferred && "bg-signal/[0.035]",
              )}
            >
              {preferred ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-signal via-signal/60 to-transparent"
                />
              ) : null}
              <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                <span className="label">0{index + 1}</span>
                <span
                  className={cx(
                    "flex size-8 items-center justify-center rounded-full border",
                    preferred
                      ? "border-signal/50 bg-signal/10 text-signal"
                      : "border-line bg-canvas-alt text-ink-2",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <h2 className="font-display text-xl font-medium tracking-tight text-ink">
                    {social.label}
                  </h2>
                  <span className="font-mono text-[11px] text-signal">
                    {social.handle}
                  </span>
                  {preferred ? (
                    <span className="rounded-full border border-signal/40 bg-signal/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-signal">
                      Preferred
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {social.note}
                </p>
              </div>
              <MagneticLink
                href={social.href}
                external
                className={cx(
                  "btn w-full !min-h-10 !justify-between !text-sm md:w-auto",
                  preferred ? "btn-primary" : "btn-ghost",
                )}
                ariaLabel={`Open ${social.label} in a new tab`}
              >
                Open {social.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </MagneticLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Privacy boundary                                                     */
/* ------------------------------------------------------------------ */

const publicItems = [
  "Name, degree, university",
  "Study period & dated CGPA",
  "Public repos & merged PRs",
  "GitHub · LinkedIn · LeetCode links",
  "Bhopal, Madhya Pradesh, India",
];

const withheldItems = [
  "Phone numbers",
  "Personal & university email",
  "Campus / college ID",
  "Exact home address",
  "Date of birth",
];

function BoundaryDiagram() {
  const yOf = (index: number) => 64 + index * 28;

  return (
    <svg
      viewBox="0 0 720 244"
      role="img"
      aria-label="Privacy boundary: a public column lists the five kinds of facts shown on this site. A signal reaches the boundary and stops. On the other side, phone numbers, email addresses, campus ID, exact home address and date of birth are withheld — never published, and no contact form collects or stores anything."
      className="h-auto w-full"
    >
      {/* public side */}
      <rect
        x="14"
        y="12"
        width="272"
        height="220"
        rx="10"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-signal)"
        strokeOpacity="0.35"
      />
      <text
        x="32"
        y="34"
        fill="var(--color-signal)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.4"
      >
        PUBLIC · BY DESIGN
      </text>
      {publicItems.map((item, index) => (
        <g key={item}>
          <circle
            cx="38"
            cy={yOf(index)}
            r="3"
            fill="var(--color-signal)"
          />
          <text
            x="52"
            y={yOf(index) + 3}
            fill="var(--color-ink-2)"
            fontSize="9.5"
            fontFamily={mono}
            letterSpacing="0.4"
          >
            {item}
          </text>
        </g>
      ))}

      {/* blocked signal at the boundary */}
      <line
        x1="296"
        y1="208"
        x2="336"
        y2="208"
        stroke="var(--color-signal)"
        strokeOpacity="0.55"
        strokeDasharray="3 4"
      />
      <circle
        className="pulse-soft"
        cx="296"
        cy="208"
        r="3"
        fill="var(--color-signal)"
      />
      <path
        d="M342 203 L350 211 M350 203 L342 211"
        stroke="var(--color-warm)"
        strokeOpacity="0.85"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* boundary wall */}
      <rect
        x="353"
        y="4"
        width="14"
        height="236"
        rx="7"
        fill="var(--color-signal)"
        opacity="0.08"
      />
      <line
        x1="360"
        y1="4"
        x2="360"
        y2="240"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.75"
        strokeWidth="2"
      />
      <line
        x1="360"
        y1="4"
        x2="360"
        y2="240"
        stroke="var(--color-signal)"
        strokeOpacity="0.45"
        strokeDasharray="2 6"
        className="trace-slow"
      />
      <circle
        cx="360"
        cy="122"
        r="24"
        fill="none"
        stroke="var(--color-signal)"
        strokeOpacity="0.28"
        className="pulse-soft"
      />
      <circle
        cx="360"
        cy="122"
        r="18"
        fill="var(--color-canvas)"
        stroke="var(--color-signal)"
        strokeOpacity="0.8"
      />
      <rect
        x="352"
        y="120"
        width="16"
        height="12"
        rx="2.5"
        fill="var(--color-signal)"
        fillOpacity="0.16"
        stroke="var(--color-signal)"
        strokeOpacity="0.85"
      />
      <path
        d="M355.5 120 V115 A4.5 4.5 0 0 1 364.5 115 V120"
        fill="none"
        stroke="var(--color-signal)"
        strokeOpacity="0.85"
      />
      <text
        x="360"
        y="228"
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize="6.5"
        fontFamily={mono}
        letterSpacing="1.2"
      >
        ONE-WAY
      </text>

      {/* withheld side */}
      <rect
        x="434"
        y="12"
        width="272"
        height="220"
        rx="10"
        fill="var(--color-canvas-alt)"
        stroke="var(--color-line-strong)"
        strokeOpacity="0.6"
        strokeDasharray="4 4"
      />
      <text
        x="452"
        y="34"
        fill="var(--color-muted)"
        fontSize="8.5"
        fontFamily={mono}
        letterSpacing="1.4"
      >
        WITHHELD · NEVER PUBLISHED
      </text>
      {withheldItems.map((item, index) => (
        <g key={item}>
          <path
            d={`M455 ${yOf(index) - 3.5} L462 ${yOf(index) + 3.5} M462 ${yOf(index) - 3.5} L455 ${yOf(index) + 3.5}`}
            stroke="var(--color-warm)"
            strokeOpacity="0.65"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <text
            x="474"
            y={yOf(index) + 3}
            fill="var(--color-muted)"
            fontSize="9.5"
            fontFamily={mono}
            letterSpacing="0.4"
          >
            {item}
          </text>
        </g>
      ))}
      <line
        x1="452"
        y1="196"
        x2="688"
        y2="196"
        stroke="var(--color-line)"
      />
      <text
        x="452"
        y="214"
        fill="var(--color-warm)"
        fontSize="8"
        fontFamily={mono}
        letterSpacing="1"
      >
        NO CONTACT FORM · NOTHING STORED
      </text>
    </svg>
  );
}

/**
 * Privacy boundary instrument replacing the old plain notice box. Copy stays
 * intact; the diagram makes the public/withheld split and the blocked signal
 * visible at a glance.
 */
export function PrivacyBoundary() {
  return (
    <div className="panel overflow-hidden p-6 md:p-8">
      <div className="flex items-center gap-2">
        <ShieldCheck className="size-4 text-signal" aria-hidden="true" />
        <p className="label label-strong">What is not shared here</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Phone numbers, personal and university email addresses, campus IDs,
        exact home address and date of birth are excluded from this site and
        from its source content.
      </p>

      <div className="relative mt-5 overflow-hidden rounded-[var(--radius-control)] border border-line bg-canvas-alt/60 p-2">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none absolute inset-0 opacity-25"
        />
        <div className="relative">
          <BoundaryDiagram />
        </div>
      </div>

      <p className="mt-4 flex gap-2 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        For anything code-related, public GitHub issues or pull requests are the
        best place to continue a technical thread.
      </p>
    </div>
  );
}

/** Kept as a small side panel for the no-email policy message. */
export function NoEmailPolicy() {
  return (
    <div className="panel p-6 md:p-8">
      <div className="flex items-center gap-2">
        <Mail className="size-4 text-warm" aria-hidden="true" />
        <p className="label label-strong">No public email — on purpose</p>
      </div>
      <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink">
        No address, and no contact form.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Email is intentionally not published on this site. There is no contact
        form either — so nothing you type is stored, no submission is simulated,
        and no message can silently fail. LinkedIn is the single direct channel
        for professional enquiries.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        If a working email address is published later, it will appear on this
        page as a direct link.
      </p>
    </div>
  );
}
