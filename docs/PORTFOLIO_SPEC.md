# Portfolio website requirements

Current implementation contract. Historical decisions and checks are in [the project record](PORTFOLIO_RECORD.md); claim provenance belongs in [the evidence register](EVIDENCE_REGISTER.md).

## Pages and routes

The top navigation order is Home `/`, Work `/work/`, Experience `/experience/`, Background `/background/`, Contact `/contact/`. The site also provides the legacy `/case-studies/` redirect. The `/layout-options/` comparison page was removed on 2026-12-16 at Diego's request. `src/main.jsx` redirects old homepage fragments and the old case-study fragment to Work. The site deploys beneath `/Diego-Guevara-Portfolio/` on GitHub Pages; `siteHref` generates relative site URLs.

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

All ten routes use the same seven-section case study template and retain their existing source links and media. Work is a concise hub that links to dedicated pages, with six core cases and a separate earlier-work/coursework group. Direct refresh at each static entry must work. Legacy Work and case-study project fragments redirect to the corresponding dedicated route.

## Home and project navigation

Home leads with Diego's NJIT Business & Information Systems identity, the headline in `src/content/site.json`, the introduction, work and résumé actions, four capabilities, and the availability/contact/profile links. The project landscape remains. `site.flagshipProjectId` selects the featured card from `src/content/projects.json`; it currently selects Echo Mountain V3 and uses existing real screenshots. Do not imply a playable V3 browser build or publish a video path without an asset.

On desktop, the hub and case studies share a persistent project directory, with six core projects and a compact expandable earlier-work/coursework group. Dedicated pages add a separate in-page section panel. The two panels stay together below the site header; the directory scrolls independently on short screens so Development and Evidence remain reachable. Mobile and tablet use a compact native selector and wrapping section links. The top-level navigation order is unchanged. Detailed AI collaboration notes remain maintenance evidence; public pages retain concise attribution.


## Design and content constraints

Use the navy/silver variables and system typography in `src/style.css`, existing spacing/button patterns, legible contrast, and mobile layouts without horizontal overflow. Respect `prefers-reduced-motion`. Preserve résumé, social, contact, and existing Work links. Content data is centralized in `site.json`, `projects.json`, `project-pages.json`, `case-studies.json`, and `engineering.json`; do not claim unverified outcomes or invent media. Use [the case study standard](CASE_STUDY_TEMPLATE.md) and [acceptance criteria](ACCEPTANCE_TESTS.md) for revisions.

## Reference-inspired Work workspace

The Work index uses a scoped light slate canvas, white cards, indigo controls and dark shared header. `src/content/workspace.json` configures the four inline project choices, KPI labels/verification notes and twelve-section index. `src/WorkHub.jsx` composes the project switcher, scrollspy table of contents, metadata, interactive structured architecture blocks and editorial body from existing case-study data. The query parameter `project` preserves selection across refresh/back; dedicated static project URLs and legacy redirects remain available. Desktop uses a sticky section index; tablet/mobile use a horizontal sticky jump bar. The other pages retain the existing design tokens. Reference-only project names and unverified metrics are not published as portfolio claims.
