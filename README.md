# Systems in Motion — Krish Goyal

An original, multi-page portfolio for **Krish Goyal**, a software engineer and systems builder. The site is a dark cinematic editorial experience built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, GSAP (`@gsap/react`, ScrollTrigger), Lenis, React Three Fiber and self-hosted variable fonts. Every diagram is hand-authored inline SVG: schematics and instruments explain the mechanic of each section instead of acting as decoration.

The visual system is **Onyx Red** — deep onyx black, dark crimson, bright ruby red and subtle rose highlights — with a static-first, reduced-motion-safe motion layer and a working Resend-backed contact form. The changes, regression checks and remaining limitations from the Onyx Evolution pass are recorded in [`docs/final-report.md`](docs/final-report.md).

## Stack

- Next.js 16.5 with `cacheComponents: true` and partial prefetching
- React 19, TypeScript (strict), Tailwind CSS v4
- GSAP + ScrollTrigger + `@gsap/react`, Lenis (single ticker-driven instance)
- React Three Fiber / Three.js for the optional hero instrument
- `lucide-react` icons, self-hosted Space Grotesk / Inter / JetBrains Mono
- Resend for contact-form delivery
- `pdf-lib` for the committed, downloadable résumé PDF

## Run

```bash
bun install
bun run dev          # http://localhost:3000
bun run build        # production build
bun run start        # serve the production build (pass -p <port> to change)
bun run lint         # ESLint
bun run typecheck    # next typegen && tsc --noEmit
bun run resume:pdf   # regenerate public/krish-goyal-resume.pdf
```

The project uses Bun (`bun.lock` is the only lockfile). The résumé PDF is generated deterministically, so regenerating it should produce a byte-identical file.

## Environment

Copy `.env.example` to `.env.local` for local development:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public origin for canonical URLs, `sitemap.xml`, `robots.txt`, the manifest and JSON-LD. Invalid or empty values fall back to `http://localhost:3000`. |
| `RESEND_API_KEY` | For live contact delivery | Server-only Resend API key. Never prefix with `NEXT_PUBLIC_`. |
| `CONTACT_FROM_EMAIL` | Recommended | Verified Resend sender, e.g. `Portfolio Contact <contact@your-domain.example>`. |
| `CONTACT_TO_EMAIL` | Optional | Destination inbox. Defaults to the public contact address in `src/content/profile.ts`. |

If `RESEND_API_KEY` is missing or delivery fails, the contact form returns a clear error and offers the direct email address, a prefilled `mailto:` draft and a copyable message. It never reports a false success.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Signal Lens hero, selected work, capability instruments, process track and the numbers strip |
| `/work` | Filterable project explorer (category + text search) showing all 14 projects by default |
| `/work/[slug]` | 14 static case studies (5 flagship, 9 archive) with interactive schematics |
| `/about` | Story, animated toolkit lanes, operating loop and site-rendering pipeline |
| `/journey` | Education, training, open-source milestones and campus work |
| `/open-source` | Merge topology, repository blocks and counting flow; upstream and owned work are counted separately |
| `/lab` | Three interactive demos: signal field, bounded cascade and motion bench |
| `/contact` | Resend-backed contact form, direct email, copy-email and professional links |
| `/resume` | Print-friendly résumé with a one-click PDF download and a screen-only section rail |
| `not-found` | Custom 404 with a slow lens sweep |
| `/api/contact` | Server-only contact delivery route (the only dynamic route) |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Metadata routes |

## Contact form

- Fields: name, email, subject and message, with client-side validation and inline errors.
- The server route re-validates every field, enforces a JSON content type, caps the body at 16 KB and escapes HTML in the email body.
- Spam protection is layered and best-effort on serverless: a hidden honeypot, a minimum fill time, and an in-memory per-IP limit (5 requests per 10 minutes per warm instance). No database is required.
- Email is sent through Resend with the visitor's address as `replyTo`, so replies go straight back to them.
- Delivery failures return `502`/`503` with a user-safe message; the client then shows the direct email address, a `mailto:` draft and a copy-to-clipboard fallback.
- API keys stay server-side. `RESEND_API_KEY` is read only inside the route handler.

### Resend setup (free tier)

1. Create a Resend account and add the sending domain.
2. Add the DNS records Resend provides and wait for verification.
3. Create an API key and set `RESEND_API_KEY` in the host's environment variables.
4. Set `CONTACT_FROM_EMAIL` to a verified sender on that domain and `CONTACT_TO_EMAIL` to the destination inbox.
5. Redeploy. The free tier is rate-limited; check Resend's current plan limits before relying on high volume. Until a domain is verified, `onboarding@resend.dev` only delivers to the Resend account owner, so it is for local smoke tests only.

## Résumé PDF

- `/resume` remains the online, print-friendly version. It prints cleanly to A4 or US Letter and keeps education, CGPA and location on this page only.
- `public/krish-goyal-resume.pdf` is generated from the same content modules by `scripts/generate-resume.ts` (`bun run resume:pdf`) and committed so downloads are static and fast.
- The PDF is one A4 page, uses standard PDF fonts, and carries fixed metadata timestamps so CI can verify it is reproducible.
- The download button uses the static file; the print button uses the browser's print dialog.

## Theme

All colors resolve from the **Onyx Red** tokens in `src/app/globals.css`:

