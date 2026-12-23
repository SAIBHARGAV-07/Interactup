# InteractUp Reimagined

InteractUp Reimagined is a modern, interactive youth opportunity and community platform. It explores how students, young professionals, colleges, brands, and communities can connect through opportunities, leadership, innovation, and collaboration.

This website reimagines InteractUp for the **InteractUp Nexus National Hackathon**. Its opportunity listings and program concepts are illustrative demonstrations; they should not be mistaken for verified live opportunities or confirmed programs.

## Table of contents

- [Project features](#project-features)
- [Routes](#routes)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Build and validation](#build-and-validation)
- [Deploying to Vercel](#deploying-to-vercel)
- [Implementation notes and limitations](#implementation-notes-and-limitations)
- [Design philosophy](#design-philosophy)
- [Credits and AI disclosure](#credits-and-ai-disclosure)
- [Future possibilities](#future-possibilities)

## Project features

- Responsive homepage, shared navigation, and footer.
- About page with an overview of the organization and its focus.
- Opportunities explorer with search, category and type filters, result counts, and detail dialogs.
- Community and initiatives pages with interactive sections and illustrative content.
- **Find Your Path**, a local, rule-based recommendation experience that uses selected interests, goals, and experience level.
- **SpeakUp Studio**, with categorized speech prompts, a 30-second practice timer, and a user-led self-assessment.
- **Campus Connect**, describing ways campus communities could engage.
- Dedicated pages for colleges and brands to explore potential collaboration.
- Contact enquiry form that validates input and prepares a copyable summary.
- Responsive layouts, Framer Motion reveals, locally stored photography, and reduced-motion support.
- Accessible navigation and controls, semantic page structure, visible focus states, and labeled form inputs.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/opportunities` | Opportunities |
| `/community` | Community |
| `/initiatives` | Initiatives |
| `/journey` | Find Your Path |
| `/speakup` | SpeakUp Studio |
| `/campus-connect` | Campus Connect |
| `/colleges` | For Colleges |
| `/brands` | For Brands |
| `/contact` | Contact |
| Any unmatched path | Custom not-found page |

## Technology stack

- **React** and **React DOM** for the user interface.
- **Vite** and the React Vite plugin for development and production builds.
- **JavaScript (ES modules and JSX)** for application code.
- **React Router DOM** for client-side routing.
- **Tailwind CSS v4**, integrated using `@tailwindcss/vite`; the application also uses its existing custom CSS architecture.
- **Framer Motion** for purposeful interface reveals and transitions.
- **Lucide React** for interface icons.
- **Oxlint** for linting.

The project does not require a separate backend service or environment variables to run.

## Project structure

```text
interactup-reimagined/
├── public/
│   ├── images/                # Locally served editorial photography
│   ├── icons.svg
│   └── interactup-favicon.svg
├── src/
│   ├── assets/                # Imported application assets
│   ├── components/
│   │   ├── about/             # About-page sections
│   │   ├── common/            # Shared buttons, photography, and reveal components
│   │   ├── community/         # Community-page sections
│   │   ├── initiatives/       # Initiative-page sections
│   │   ├── layout/            # Global navigation and footer
│   │   ├── opportunities/     # Opportunity explorer and detail dialog
│   │   └── sections/          # Reusable homepage sections
│   ├── data/                  # Page copy, opportunity examples, and photo metadata
│   ├── hooks/                 # Shared React hooks, including page metadata
│   ├── layouts/               # Shared route layout
│   ├── pages/                 # Route-level page components and page styles
│   ├── styles/                # Shared layout and visual-system styles
│   ├── App.css
│   ├── App.jsx                # Route definitions
│   ├── index.css              # Tailwind import and global styles
│   └── main.jsx               # Application entry point
├── index.html
├── package.json
├── package-lock.json
├── vercel.json                # SPA route fallback
└── vite.config.js
```

## Getting started

In PowerShell or another terminal, replace `<repository-url>` with the confirmed GitHub clone URL:

```powershell
git clone "<repository-url>"
cd interactup-reimagined
npm install
npm run dev
```

Open the development URL printed in the terminal. Vite commonly uses `http://localhost:5173/`; if that port is already in use, Vite will report the alternate URL.

## Build and validation

Run the available lint and production-build scripts:

```powershell
npm run lint
npm run build
```

To serve the production build locally after building:

```powershell
npm run preview
```

The preview URL is printed in the terminal.

## Deploying to Vercel

1. Import the confirmed GitHub repository into Vercel.
2. Set the **Framework Preset** to **Vite**.
3. Use the project root as the **Root Directory**.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. No environment variables are currently required.

The included `vercel.json` rewrites application paths to `/index.html`, allowing React Router routes to load directly and on refresh. No live deployment URL is listed because one has not been provided or verified.

## Implementation notes and limitations

- The six opportunity entries are explicitly labeled illustrative demos. They are not verified live listings and do not have confirmed eligibility or application destinations.
- The contact form validates fields and prepares a copyable enquiry summary. It does **not** send messages; there is no verified official email address or delivery endpoint configured.
- Find Your Path uses transparent local JavaScript rules. It is not AI-powered and does not send user selections to a service.
- SpeakUp Studio generates prompts locally. Its timer and reflection are for practice; it does not record audio or automatically score speech.
- The application is frontend-first. It currently has no backend authentication, database, user accounts, or server-side enquiry storage.
- Campus, college, brand, and initiative content describes concepts and possible collaboration, not confirmed partners, programs, events, or outcomes.

## Design philosophy

The visual system balances Arctic Blue, Electric Indigo, and Neo Cyan with Midnight Navy contrast. Cinematic, youth-focused photography, editorial typography, varied section compositions, and purposeful interactions help the experience feel expressive without sacrificing readability. Layouts are designed to adapt across screen sizes, and motion is kept considerate of reduced-motion preferences.

## Credits and AI disclosure

- **ChatGPT** assisted with planning, architecture, content direction, implementation prompts, and review.
- **GitHub Copilot** provided coding assistance and implementation support.
- The developer supervised the work and made project decisions, including testing and review.

## Future possibilities

Potential future work, not currently implemented, could include:

- A backend delivery endpoint for contact enquiries.
- Verified, maintained live opportunity listings and application destinations.
- Confirmed organization and partner information.
- User accounts and personalized opportunity tracking.
- Analytics and a content-management workflow.
