# Dhanush Kumar B — Portfolio 2.0 (`CRIMSON NOIR`)

> **Beyond the Code.** — Personal developer portfolio web application engineered for **Dhanush Kumar B** using Next.js App Router, TypeScript (strict mode), Tailwind CSS v4, and Motion.

---

## Brand Identity

- **Design Identity:** Crimson Noir
- **Brand Monogram:** `DK`
- **Brand Palette:**
  - Warm Ivory: `#EEEBDD`
  - Crimson Red: `#CE1212`
  - Deep Burgundy: `#810000`
  - Charcoal Black: `#1B1717`
- **Typography:** `Space Grotesk` (headings), `Geist` (body), `JetBrains Mono` (technical metadata & terminal)

---

## Features

- **Dual-Theme System (Dark Default + Light + System):** Persistent theme preference via `localStorage`, zero-flash initial head script, and synchronized browser `theme-color`.
- **Complete App Router Architecture:**
  - `/` — Full scrollable homepage (`01 / INTRODUCTION` through `08 / LET'S CONNECT` + Career Highlights Bento Grid)
  - `/about` — Academic background, developer dossier, and engineering philosophy
  - `/projects` — Flagship projects showcase
  - `/projects/agricare-ai` — AgriCare AI case study with interactive conceptual workflow (`Crop Image → AI Prediction → Grad-CAM Visualization → Severity Estimation → Report`)
  - `/projects/car-to-car-emergency` — Car-to-Car Emergency System case study with interactive 3-vehicle 1 km cascading alert demonstration
  - `/experience` — Internships (strictly separated from trainings), technical training programs, education, and Engineering Journey timeline
  - `/achievements` — NPTEL Programming in Java (Elite + Gold, Top 1%, College Topper), 600+ LeetCode problems, Innovation Day Award
  - `/certifications` — Filterable Oracle, HackerRank, and NPTEL credentials with details dialog
  - `/resume` — Inline preview, fullscreen toggle, and byte-for-byte original PDF download (`DHANUSH_KUMAR_B_Main_Resume.pdf`)
  - `/contact` — Direct contact actions, copy email, Zod-validated inquiry form with honeypot & honest email-client fallback
  - Custom `404` page (`404 — Lost in the code.`)
- **Interactive Developer Workspace Tools:**
  - **Global Command Palette (`Ctrl+K` / `⌘K`):** Search pages, sections, projects, skills, achievements, themes, and external links.
  - **Simulated Developer Terminal (`visitor@dhanush:~$`):** 18 commands (`help`, `whoami`, `skills`, `projects`, `theme dark`, `theme light`, etc.), Up/Down history, and Tab completion.
  - **Recruiter Quick-View:** One-click executive summary modal.
  - **Ask DK Assistant:** Grounded automated portfolio assistant using a local structured knowledge base by default and optional server-side Google Gemini integration (`GEMINI_API_KEY`).
  - **Developer Activity Dashboard:** Server-cached public GitHub API integration (`Dhanush-hub-alt`) with transparent language-share methodology and honest rate-limit/offline fallbacks alongside resume-verified LeetCode metrics.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`src/app/globals.css`)
- **Icons & Motion:** `lucide-react`, `motion` (`motion/react`)
- **Validation:** `zod`
- **Testing:** Vitest + React Testing Library + Playwright

---

## Folder Structure

```text
├── public/
│   ├── documents/DHANUSH_KUMAR_B_Main_Resume.pdf   # Byte-for-byte original resume PDF
│   └── images/
│       ├── branding/crimson-noir-palette.png       # Original Color Hunt palette asset
│       └── profile/profile-photo.jpg               # Byte-for-byte original profile portrait
├── src/
│   ├── app/                                        # App Router pages, API routes, metadata, 404
│   ├── components/                                 # Reusable UI, navigation, hero, sections, overlays
│   ├── config/                                     # portfolio.ts, navigation.ts, theme.ts
│   ├── data/                                       # skills, projects, experience, education, certs
│   ├── lib/                                        # validation, github, assistant, contact, security
│   └── types/                                      # Centralized TypeScript interfaces
├── tests/
│   ├── unit/                                       # Vitest unit & component tests
│   └── e2e/                                        # Playwright browser tests
├── CONTENT_GUIDE.md
├── DESIGN_SYSTEM.md
├── vercel.json
└── .env.example
```

---

## Local Development & Verification

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Type check, lint, unit tests, and production build
npm run typecheck
npm run lint
npm test
npm run build

# 4. Run Playwright E2E tests (requires Chromium installed via npx playwright install)
npm run test:e2e
```

---

## Environment Variables (`.env.example`)

All environment variables are **optional**. The core portfolio, Resume viewer, Command Palette, Developer Terminal, Contact `mailto:` fallback, and Ask DK local knowledge-base assistant work with zero API keys configured.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical production URL for metadata, `sitemap.xml`, and `robots.txt` |
| `GITHUB_TOKEN` | Optional | Server-side GitHub PAT to increase `/api/github` rate limits |
| `GEMINI_API_KEY` | Optional | Enables server-side Gemini responses in Ask DK (`GEMINI_MODEL` defaults to `gemini-2.5-flash`) |
| `EMAIL_API_KEY` | Optional | Resend API key for server-side contact email delivery |
| `CONTACT_TO_EMAIL` | Optional | Recipient address when `EMAIL_API_KEY` is configured |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address when `EMAIL_API_KEY` is configured |

Never commit `.env` or `.env.local` to Git.

---

## Updating Assets & Content

- **Content:** See [`CONTENT_GUIDE.md`](./CONTENT_GUIDE.md) for adding verified skills, projects, internships, or certificates via `src/config/portfolio.ts` and `src/data/*.ts`.
- **Profile Photograph:** Replace `public/images/profile/profile-photo.jpg` (or update `PROFILE.profilePhotoPath` in `src/config/portfolio.ts`).
- **Resume PDF:** Replace `public/documents/DHANUSH_KUMAR_B_Main_Resume.pdf` (keeping the original untouched PDF) or update `PROFILE.resumePath`.

---

## Deployment (Vercel Recommended)

1. Push the repository to GitHub (do not overwrite your existing `Dhanush-hub-alt.github.io/Portfolio/` deployment).
2. Import the repository in Vercel (`vercel.json` is preconfigured for Next.js).
3. Add `NEXT_PUBLIC_SITE_URL` and any optional server-side environment variables in Vercel Project Settings.
4. Deploy with HTTPS and custom domain configuration.

> **Note on GitHub Pages:** GitHub Pages serves static files only and does **not** run Next.js server-side API routes (`/api/github`, `/api/assistant`, `/api/contact`). Vercel (or another Node/Edge host) is required for server API functionality.

---

## Known Limitations & Pending Verification

- **NPTEL Cloud Computing:** Award tier (`Elite` vs. `Elite + Silver`) is inconsistent across two sections of the source resume and is intentionally left unspecified until verified against the original certificate.
- **Oracle Certification:** Preserves the resume wording (`OCI - Oracle Cloud Infrastructure by AI Foundation`) pending original certificate upload.
- **Project Repositories & Live Demos:** Public GitHub repo URLs and live deployment links for AgriCare AI and the Car-to-Car Emergency System are omitted until verified.
- **Internship Dates & Responsibilities:** Specific start/end dates and task bullets are omitted because they are not listed in the source resume.
