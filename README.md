# Systems in Motion — Krish Goyal

An original, multi-page portfolio for **Krish Goyal**: a dark cinematic editorial site built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, GSAP (`@gsap/react`, ScrollTrigger), Lenis, React Three Fiber and self-hosted variable fonts. All artwork is hand-authored inline SVG; no external images, trackers or fabricated metrics are used.

## Run

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # production build (all routes prerendered)
bun run start      # serve the production build
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
```

The project uses Bun (`bun.lock` is the only lockfile). Set `NEXT_PUBLIC_SITE_URL` before building to emit absolute URLs (canonical, sitemap, robots, JSON-LD) for a real deployment domain; it defaults to `http://localhost:3000`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: Signal Lens hero, selected work, approach, evidence |
| `/work` | Filterable project explorer (category + text search, synced to URL) |
| `/work/[slug]` | 14 static case studies (5 flagship, 9 archive) with interactive schematics |
| `/about` | Positioning, principles, education, toolset |
| `/journey` | Timeline with explicit evidence badges |
| `/open-source` | Merged pull requests, counted strictly (upstream vs owned repos) |
| `/lab` | Three small interactive demos (signal field, bounded cascade, motion bench) |
| `/contact` | Channels (LinkedIn preferred, GitHub, LeetCode); no email, no form |
| `/resume` | Public-safe, print-ready résumé (`Print / save as PDF`) |
| `not-found` | Custom 404 |
| `/sitemap.xml`, `/robots.txt` | Metadata routes |

## Structure

- `src/content/` — single source of truth: `profile.ts`, `projects.flagship.ts`, `projects.archive.ts`, `projects.ts`, `contributions.ts`, `journey.ts`, `types.ts`.
- `src/lib/` — site config, search index, work filter query parser, motion/GSAP helpers, utilities.
- `src/components/shell/` — sticky header, command palette (Cmd/Ctrl+K or `/`), mobile nav sheet, footer, scroll progress, route scan, skip link.
- `src/components/motion/` — Lenis + GSAP `MotionProvider`, reveal/heading animations, magnetic links, reduced-motion hook.
- `src/components/home/` — Signal Lens SVG artwork, lazy R3F scene, static-first stage, discipline marquee.
- `src/components/work/` — project cards/rows, glyphs, explorer, and seven interaction kinds.
- `src/components/lab/` — signal field, cascade playground, motion bench.
- `src/components/resume/` — print button.

## Motion and resilience

- One Lenis instance driven by the GSAP ticker (`autoRaf: false`); native scrolling on touch devices and when reduced motion is requested.
- `gsap.matchMedia()` guards every scroll animation so content is fully visible without JavaScript or with `prefers-reduced-motion: reduce`.
- The 3D Signal Lens is static-first: the SVG artwork renders immediately; the React Three Fiber scene loads lazily after idle, only with WebGL, a fine pointer, motion allowed, and while visible.
- Lab demos and case-study schematics are distinct from live product output and are labelled as such (`Schematic · not live output`). They are usable by keyboard and pauseable.

## Content honesty rules

- Only merged pull requests are counted: 8 upstream (Dinam #28/#35/#37/#104, SmartTransit #4 and #1 docs, APAC-C-2 #1, SteadyAI #1) and 2 in owned repositories, shown separately. Closed-unmerged PRs and issues are excluded.
- Prototypes are not described as production systems; no revenue, usage, accuracy or performance results are asserted.
- Items that exist only in the author's résumé (Smart India Hackathon 2025 internal-round placement, Rosetta Code Hackathon result, GSSoC percentile, some credentials, MUN and DSA Community roles) are marked as résumé-reported or verification pending.
- Phone number, personal/campus email addresses, campus ID, home town/address and date of birth are intentionally excluded. Public email is not yet approved and omitted, so there are no `mailto:` links and no contact form.
