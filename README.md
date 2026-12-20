# Systems in Motion — Krish Goyal

An original, multi-page portfolio for **Krish Goyal**: a dark cinematic editorial site built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, GSAP (`@gsap/react`, ScrollTrigger), Lenis, React Three Fiber and self-hosted variable fonts. All artwork is hand-authored inline SVG — schematics, instruments and loops that explain the mechanic of each section — with no external images, trackers, fabricated metrics or stock "AI-generated" card grids.

## Run

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # production build (all routes prerendered)
bun run start      # serve the production build
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
```

The project uses Bun (`bun.lock` is the only lockfile).

## Deployment

The site builds to a standard Next.js production server with `cacheComponents: true` (29 prerendered routes including `/manifest.webmanifest`), so it runs on any Node 20.9+ host, Vercel, Netlify, or the bundled container image.

1. Set `NEXT_PUBLIC_SITE_URL` to the real public origin (for example `https://your-domain.example`) before building, so canonical URLs, `sitemap.xml`, `robots.txt`, the web manifest and JSON-LD emit absolute links. Invalid or empty values fall back to `http://localhost:3000`; no deployment URL is assumed in the repository.
2. Build with `bun run build` and serve with `bun run start` (defaults to port 3000; pass `-p <port>` to change it).
3. Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS) and `poweredByHeader: false` are configured in `next.config.ts` and apply on every route.
4. `three` is pinned to `0.182.0` via `package.json` dependencies and `overrides` to keep React Three Fiber free of the `THREE.Clock` deprecation warning introduced in newer releases.

### Docker

`Dockerfile` builds a multi-stage image (Bun for dependencies/build, Node 22 slim runtime with production-only `node_modules`, non-root user) and serves `next start` on port 3000:

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.example -t systems-in-motion .
docker run --rm -p 3000:3000 systems-in-motion
```

`.dockerignore` excludes `node_modules`, `.next`, git metadata, local logs and env files from the build context.

### CI and automation

- `.github/workflows/ci.yml` runs on pushes to `main` / `feat/**`, pull requests to `main`, and manual dispatch. The `verify` job installs with a frozen lockfile, runs `typecheck`, `lint`, `build`, then smoke-tests the production server on `/` and `/manifest.webmanifest`. The `container` job builds the Docker image with Buildx (cached via GitHub Actions) without pushing. No secrets are required.
- `.github/dependabot.yml` opens monthly grouped updates for Bun dependencies and GitHub Actions.
- To deploy, connect the repository to your host (Vercel/Netlify detect Next.js automatically) or build and push the Docker image to any container registry, setting `NEXT_PUBLIC_SITE_URL` at build time. Because deployment credentials are account-specific, no deploy workflow with hard-coded targets is committed.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: Signal Lens hero, selected work, capability instruments, process track, evidence tally |
| `/work` | Filterable project explorer (category + text search, synced to URL) showing all 14 projects by default |
| `/work/[slug]` | 14 static case studies (5 flagship, 9 archive) with interactive schematics |
| `/about` | Story, animated toolkit lanes, operating-loop diagram, academic timeline, site pipeline |
| `/journey` | Scroll-linked timeline rail and evidence ledger with explicit evidence labels |
| `/open-source` | Merge topology, repo branch blocks, counting flow (upstream vs owned repos counted separately) |
| `/lab` | Three interactive demos (signal field, bounded cascade, motion bench) behind an animated principles strip |
| `/contact` | Channel router (LinkedIn preferred, GitHub, LeetCode) and privacy-boundary diagram; no email, no form |
| `/resume` | Public-safe, print-ready résumé (`Print / save as PDF`) with a screen-only section rail |
| `not-found` | Custom 404 with a slow lens sweep |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Metadata routes |

## Structure

- `src/content/` — single source of truth: `profile.ts`, `projects.flagship.ts`, `projects.archive.ts`, `projects.ts`, `contributions.ts`, `journey.ts`, `types.ts`.
- `src/lib/` — site config, search index, work filter query parser, motion/GSAP helpers, `palette.ts` (Three.js colors mirroring the CSS tokens), utilities.
- `src/components/shell/` — sticky header, command palette (Cmd/Ctrl+K or `/`), mobile nav sheet, footer, scroll progress, route scan, skip link.
- `src/components/motion/` — Lenis + GSAP `MotionProvider`, reveal/heading animations, magnetic links, reduced-motion hook.
- `src/components/home/` — Signal Lens SVG artwork, lazy R3F scene, static-first stage, discipline marquee, `CapabilitySpectrum`, `ProcessTrack`, `EvidenceTally`.
- `src/components/work/` — project cards/rows, animated `ProjectGlyph` schematics, explorer, and seven interaction kinds.
- `src/components/about/` — toolkit lanes, operating loop, academic timeline and site-rendering pipeline instruments.
- `src/components/journey/` — scroll-linked rail and evidence ledger.
- `src/components/open-source/` — merge topology and counting-flow diagrams.
- `src/components/contact/` — channel router and privacy-boundary diagrams.
- `src/components/lab/` — signal field, cascade playground, motion bench, principles strip.
- `src/components/resume/` — print button and screen-only section rail.
- `src/components/ui/` — shared primitives and eyebrow/heading pieces.

## Theme

All colors resolve from the **Signal Graphite** tokens in `src/app/globals.css` (`--color-canvas`, `--color-surface`, `--color-signal`, `--color-aurora`, `--color-spectral`, `--color-warm`, …) including secondary shades used by the SVG instruments. Raw hex values live only in the token block, in palette masks/print overrides, and in `src/lib/palette.ts` for WebGL, which cannot read CSS custom properties.

## Motion and resilience

- One Lenis instance driven by the GSAP ticker (`autoRaf: false`); native scrolling on touch devices and when reduced motion is requested.
- `gsap.matchMedia()` guards every scroll animation so content is fully visible without JavaScript or with `prefers-reduced-motion: reduce`.
- Instruments are static SVG/CSS first: every diagram renders complete without JavaScript, loops are CSS keyframes with reduced-motion overrides, and the home `ProcessTrack` and `/journey` rail scrub with GSAP only when motion is allowed.
- The 3D Signal Lens is static-first: the SVG artwork renders immediately; the React Three Fiber scene loads lazily after idle, only with WebGL, a fine pointer, motion allowed, and while visible.
- Lab demos and case-study schematics are distinct from live product output and are labelled as such (`Schematic · not live output`). They are usable by keyboard and pauseable.

## Content honesty rules

- Only merged pull requests are counted: 8 upstream (Dinam #28/#35/#37/#104, SmartTransit #4 and #1 docs, APAC-C-2 #1, SteadyAI #1) and 2 in owned repositories, shown separately. Closed-unmerged PRs and issues are excluded.
- Prototypes are not described as production systems; no revenue, usage, accuracy or performance results are asserted.
- Items that exist only in the author's résumé (Smart India Hackathon 2025 internal-round placement, Rosetta Code Hackathon result, GSSoC percentile, some credentials, MUN and DSA Community roles) are marked as résumé-reported or verification pending.
- Phone number, personal/campus email addresses, campus ID, home town/address and date of birth are intentionally excluded. Public email is not yet approved and omitted, so there are no `mailto:` links and no contact form.
