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
| `/work/alpfa-points/` | ALPFA NJIT App |
| `/work/zipheatmap/` | ZipHeatMap |
| `/work/echo-mountain-v1/` | Echo Mountain V1 |
| `/work/personal-portfolio/` | Personal Portfolio |
| `/work/rps/` | Rock, Paper, Scissors |

All ten routes show a three-part I did / Result / Proof summary before the seven-section case study and retain their existing source links and media. Where no approved public evidence is available, Proof states that limit. Work is a concise hub that links to dedicated pages, with six core cases and a separate earlier-work/coursework group. Direct refresh at each static entry must work. Legacy Work and case-study project fragments redirect to the corresponding dedicated route.

## Home and project navigation

Home leads with Diego's NJIT Business & Information Systems identity, the headline in `src/content/site.json`, the introduction, work and résumé actions, four capabilities, and the availability/contact/profile links. The project landscape remains. `site.flagshipProjectId` selects the featured card from `src/content/projects.json`; it currently selects Echo Mountain V3 and uses existing real screenshots. Do not imply a playable V3 browser build or publish a video path without an asset.

The Work hub offers a project selector and a short preview leading to each dedicated route. Dedicated pages retain the core project directory and a separate in-page section panel; the directory scrolls on short desktop screens, and mobile/tablet use a native selector with wrapping section links. The top-level navigation order is unchanged. Detailed AI collaboration notes remain maintenance evidence; public pages retain concise attribution.


## Design and content constraints

Use the navy/silver variables and system typography in `src/style.css`, existing spacing/button patterns, legible contrast, and mobile layouts without horizontal overflow. Respect `prefers-reduced-motion`. Preserve résumé, social, contact, and existing Work links. Content data is centralized in `site.json`, `projects.json`, `project-pages.json`, `case-studies.json`, and `engineering.json`; do not claim unverified outcomes or invent media. Use [the case study standard](CASE_STUDY_TEMPLATE.md) and [acceptance criteria](ACCEPTANCE_TESTS.md) for revisions.

## Work preview

The Work index uses the navy/silver design and a ten-project selector. The selected card presents Diego's role, one qualified outcome/status, one source link when available, and the dedicated case-study action. It does not repeat the seven-section case study or provide a second section index. `src/content/workspace.json` holds selector icons; `case-studies.json` holds the concise summaries. The `project` query parameter preserves selection across refresh and back navigation. Dedicated static URLs and legacy redirects remain available.

The homepage keeps Echo Mountain V3 as the technical feature and provides direct text links for Pledge Reminder Automation and Registration Reconciliation alongside the image-led selected work. The Background page includes a dated Echo Mountain QA example with its manual-review limitation.
