<div align="center">

<img src="docs/systems-in-motion.webp" width="1200" alt="The portfolio’s crimson Signal Lens against a near-black technical grid." />

<h1>Systems in Motion</h1>

<p><strong>Krish Goyal · Software Engineer · Systems Builder</strong></p>

<p>I build full-stack products, backend services, and applied AI systems.<br />This portfolio opens up the architecture, trade-offs, and validation behind the work.</p>

<p>
  <a href="#selected-work"><strong>Explore the work</strong></a> &nbsp;·&nbsp;
  <a href="public/krish-goyal-resume.pdf"><strong>Résumé PDF</strong></a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/krish-goyal-b58a31320/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="#run-locally">Run locally</a>
</p>

</div>

---

## Selected work

The portfolio brings together **14 case studies**, **8 merged upstream pull requests**, and **3 interactive lab experiments**.

| Project | Inside the system | Source |
| :--- | :--- | :--- |
| **NovaForms** | A configurable form builder with server-enforced visibility rules and a shared export pipeline for CSV, Excel, and PDF. | [Repository](https://github.com/goyalk01/novaforms) |
| **PayLoom** | A payment backend that verifies webhooks, handles duplicate events, and reconciles payments in database transactions. | [Repository](https://github.com/goyalk01/PayLoom) |
| **APAC** | An AI-assisted orchestrator with bounded dependency cascades, execution events, and an undo log. | [Repository](https://github.com/goyalk01/APAC) |
| **SteadyAI** | An upstream contribution to the FastAPI migration, with contract tests that compare response shapes and status codes. | [Merged PR](https://github.com/pranjalchirmade09326-hash/SteadyAI/pull/1) |
| **MP Surya-Drishti** | A rooftop segmentation prototype that stitches overlapping inference tiles with Gaussian weights. | [Repository](https://github.com/goyalk01/MP-Surya-Drishti) |

[Flagship case study content](src/content/projects.flagship.ts) · [Project archive](src/content/projects.archive.ts) · [Open-source contribution record](src/content/contributions.ts)

## Explore the portfolio

| Page | What you can do |
| :--- | :--- |
| `/` | Meet the **Signal Lens**, then browse flagship work and the engineering process behind it. |
| `/work` | Search and filter all 14 projects. Open a case study to replay payment events, step through a pipeline, or inspect a tiled segmentation example. |
| `/open-source` | Trace merged upstream contributions through repository diagrams. Work in owned repositories has its own count. |
| `/lab` | Explore the signal field, bounded cascade, and motion bench. |
| `/about` and `/journey` | Get to know my toolkit, working approach, and milestones. |
| `/resume` and `/contact` | Print or download my résumé, compose an email draft, or connect directly. |

Press <kbd>/</kbd> or <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd> to open the keyboard command palette.

## How the site is built

- **Rendering.** Next.js 16.5 App Router, React 19, strict TypeScript, and Tailwind CSS v4. Every page is prerendered; there is no server endpoint.
- **Motion.** GSAP and ScrollTrigger share a ticker with Lenis. Touch devices and visitors who prefer reduced motion get native scrolling.
- **Signal Lens.** The hero starts with an SVG. The React Three Fiber scene loads after idle on desktop and touch devices, whenever the hero is visible, WebGL is available, and reduced motion is not requested.
- **Onyx Red.** Near-black surfaces, crimson lines, and rose highlights carry through the interface and diagrams. Typography uses self-hosted Space Grotesk, Inter, and JetBrains Mono.

## Run locally

Use **Bun 1.5.0** and **Node.js 20.9+**. Run these commands from the repository root.

```bash
bun install --frozen-lockfile
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). You can browse the portfolio, download the résumé and compose a contact email without an API key.

| Command | Purpose |
| :--- | :--- |
| `bun run lint` | Run ESLint. |
| `bun run typecheck` | Generate Next.js route types and check TypeScript. |
| `bun run build` | Create a production build. |
| `bun run start` | Serve the production build. |
| `bun run resume:pdf` | Regenerate the committed, one-page résumé PDF from the content modules. |

## Configure and deploy

Copy [`.env.example`](.env.example) to `.env.local` when configuring a public URL. Use the same setting on your production host.

| Variable | When to set it |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Set the public origin before building so canonical URLs, the sitemap, and other site metadata point to your domain. The local fallback is `http://localhost:3000`. |

The contact form is **mailto-only**. It validates the fields in the browser, then opens the visitor's email app with a prefilled draft to the public address. No message is sent by the site, no email credentials are needed, and the direct address plus a copy-draft fallback remain available when a device has no mail handler.

**Vercel.** Import the repo with this Next.js app as the project root, set the environment variables, and deploy. [`vercel.json`](vercel.json) pins the Bun install and build commands.

**Docker.** Build the included image and serve on port 3000.

```bash
docker build -t systems-in-motion .
docker run --rm -p 3000:3000 systems-in-motion
```

Pass `--build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.example` when building for a public domain. The current container image serves the app but omits the static résumé PDF.

**CI.** GitHub Actions runs type checks, linting, PDF reproducibility checks, and production smoke tests. It also builds the Docker image. [Workflow](.github/workflows/ci.yml)

## Where to edit

| Path | What lives there |
| :--- | :--- |
| [`src/content/`](src/content) | Profile, case studies, contributions, and journey milestones. |
| [`src/app/`](src/app) | Routes, site metadata, and global styles. |
| [`src/components/`](src/components) | The site shell, motion primitives, diagrams, and interactive demos. |
| [`src/lib/palette.ts`](src/lib/palette.ts) | Three.js colors mirrored from the Onyx Red CSS tokens. |
| [`scripts/generate-resume.ts`](scripts/generate-resume.ts) | The reproducible résumé PDF generator. |

See the [Onyx Evolution report](docs/final-report.md) for implementation notes and the recorded browser checks.

---

<div align="center">

<strong>Krish Goyal</strong><br />
<a href="https://github.com/goyalk01">GitHub</a> &nbsp;·&nbsp;
<a href="https://www.linkedin.com/in/krish-goyal-b58a31320/">LinkedIn</a> &nbsp;·&nbsp;
<a href="mailto:goyalk0109@gmail.com">Email</a>

</div>