```text
canvas #020203 · canvas-alt #08080a · surface #0d0d10 · elevated #15151a
line #24181c · line-strong #5b4048 · ink #fafafa · ink-2 #c9c9d2 · muted #90909d
signal #f43f5e · signal-bright #fb7185 · signal-deep #7f1d1d · signal-edge #fda4af
aurora #fb7185 · spectral #f2a7b2 · warm #f7b59d · danger #ff6b7a · success #86efac
```

Raw hex values live only in the token block, print overrides and `src/lib/palette.ts`, which mirrors the tokens for WebGL because Three.js cannot read CSS custom properties. SVG instruments use the CSS variables directly.

## Motion and resilience

- One Lenis instance driven by the GSAP ticker (`autoRaf: false`); native scrolling on touch devices and when reduced motion is requested.
- `gsap.matchMedia()` guards every scroll animation, so content is fully visible without JavaScript or with `prefers-reduced-motion: reduce`.
- All CSS loops and micro-interactions have reduced-motion overrides. Cards lift, arrows shift and underlines draw only for fine pointers with motion allowed.
- Instruments are static SVG/CSS first: every diagram renders complete without JavaScript, and the home process track and journey rail scrub only when motion is allowed.
- The 3D Signal Lens is static-first: the SVG artwork renders immediately; React Three Fiber loads lazily after idle, only with WebGL, a fine pointer, motion allowed, and while the hero is visible. It pauses offscreen and never replaces the static artwork.
- Lab demos and case-study schematics are labelled as schematics, not live product output. They are keyboard operable and pauseable.
- The two large open-source diagrams become horizontally pannable at narrow widths, keeping their labels legible instead of shrinking to unreadable text.

## Content rules

- Only merged pull requests are counted: 8 upstream (Dinam #28/#35/#37/#104, SmartTransit #4 and #1 docs, APAC-C-2 #1, SteadyAI #1) and 2 in repositories owned by Krish, shown separately. Closed-unmerged PRs and issue reports are listed but never enter the totals.
- Contributions to repositories owned by others are always attributed; the project and its platform belong to its maintainers.
- Prototypes are not described as production systems. No revenue, usage, accuracy, uptime or performance results are asserted.
- Education details, CGPA, graduation date and location appear only on `/journey` and `/resume`. The public email appears only where it is meant to be used: `/contact`, `/resume` and the contact route.
- Phone number, home address, college ID, date of birth, availability windows, stipend expectations and application history are excluded.

## Deployment

The site builds to a standard Next.js production server with all content routes prerendered. It runs on any Node 20.9+ host, Vercel, Netlify or the bundled container image.

### Vercel (free tier)

1. Import the repository into Vercel. `vercel.json` sets the Bun install and build commands.
2. Add `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` in Project Settings → Environment Variables.
3. Deploy. No database, paid infrastructure or long-running backend is required; `/api/contact` is a serverless function.
4. Keep the deployment on the free tier's limits. In-memory rate limiting is per warm instance and is best-effort, not a guarantee.

### Docker

`Dockerfile` builds a multi-stage image (Bun for dependencies/build, Node 22 slim runtime with production-only `node_modules`, non-root user) and serves `next start` on port 3000:

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.example -t systems-in-motion .
docker run --rm -p 3000:3000 --env-file .env.local systems-in-motion
```

`.dockerignore` excludes `node_modules`, `.next`, git metadata, local logs and env files from the build context.

### CI and automation

- `.github/workflows/ci.yml` runs on pushes to `main` / `feat/**`, pull requests to `main`, and manual dispatch. The `verify` job installs with a frozen lockfile, runs `typecheck`, `lint`, regenerates and diff-checks the résumé PDF, builds, then smoke-tests the production server on `/`, `/manifest.webmanifest` and `/krish-goyal-resume.pdf`. The `container` job builds the Docker image with Buildx without pushing. No secrets are required.
- `.github/dependabot.yml` opens monthly grouped updates for Bun dependencies and GitHub Actions.
- Deployment credentials are account-specific, so no deploy workflow with hard-coded targets is committed.

## Structure

- `src/content/` — single source of truth: `profile.ts`, `projects.flagship.ts`, `projects.archive.ts`, `projects.ts`, `contributions.ts`, `journey.ts`, `types.ts`.
- `src/lib/` — site config, search index, work filter query parser, motion helpers, `palette.ts` (Three.js colors mirroring the CSS tokens), utilities.
- `src/components/shell/` — sticky header, command palette (Cmd/Ctrl+K or `/`), mobile nav sheet, footer, scroll progress, route scan, skip link.
- `src/components/motion/` — Lenis + GSAP `MotionProvider`, reveal/heading animations, magnetic links, reduced-motion hook.
- `src/components/home/` — Signal Lens artwork, lazy R3F scene, static-first stage, discipline marquee, capability spectrum, process track, numbers strip.
- `src/components/work/` — project cards/rows, animated glyphs, explorer and seven interaction kinds.
- `src/components/about/` — toolkit lanes, operating loop and site pipeline instruments.
- `src/components/journey/` — scroll-linked timeline rail.
- `src/components/open-source/` — merge topology and counting-flow diagrams.
- `src/components/contact/` — contact form and copy-email control.
- `src/components/lab/` — signal field, cascade playground, motion bench, principles strip.
- `src/components/resume/` — print button and screen-only section rail.
- `src/components/ui/` — shared primitives and eyebrow/heading pieces.
- `scripts/generate-resume.ts` — deterministic résumé PDF generator.
- `public/krish-goyal-resume.pdf` — committed download.
