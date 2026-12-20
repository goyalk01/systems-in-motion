# Onyx Evolution — Final Report

Branch: `feat/onyx-evolution` (created from `feat/systems-in-motion` at `b6b9dc3`)
Date: 20 December 2026

This pass rebrands the portfolio around **Software Engineer · Systems Builder**, replaces the previous graphite/cyan palette with **Onyx Red**, removes credibility labels and filler, adds a working Resend-backed contact form and a downloadable résumé PDF, and hardens motion, mobile layout and accessibility.

## 1. What changed

### Branding and content

- `src/content/profile.ts` now leads with `Software Engineer · Systems Builder` and a concise positioning statement. The public email `goyalk0109@gmail.com` is a first-class field.
- `src/lib/site.ts`, `src/app/layout.tsx` metadata/JSON-LD, the header, footer, mobile navigation and home hero were rewritten so the site reads as a professional engineering portfolio rather than a student profile.
- Removed credibility labels and process commentary across pages: "verified/unverified", "verification pending", "résumé-reported", evidence-level badges and ledgers, repeated disclaimers, decorative coordinates and instrument captions.
- Education (degree, university, CGPA, graduation) appears only on `/journey` and `/resume`. Location appears only on `/resume`. Phone, address, college ID, date of birth, availability, stipend expectations and application history remain unpublished.
- `EvidenceLedger.tsx` and `ContactInstruments.tsx` were deleted; `EvidenceTally.tsx`, `ProcessTrack.tsx`, `AboutInstruments.tsx` and the open-source page were rewritten or trimmed.
- Project case studies now use a consistent "Scope / Validation / Limitations / Source links" structure. Flagship builds are labelled "Independent build" and contributions are attributed to their maintainers.
- All 14 projects remain listed on `/work` (5 flagship, 9 archive).

### Onyx Red theme

- `src/app/globals.css` token block replaced with the Onyx Red foundation: `#020203`, `#08080a`, `#0d0d10`, `#15151a`, `#7f1d1d`, `#dc2626`/`#f43f5e`, `#fb7185`, `#fda4af`, `#fafafa`.
- Panels, buttons, fields, chips, status indicators, dialogs, grid/atmosphere layers, print styles and micro-interactions all resolve from those tokens.
- `src/lib/palette.ts` mirrors the tokens for Three.js (which cannot read CSS custom properties). Hard-coded colors in `DependencyGraph.tsx` and `ProjectGlyph.tsx` were replaced.
- SVG instruments, the Signal Lens artwork and the WebGL scene use the new red family. Glow is restrained; no neon treatment.
- Contrast was measured from the final tokens: body text 19.9:1, secondary 12.6:1, muted 6.6:1, signal on canvas 5.65:1, signal-ink on signal 5.37:1, danger 7.5:1, success 14.8:1.

### Contact

- `src/app/api/contact/route.ts` is a Node serverless route that validates every field server-side, enforces `application/json`, caps the body at 16 KB, escapes HTML, and sends through Resend with the visitor's address as `replyTo`.
- Spam protection is layered and best-effort: hidden honeypot, minimum fill time, and an in-memory per-IP limit of 5 requests per 10 minutes per warm instance. No database or paid infrastructure is used.
- `src/components/contact/ContactForm.tsx` provides inline validation, focus management to the first error, a loading state, genuine success feedback and a failure panel with a prefilled `mailto:` draft and a copy-message fallback. It never reports a false success.
- `src/components/contact/CopyEmail.tsx` copies the public address, with a fallback message if the Clipboard API is unavailable.
- `/contact` was rebuilt in the Onyx Red layout: form, direct email, copy-email, "Open mail app", professional links (GitHub, LinkedIn, LeetCode), and guidance on useful first messages.

### Résumé

- `/resume` remains the online, print-friendly résumé and keeps education, CGPA and location. Print CSS is unchanged apart from the palette.
- `public/krish-goyal-resume.pdf` is a committed one-page A4 PDF generated from the content modules by `scripts/generate-resume.ts` using `pdf-lib` (`bun run resume:pdf`). Fixed metadata timestamps make regeneration byte-identical.
- The résumé page exposes a one-click download (`download="Krish_Goyal_Resume.pdf"`) plus the existing print button.

### Motion and micro-interactions

- Existing GSAP/ScrollTrigger/Lenis/R3F work was kept. One Lenis instance is still driven by the GSAP ticker and only created for fine pointers with motion allowed.
- Added restrained card lift/border feedback and arrow shifts on project cards and rows, and animated underlines on header navigation. These run only for fine pointers with motion allowed.
- Added reduced-motion overrides for every new and existing CSS loop, including marquee, route scan, flow dashes, node pings, orbit/spin, scan beam, bar growth, meter fill, lens sweep and nav-sheet items.
- The hero WebGL scene remains static-first and mounts only after idle with WebGL, a fine pointer, motion allowed and the hero visible. Content is complete without WebGL or JavaScript.

### Mobile and diagrams

- Audited all routes at 320, 375, 390, 768, 1024 and 1440+ widths. No document-level horizontal overflow was found.
- The Open Source **Merge Topology** and **Counting Flow** SVGs now pan horizontally at narrow widths instead of shrinking labels to unreadable sizes. The "owned repositories / kept separate from upstream" label was reflowed to two lines and fits inside its box; the merged count no longer collides with the box edge.
- Removed `truncate` from repository names, event inspector rows, state replay rows and palette descriptions so long strings wrap instead of clipping.
- Mobile navigation was checked at 320/375/768: it opens, traps focus through the native dialog, closes on Escape, and navigates correctly.

