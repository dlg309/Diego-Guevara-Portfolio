# Portfolio website requirements

Current implementation contract. Historical decisions and checks are in [the project record](PORTFOLIO_RECORD.md); claim provenance belongs in [the evidence register](EVIDENCE_REGISTER.md).

## Pages and routes

The top navigation order is Home `/`, Work `/work/`, Experience `/experience/`, Background `/background/`, Contact `/contact/`. The site also provides `/layout-options/` and the legacy `/case-studies/` redirect. `src/main.jsx` redirects old homepage fragments and the old case-study fragment to Work. The site deploys beneath `/Diego-Guevara-Portfolio/` on GitHub Pages; `siteHref` generates relative site URLs.

Dedicated routes are defined in `src/content/project-pages.json`, rendered by `src/ProjectPage.jsx`, and emitted through `vite.config.js` plus each `work/{slug}/index.html`:

| Route | Display label |
| --- | --- |
| `/work/echo-mountain/` | Echo Mountain V3 |
| `/work/pledge-reminders/` | Pledge Reminder Automation |
| `/work/registration-reconciliation/` | Registration Reconciliation |
| `/work/tempo-ai/` | Tempo AI |
| `/work/customer-studio/` | Group Customer Studio |
| `/work/alpfa-points/` | ALPFA Points System |
| `/work/zipheatmap/` | ZipHeatMap |
| `/work/echo-mountain-v1/` | Echo Mountain V1 |
| `/work/personal-portfolio/` | Personal Portfolio |
| `/work/rps/` | Rock, Paper, Scissors |

The first six have the seven-section case study template; other routes retain their existing project detail rendering. Direct refresh at each static entry must work. Work cards still expand their existing contribution/evidence summaries.

## Home and project navigation

Home leads with Diego's NJIT Business & Information Systems identity, the headline in `src/content/site.json`, the introduction, work and résumé actions, four capabilities, and the availability/contact/profile links. The project landscape remains. `site.flagshipProjectId` selects the featured card from `src/content/projects.json`; it currently selects Echo Mountain V3 and uses existing real screenshots. Do not imply a playable V3 browser build or publish a video path without an asset.

On dedicated pages, a separate project-switching area above the case study links to the six primary projects and All projects. The mobile native selector includes all project routes. The sidebar contains only the seven in-page section links and stays below the site header as the reader scrolls on desktop/tablet. Its height is bounded by the viewport, with internal scrolling on short screens. Mobile section links remain in the page flow. The header and responsive menu keep Home, Work, Experience, Background, Contact. Keep anchor targets and keyboard access aligned with visible headings.

## Design and content constraints

Use the navy/silver variables and system typography in `src/style.css`, existing spacing/button patterns, legible contrast, and mobile layouts without horizontal overflow. Respect `prefers-reduced-motion`. Preserve résumé, social, contact, and existing Work links. Content data is centralized in `site.json`, `projects.json`, `project-pages.json`, `case-studies.json`, and `engineering.json`; do not claim unverified outcomes or invent media. Use [the case study standard](CASE_STUDY_TEMPLATE.md) and [acceptance criteria](ACCEPTANCE_TESTS.md) for revisions.
