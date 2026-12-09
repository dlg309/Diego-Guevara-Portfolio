# Portfolio evidence register

Scope: claims and media currently referenced by `src/content/site.json`, `projects.json`, `case-studies.json`, and `engineering.json`. This register distinguishes **file/link exists in this repository** from **outcome independently confirmed**. `npm run check` confirms local asset presence and URL syntax; it does not verify external destinations, historical test results, or operational data. The detailed wording and limitations live in the content files. No donor-level data belongs here.

## Published numbers and outcomes

| Claim appearing on site | Current source and measurement note | Status / next evidence |
| --- | --- | --- |
| University Advancement record completion 30% → 90%, a 60-percentage-point change | `site.json` experience metrics; no redacted before/after denominator or audit sheet in this portfolio. | `TODO [VERIFY]`: define population, dates, calculation, review and approved redacted report. |
| 330 registrations reviewed, 259 matched, 71 missing | `site.json` and Registration Reconciliation case; counts sum to 330, but source sheets are absent. | `TODO [VERIFY]`: redacted match/exception output and matching method. |
| Pledge batch of 30 donors, 30 two-page reminders, 60 merged pages | `site.json` and Pledge case; repository linked at `https://github.com/dlg309/Generate-Pledge-Reminders`, but no anonymized run output here. | `TODO [VERIFY]`: test log or redacted output inventory, input version and review. |
| Echo Mountain V1 57 Node tests | Historical local run described in `docs/PORTFOLIO_RECORD.md`, dated November 12, 2026; project tests linked from `projects.json`. | Historical only; `TODO [VERIFY]` before treating as current main-branch coverage. |
| Echo Mountain V3 41/41 PlayMode and Windows build | Historical QA/status links in `projects.json` and dated record; the case says these were not rerun for current V3. | `TODO [VERIFY]`: inspect exact source run and rerun current build before current acceptance claim. |
| Tempo rebuild 43 unit, 22 embedded-database, 10 mocked browser checks | Linked dated [progress record](https://github.com/dlg309/Tempo-AI-Assistant/blob/44377e92b0eeefce607d8ce2a76adc93b22e7dde/docs/PROGRESS.md); not live-service validation. | Historical branch report; `TODO [VERIFY]`: current branch/checks and live integrations. |
| Harbor Helpers 73 local integration tests and four browser-demo rule checks | Dated `docs/PORTFOLIO_RECORD.md` and `projects.json`; local Flask and public tab-local demo are separate. | `TODO [VERIFY]`: exact team run and present branch before calling counts current. |
| Personal Portfolio 25.5% compressed-JS reduction | Dated measurements and method in `docs/DEBLOAT_AUDIT.md`; predates the expanded case studies. | Historical comparison only; current size caps are `120 kB` JS and `12 kB` CSS gzip in `.size-limit.json`, not a current savings claim. |
| RPS 38 non-browser and 10 Chromium checks, nine move combinations | `projects.json` and linked [project specification](https://github.com/dlg309/RPS_Game218/blob/main/SPEC.md); checks are historical. | `TODO [VERIFY]`: inspect the exact run before claiming present branch results. |
| Echo V3 course length, routes, fixed-step and replay design | `projects.json` links project specification, QA and status; the case describes a historical Unity prototype. | `TODO [VERIFY]`: align current V3 build and source revision with these details; no browser-build claim. |
| ZipHeatMap makes donor geography easier to see and present | Diego-confirmed description recorded in `docs/PORTFOLIO_RECORD.md`; application package was not available for rerun. | Qualitative account, no measured time savings or leadership decision; `TODO [VERIFY]` for independent operational validation. |
| ALPFA profiles/headshots/loading-screen contributions | Existing commit URLs in `projects.json` and `docs/PORTFOLIO_RECORD.md`; points-system implementation is not evidenced here. | Source changes are linked; `TODO [VERIFY]`: points scope, teammate review, production QA. |

All other project card outcomes in `projects.json` and case results in `case-studies.json` should be checked against their linked project record before changing wording. A screenshot proves an interface state, not adoption, performance, or production readiness. Current portfolio CI verifies this website only, not upstream project implementations.

## Screenshot and demo inventory

Every path below is referenced in `src/content/projects.json` and checked as a public file by `npm run check`. Captions/alt text live beside the reference. This confirms the asset exists, not the date, ownership or any quantitative result it appears to show.

| Project | Published local media | Demo/source status |
| --- | --- | --- |
| ZipHeatMap | `zipheatmap-map.png`, `zipheatmap-setup.png`, `zipheatmap-checks.png`, `zipheatmap-statistics.png`, `zipheatmap-filter.png`, `zipheatmap-about.png`, `zipheatmap-splash.png`, `zipheatmap.svg` | All under `public/visuals/`; screenshots are described as sample/public data. `TODO [VERIFY]`: independent app rerun. |
| ALPFA | `alpfa-dashboard.jpg`, `alpfa-events.jpg`, `alpfa-about.jpg`, `alpfa-loading.jpg`, `alpfa-credit.jpg` | Partner [repository](https://github.com/AnabhayanA/alpfa-njit-app); `TODO [VERIFY]`: points dashboard media and production behavior. |
| Tempo | `tempo-today.png`, `tempo-tasks.png`, `tempo-proposal.png`, `tempo-calendar.png` | Local fictional/mocked interface captures; [rebuild branch](https://github.com/dlg309/Tempo-AI-Assistant/tree/revamp/tempo-next). `TODO [VERIFY]`: live integration/demo. |
| Echo Mountain V1 | `echo-browser-downhill.png`, `echo-browser-trick-run.png`, `echo-browser-halfpipe.png`, `echo-browser-mobile.png` | [V1 public demo](https://dlg309.github.io/Echo-Mountain/) and [repository](https://github.com/dlg309/Echo-Mountain/) are present in `projects.json`; dated desktop/mobile opening in project record. |
| Echo Mountain V3 | `echo-v3-high-traverse.jpg`, `echo-v3-menu.jpg`, `echo-v3-switchyard.jpg`, `echo-v3-west-ridge.jpg`, `echo-v3-rider-gallery.jpg`, `echo-v3-board-customizer.jpg`, `echo-v3-settings.jpg` | [Unity V3 branch](https://github.com/dlg309/EchoMountainGame/tree/v3/asset-and-riding-refresh). `TODO [VERIFY]`: match captures to an exact player build; Diego clarified V2 as a pre-revamp stage of V3, not a separate final project; no V2 capture slot is required. `TODO [MEDIA]`: gameplay recording absent. |
| Harbor Helpers | `harbor-helpers-coordinator.png`, `harbor-helpers-volunteer.png` | [Browser simulation](https://dlg309.github.io/Group-Customer-Studio/) and [team repository](https://github.com/dlg309/Group-Customer-Studio); do not confuse the simulation with Flask/SQLite production access. |
| RPS | `rps-gameplay.png`, `rps-ready.png` | [Repository](https://github.com/dlg309/RPS_Game218) and linked specification; screenshots represent local test play. |
| Pledge / Registration | No public screenshot referenced. | `TODO [MEDIA]`: use fictional or fully redacted output/interface capture only after approval; no donor record. |

Other real URLs, commit links and QA/spec links appear in `projects.json` section links, which are the source of the rendered Evidence block. `TODO [VERIFY]`: periodically open external links, confirm destination and applicability to the claim. Specific AI-output corrections and uncertain team or third-party attribution remain marked in `engineering.json` and `case-studies.json`; see [the template](CASE_STUDY_TEMPLATE.md) for the required proof before resolving those markers.

## Echo Mountain version boundary

The live research homepage and its source pages establish the purpose: investigate replayable snowboarding mechanics through bounded Unity development and verification. The newer `v3/asset-and-riding-refresh` branch was located and its README, QA, STATUS, character guide, editor version and manifest inspected at `35534c7b2eb139bf445cd687baa27ed8ad554651`. It documents Sunset Basin Free Roam with High Traverse, West Ridge and Switchyard, rails/boxes, tricks, and local customization. The main-branch Glacier Pass/Pine/Summit details remain historical.

| Source-reported V3 claim | Reference and measurement boundary |
| --- | --- |
| December 5 graphical PlayMode 124/124, Windows build and UI inspection | [Pinned QA](https://github.com/dlg309/EchoMountainGame/blob/35534c7b2eb139bf445cd687baa27ed8ad554651/docs/QA.md) and [STATUS](https://github.com/dlg309/EchoMountainGame/blob/35534c7b2eb139bf445cd687baa27ed8ad554651/docs/STATUS.md) describe commands, virtual input measurements and open physical-feel review. Not rerun for the portfolio; raw temporary test output is not in this repository. `TODO [VERIFY METRIC]`: reproduce for a named new build before treating it as a new acceptance run. |
| Current purpose and V3 behavior | [Research purpose](https://dlg309.github.io/ai-game-dev-research/), [V3 README](https://github.com/dlg309/EchoMountainGame/blob/35534c7b2eb139bf445cd687baa27ed8ad554651/README.md). Free Roam has no finish line/race clock or completed-run account save. Earlier replay/account flows are separate. |
| Current footage and actual feel | `TODO [VERIFY EVIDENCE]` and `TODO [MEDIA]`: gameplay recording and physical controls, riding feel, performance and broader device acceptance remain open. Screenshots establish visible UI states. |

## Proof-first summaries and AI example (December 8, 2026)

The ten `quick` summaries in `case-studies.json` draw on the existing case records and source links. They distinguish dated, source-reported checks from current acceptance. Registration Reconciliation has no approved public report; its proof cell says so. ZipHeatMap links to sample/public-data screenshots, which establish an interface view, not measured impact. The Pledge repository establishes the application source, not the reported batch count.

The Background example links to the pinned [December 5 Echo Mountain V3 QA record](https://github.com/dlg309/EchoMountainGame/blob/35534c7b2eb139bf445cd687baa27ed8ad554651/docs/QA.md). It documents the 25 HUD km/h flip target, stronger pop, first 123/124 suite, short-rail takeoff-fixture correction, final 124/124 suite, Windows build, and outstanding physical riding review. The portfolio record describes coding-agent-assisted iterations and Diego's direction/review, but this QA entry does **not** identify who wrote the particular jump or fixture code. The public example states that attribution limit rather than calling the failed fixture an incorrect agent output.
