# InteractUp Reimagined

**InteractUp Reimagined** is a responsive website reimagining created for **InteractUp Nexus — National Hackathon, Website Reimagination Challenge**. It brings community information, opportunity themes, and small interactive experiences into one navigable frontend for students, young professionals, colleges, companies and partners, and communities.

The project addresses a discoverability opportunity: people exploring a youth organization should be able to understand its communities and described pathways, find a relevant place to start, and distinguish current official services from concepts demonstrated by this website. The vision is a clear, welcoming digital entry point to connect, practice, learn, and explore—built as a foundation that can later connect to verified organization services.

> **Scope note:** This is a frontend reimagining, not an official InteractUp service. Program descriptions are reference-derived and do not verify current availability, eligibility, schedules, partners, or openings.

## Table of contents

- [Experience and features](#experience-and-features)
- [Routes](#routes)
- [Design philosophy](#design-philosophy)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Local setup](#local-setup)
- [Testing and quality assurance](#testing-and-quality-assurance)
- [Demo boundaries and future integrations](#demo-boundaries-and-future-integrations)
- [Deployment](#deployment)
- [Responsible AI and attribution](#responsible-ai-and-attribution)
- [Conclusion](#conclusion)

## Experience and features

### Discover InteractUp

- **Home** introduces the reimagined experience through sections about the community, audiences, pathways, initiatives, campus engagement, speaking practice, and related concepts. Links lead into the relevant pages and local demos.
- **About** presents the organization’s public-facing story, mission, vision, values, and ecosystem descriptions. These are editorial summaries, not independently verified organizational records.
- **Initiatives / Ecosystems** presents the ecosystems named in the reference content. Selectable stages provide a conceptual progression; they do not represent a required official process or guarantee of outcomes.
- **Community** describes audience and participation themes and includes an interactive, conceptual journey selector. Its content does not confirm specific events or services.

### Explore pathways and partnerships

- **Live Projects / Opportunities** provides searchable, filterable pathway summaries, category and type filters, result counts, and detail dialogs. The entries describe project themes; they are not verified active openings and the site does not accept applications. `/opportunities` is a compatibility alias for this page.
- **Campus Connect** summarizes six college partnership areas described in the reference content, offers a working FAQ accordion, and links to the contact page and an external contact channel. It does not confirm an active campus program.
- **For Colleges** and **For Brands** provide informational collaboration themes and internal navigation to relevant sections. They do not claim current partnerships or accept proposals through a backend.
- **Builder Lab / Startup Launchpad** is an informational overview of Startup Launchpad, Mind Nutrients, and Blueprint Syndicate themes. It does not provide an active cohort, application, or project workspace.
- **Leadership** explains the need for a current, confirmed roster. It intentionally does not invent names, roles, or biographies.

### Practice and create locally

- **Find Your Circle / Journey** asks users to select a profile, priority, and weekly time commitment, then provides local rule-based links to starting points on this site. It does not create an account or save answers to a service.
- **SpeakUp Studio** offers topic categories, locally selected prompts, a 30-second start/pause/reset timer, **live voice capture** via the browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) with an editable manual transcript fallback, **instant delivery feedback** (score out of 5, word count, speaking pace in WPM, filler-word detection, and actionable tips), and personal self-ratings with a reflection. Audio is processed locally in the browser and is never uploaded.
- **LinkedIn Portfolio Builder** creates a live text draft from user-entered details and supports clipboard copy and reset. The draft stays in the page state; it is not saved to an account or published to LinkedIn.
- **Streak Arena** demonstrates a counter with milestone labels and a reset action. It is local page state, not an official streak, leaderboard, achievement, or certificate.

### Understand the prototype

- **Community Live Archive** is a filterable preview with six illustrative scenes. The images are not verified event photographs, and no live media archive is connected.
- **Member Portal** and **Admin Console** explain the authentication, authorization, privacy, and data requirements for future official services. Neither page provides a fake login or administrative controls.
- **Contact** validates an enquiry form and prepares a copyable summary. The form does not send or store a message. External contact links are separate from this local form.
- A custom **404 page** handles unknown routes.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home and experience overview |
| `/about` | About, mission, vision, values, and ecosystem overview |
| `/live-projects` | Searchable Live Projects and pathway summaries |
| `/opportunities` | Compatibility alias for `/live-projects` |
| `/initiatives` | Ecosystem directory and conceptual progression |
| `/community` | Community audiences, pathways, and stage selector |
| `/community-archive` | Filterable illustrative archive preview |
| `/journey` | Find Your Circle local recommendation quiz |
| `/speakup` | Speaking prompt, timer, and self-reflection |
| `/campus-connect` | Campus partnership themes and FAQ |
| `/colleges` | College collaboration information |
| `/brands` | Brand and corporate collaboration information |
| `/builder-lab` | Startup Launchpad, Mind Nutrients, and Blueprint Syndicate overview |
| `/portfolio-builder` | Local introduction-draft builder |
| `/streak-arena` | Local counter demonstration |
| `/leadership` | Leadership and governance information boundary |
| `/member-portal` | Member portal service-boundary information |
| `/admin-console` | Admin authorization-boundary information |
| `/contact` | Enquiry validation and copyable summary |
| Any unmatched path | Custom 404 page |

The shared sidebar marks the active route. On smaller screens, navigation is presented through an open/close menu that supports Escape and closes after navigation. React Router handles browser history. The shared layout resets scroll on route changes while honoring in-app hash destinations.

## Design philosophy

The visual direction is **Celestial Night — Blue & Gold**: Deep Space Navy, Midnight Blue, Royal Blue, Steel Blue, Antique Gold, Light Gold, Warm White, and Silver Blue. All pages and inner surfaces use cohesive dark navy backgrounds with high-contrast cream/silver typography and gold accents (no jarring white blocks). A custom geometric SVG **InteractUp logo** (`src/components/common/BrandLogo.jsx` and `public/interactup-favicon.svg`) replaces the plain monogram in the sidebar, footer, and browser tab.

Cormorant Garamond headings pair with DM Sans body text. Smooth **Framer Motion page transitions** animate route changes, and buttons, tabs, and filter pills include subtle hover and press micro-interactions. Focus-visible styling, semantic controls and labels, live feedback regions, keyboard-operable controls, and reduced-motion handling are included. These are accessibility-minded implementation choices, not a claim of formal WCAG conformance.

## Technology stack

Versions below match the current project manifest.

| Technology | Use |
| --- | --- |
| React `19.3.1` and React DOM | Component-based interface and page composition |
| JavaScript (ES modules and JSX) | Application language |
| Vite `8.4.5` and `@vitejs/plugin-react` | Local development and production bundling |
| React Router DOM `7.18.8` | Client-side routes, navigation, and shared layout |
| Tailwind CSS `4.3.5` with `@tailwindcss/vite` | Tailwind v4 integration; the design also uses project-authored CSS |
| Framer Motion `15.0.3` | Selected transitions and reveal effects |
| Lucide React `1.96.0` | Interface icons |
| Oxlint `1.98.0` | Static linting |
| Playwright Test `1.66.1` | Chromium end-to-end browser tests |

The stack supports reusable UI, client-side navigation, fast local iteration, and browser-based verification without adding a server or database. The application is frontend-only; it does not require environment variables to run.

## Architecture

- `src/main.jsx` mounts the React application and imports global CSS.
- `src/App.jsx` defines the `BrowserRouter` route tree. Route pages are lazy-loaded beneath the shared `MainLayout`.
- `src/layouts/MainLayout.jsx` provides the shared navigation, main-content region, footer, loading fallback, and route/hash scroll behavior.
- `src/components/` contains reusable page sections, shared UI, navigation, and feature-specific controls.
- `src/pages/` contains route-level page components and page-specific styles. Interactive demo state is implemented in the relevant page or feature component with React state; no global state service is used.
- `src/data/` holds pathway descriptions, ecosystem and audience content, local prompt/quiz data, external link definitions, and image metadata.
- `src/index.css` defines Tailwind v4 integration, typography, and shared design tokens. `src/styles/` contains shared layout, cinematic, and Celestial Night styling; page CSS remains near its corresponding page.
- `playwright.config.js` runs the browser tests against a local Vite server on port `4173`. `vercel.json` provides a single-page-app rewrite for client-side routes.

There is no API layer, database, authentication system, or server-side form handling in this repository.

## Project structure

```text
interactup-reimagined/
├── public/
│   ├── images/                 # Locally served illustrative .webp images
│   ├── icons.svg
│   └── interactup-favicon.svg
├── src/
│   ├── assets/                 # Imported source assets (includes hero.png)
│   ├── components/
│   │   ├── about/
│   │   ├── common/
│   │   ├── community/
│   │   ├── initiatives/
│   │   ├── layout/
│   │   ├── opportunities/
│   │   └── sections/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── e2e/
│       └── site.spec.js
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.js
├── vercel.json
└── vite.config.js
```

`src/pages` owns route-level experiences; `src/components` groups reusable and page-section UI; `src/styles` holds shared visual foundations; `src/assets` is for assets imported through the build; and `public` serves files such as images and icons directly by URL. Vite, Oxlint, Playwright, npm, and Vercel settings live in the root configuration files shown above.

The repository includes local image files but no separate asset-credit manifest. Do not assume the images are original or free of licensing requirements; confirm applicable rights and attribution before external publication.

## Local setup

Vite `8.4.5` declares Node.js **`^20.19.0 || >=22.12.0`**. Use Node.js `20.19.0` or newer within the 20.x line, or `22.12.0` or newer. The project includes `package-lock.json`; use `npm ci` for a lockfile-based install.

The GitHub repository URL is not configured in this workspace. Replace the marked placeholder with the repository URL when available:

```powershell
git clone "<REPOSITORY_URL>" interactup-reimagined
cd interactup-reimagined
npm ci
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173/`). To lint and create a production build:

```powershell
npm run lint
npm run build
```

To preview the production build locally:

```powershell
npm run preview
```

### Automated browser tests

The configured test script runs the Playwright suite:

```powershell
npm test
```

On a new machine, install the Chromium browser used by the suite once:

```powershell
npx playwright install chromium
```

The suite starts Vite on port `4173`. The current suite has **42 tests** covering route headings and links, runtime and console errors, navigation, selected interactions, and horizontal overflow across five viewport widths. Its checks are described in [Testing and quality assurance](#testing-and-quality-assurance).

## Testing and quality assurance

The current recorded verification is:

- `npm run lint` — passed.
- `npm run build` — passed.
- `npm test` — 42 passed, 0 failed, 0 skipped.
- All 20 page cases (19 application paths plus an unknown-path 404 case) rendered a page heading in Chromium.
- Route/link checks and runtime-exception/console-error checks passed.
- The route suite checked horizontal overflow at **320, 390, 768, 1024, and 1440 px**.
- Interaction tests exercised mobile navigation and history, opportunity search/filter/dialog behavior, Journey validation and reset, Community/Initiative selectors, SpeakUp timer and reflection, archive filters, portfolio copy/reset, Streak Arena actions, Contact validation and clipboard feedback, and FAQ keyboard operation.
- The tests include clipboard success and failure paths for the local copy tools. Member Portal and Admin Console checks confirm that they do not present login forms or admin controls.

These are targeted browser checks, not 100% coverage. Chromium viewport emulation is not a substitute for testing on physical devices or additional browsers. No automated WCAG/contrast scanner is configured as part of this test suite.

## Demo boundaries and future integrations

### Implemented now

The site’s routing, responsive navigation, page content, search and filters, local quizzes and timers, self-reflection, local draft generation, clipboard actions, form validation, FAQ, and explanatory service-boundary pages run in the browser. Page-local state is temporary unless explicitly copied by the user.

### Requires official services or verification

- **Member authentication and accounts** need an authorized identity service, secure account lifecycle, privacy controls, and official member data.
- **Admin operations** need explicit authorization, role-based access, secure backend endpoints, persistent data, and appropriate audit controls. No such controls are implemented here.
- **Contact enquiries** are validated and prepared as copyable text only. They are not delivered to InteractUp unless an authorized delivery service is integrated. The external links are independent of this form.
- **Applications and opportunities** require current official listings and an authorized application destination; this site does not submit applications.
- **Streaks, certificates, and leaderboards** require verified identities and official, persistent participation records. The Streak Arena is a non-persistent local demonstration.
- **Journey recommendations** use local rules and link to pages in this frontend. They are not account-based, AI-generated, or official recommendations.
- **Portfolio generation** formats text locally and does not connect to LinkedIn, save a profile, or publish a post.
- **Archive content** is illustrative. A real archive needs approved media, verified event details, and an authorized publishing source.
- **Program, campus, college, brand, leadership, and partner information** is summarized from reference content. Confirm it with InteractUp before treating it as current or official. No current openings, partnerships, leadership roster, or event record are asserted by this reimagining.

Future integrations should only be added with the organization’s authorization, verified data, appropriate privacy/security controls, and clear user-facing status.

## Deployment

This project is ready to deploy to **GitHub Pages** or **Vercel**.

### GitHub Pages (automated via GitHub Actions)

A workflow is included at `.github/workflows/deploy.yml`. To deploy:

1. Create a new repository on GitHub and push this project:

   ```powershell
   git init
   git add .
   git commit -m "Prepare InteractUp Reimagined for deployment"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```

2. In your GitHub repository, go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds `dist/` and deploys it to GitHub Pages.

### Vercel

For Vercel, configure:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | Project root |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None required by the current frontend |

The repository’s `vercel.json` rewrites application paths to `/index.html`, which supports React Router routes on direct navigation and refresh.

## Responsible AI and attribution

GitHub Copilot and ChatGPT were used as AI-assisted tools for planning, code assistance, debugging/review, and documentation. The project developer remains responsible for implementation decisions, validation, content accuracy, and the final submission.

The repository includes local image assets but does not identify a complete asset source or licensing record. No claim is made that third-party content is original; review asset provenance, rights, and any required credits before publishing.

## Conclusion

InteractUp Reimagined brings community information, described opportunities, and interactive frontend experiences into a unified youth-engagement journey. It makes pathways easier to discover while clearly separating working local demonstrations from official services that still require verified data and authorized integrations. The result is a responsive, maintainable foundation for future collaboration—not a claim that those integrations already exist.