### Performance and reliability

- Static-first rendering is unchanged: every content route is prerendered, and `/api/contact` is the only dynamic route.
- The résumé PDF is served statically with `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`.
- No paid infrastructure, database or long-running backend was added. Resend and Vercel free tiers are sufficient for normal portfolio traffic.
- `next.config.ts` security headers were preserved.

### Engineering and deliverables

- `resend@6.50.0` added as a production dependency; `pdf-lib@1.17.1` added as a development dependency. No other runtime libraries were introduced.
- `package.json` gained `resume:pdf`. `bun.lock` is updated.
- `.env.example` added and un-ignored in `.gitignore`.
- `README.md` rewritten: stack, scripts, environment variables, routes, contact/Resend setup, résumé PDF generation, theme tokens, motion/resilience notes, content rules and Vercel/Docker/CI deployment instructions.
- `.github/workflows/ci.yml` now also regenerates the PDF and fails if the committed file differs, and smoke-tests `/krish-goyal-resume.pdf` in addition to `/` and `/manifest.webmanifest`.

## 2. Verification

Run locally on Windows with Bun 1.5.0 and Node 22:

| Check | Result |
| --- | --- |
| `bun run typecheck` (`next typegen && tsc --noEmit`) | Pass, exit 0 |
| `bun run lint` (`eslint`) | Pass, exit 0 |
| `bun run build` | Pass, exit 0 — 30 static pages generated, `/api/contact` dynamic |
| `bun run resume:pdf` twice | Byte-identical SHA-256 (`89E857BC…BF95559`), 1 page, 8,177 bytes |
| Production server (`next start -p 3107`) | Starts clean; `/`, `/manifest.webmanifest`, `/krish-goyal-resume.pdf` return 200 |

### Browser regression (Playwright, production build)

- 22 routes requested: 8 top-level pages + 14 case studies. All returned `200`; the custom 404 returned `404` with its own page.
- 22 routes at 375 px and 1440 px: no console errors, warnings or page errors, including after scrolling to the bottom.
- Horizontal overflow scan at 320/375/390/768/1024/1440: zero overflowing documents across `/`, `/about`, `/journey`, `/open-source`, `/lab`, `/contact`, `/resume`, `/work` and case studies.
- SVG text audit at 320/375/768: no text outside its viewBox and no text overflowing its container rectangle.
- Mobile navigation at 320/375/768: opens, closes on Escape, navigates to `/work`; no dialog overflow.
- Keyboard: first Tab reaches "Skip to content"; `/` opens the command palette, focuses the input, filters results and closes on Escape.
- Contact form: empty submit shows four inline errors and focuses the name field; a valid submit without `RESEND_API_KEY` shows the real failure panel with `mailto:` and copy fallbacks; a mocked `200` shows the success panel and "Send another message" restores the form.
- `/api/contact`: `415` for non-JSON, `400` for malformed JSON, `400` with field errors for invalid input, `400` for over-long messages, `503` when unconfigured, `429` after 5 requests in the window with `Retry-After: 600`.
- Résumé: `/krish-goyal-resume.pdf` returns `200`, `application/pdf`, 8,177 bytes, `%PDF-` header; the download link points at the static file with the expected filename.
- Reduced motion: `prefers-reduced-motion: reduce` disables marquee, route scan, flow dashes and other loops, and the WebGL canvas is not mounted.

### Measured page weight (production server, cold cache, 1440 px)

| Route | Transfer | JS | CSS | Fonts | DOMContentLoaded |
| --- | --- | --- | --- | --- | --- |
| `/` | 424.7 KB | 241.9 KB | 15.7 KB | 109.3 KB | 273 ms |
| `/work` | 415.6 KB | 241.9 KB | 15.7 KB | 109.3 KB | 176 ms |
| `/contact` | 432.4 KB | 241.9 KB | 15.7 KB | 109.3 KB | 73 ms |
| `/resume` | 439.0 KB | 244.2 KB | 15.7 KB | 109.3 KB | 161 ms |
| `/open-source` | 427.4 KB | 241.9 KB | 15.7 KB | 109.3 KB | 61 ms |

These are local measurements from a production build on this machine, not Lighthouse scores or field data. They will vary by host, network and device.

## 3. Remaining limitations

- **Resend delivery needs credentials.** Live email requires `RESEND_API_KEY` and a verified sender domain (`CONTACT_FROM_EMAIL`). Resend's shared `onboarding@resend.dev` sender only delivers to the account owner, so it is suitable for smoke tests only. Until configured, the route returns `503` and the UI offers direct email, a `mailto:` draft and copy-to-clipboard.
- **Rate limiting is best-effort.** The per-IP window lives in memory, so it is per warm serverless instance and resets on cold starts. The honeypot and minimum-fill checks are the durable layers; no external store was added to keep the free tier and avoid new infrastructure.
- **No Lighthouse/Core Web Vitals field run** was possible in this environment. Page weight and load timings above are local lab numbers.
- **CI was updated but not executed here.** The workflow now diff-checks the PDF and smoke-tests the PDF route; it needs a push to run.
- **Vercel project settings are account-side.** The repo contains `vercel.json` and documented environment variables, but the stale project configuration on the existing Vercel team must be corrected in the dashboard before the first deployment succeeds.
- **Docker was not run locally** (Docker is unavailable in this environment). The Dockerfile and CI container job are unchanged in approach.
- **PDF typography** uses standard PDF Helvetica so the file stays small and dependency-free; it is visually consistent with the résumé page but not a pixel-identical render of it.
