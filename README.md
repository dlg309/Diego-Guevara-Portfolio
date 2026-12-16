# Diego Guevara Portfolio

React 19 + Vite portfolio for Diego Guevara's software, data, operations, and applied AI projects. The site is static, with separate HTML entry points and shared React navigation. [Live site](https://dlg309.github.io/Diego-Guevara-Portfolio/).

## Local setup

Use Node `^20.19.0` or `>=22.12.0` and npm (see `package.json`). From the repository root:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To check a production build locally:

```sh
npm run check
npm test
npm run build
npm run preview
```

For browser tests, install the project's Chromium runtime once with `npx playwright install chromium`, then run `npm run test:browser` after building. The browser configuration tests desktop and mobile Chromium against the preview server under `/Diego-Guevara-Portfolio/`. CI installs Chromium and its system dependencies.

Other existing checks: `npm run deadcode`, `npm run assets:check`, `npm audit --audit-level=high`, and `npm run size` after building. `npm run metrics` reports emitted chunk sizes. `npm run lint` runs ESLint (React hooks and accessibility rules) and Stylelint (correctness rules only). `npm run assets:thumbs` regenerates the 640px WebP thumbnails after you add or replace a screenshot in `public/visuals`. Lighthouse CI runs on pull requests and on `main` with the thresholds in `lighthouserc.json`.

## Structure and content

- `src/App.jsx` renders Home, Work, Experience, Background, Contact, and the shared shell. Work is a concise case-study hub with core and earlier/coursework groups.
- `src/ProjectPage.jsx` renders dedicated pages, the persistent project directory/mobile selector, separate in-page index, and seven sections for all ten project routes.
- `src/content/site.json` holds homepage text, capabilities, navigation-related content, experience, contact links, résumé paths, project order, and the flagship project ID.
- `src/content/projects.json` holds the project card content, real media references, and source links. `src/content/project-pages.json` maps dedicated slugs to entries; `src/content/case-studies.json` and `src/content/engineering.json` hold the detailed studies and technical records for all project routes.
- `src/style.css` contains the navy/silver tokens and responsive rules. `public/visuals/` contains public screenshots; `public/` also holds downloadable résumé PDFs. Never publish donor data or private material there.
- `vite.config.js` lists the static HTML build entries. `work/{slug}/index.html` provides direct-refresh support. `src/main.jsx` redirects old project fragments to their dedicated case-study routes.

See [website requirements](docs/PORTFOLIO_SPEC.md), [case study standard](docs/CASE_STUDY_TEMPLATE.md), [evidence register](docs/EVIDENCE_REGISTER.md), [acceptance criteria](docs/ACCEPTANCE_TESTS.md), and [project history](docs/PORTFOLIO_RECORD.md). [Agent instructions](AGENTS.md) apply to coding changes. `docs/USER_RESEARCH.md` retains the pending peer-review script; `docs/DEBLOAT_AUDIT.md` and `docs/UPDATE_VERIFICATION_2026-12-05.md` are dated historical snapshots.

## Images and generated assets

Reference a real public asset using the existing `./assets/` path convention in the content JSON. Provide an accurate `alt` and caption, and add dimensions when available. `npm run check` verifies referenced files and link formats. After editing `docs/resume-one-page.html`, `docs/resume.html`, or `docs/share-preview.html`, run `npm run assets:generate`, review the generated PDFs/social image, and rerun checks. Keep sample and donor data separate.

## Deployment

The GitHub Actions Pages workflow in `.github/workflows/deploy-pages.yml` builds and publishes `dist/` on a push to `main` or manual dispatch. `.github/workflows/verify.yml`, `browser-check.yml`, `debloat-check.yml`, and `codeql.yml` provide the other gates. The relative Vite base supports GitHub Pages' repository subdirectory. Check the live page, direct project routes, media, résumé, and links after deployment. `public/_headers` and `vercel.json` describe policies for other hosts; GitHub Pages does not apply those custom HTTP response headers.
