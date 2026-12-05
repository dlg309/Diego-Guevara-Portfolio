# Portfolio update — December 5, 2026

Implemented locally in the existing VS Code Git checkout of `dlg309/Diego-Guevara-Portfolio`, starting clean on `main` at `5fdd596`. The initially supplied ChatGPT workspace held only partial files and was not the Git checkout. No commit, push, issue closure, or deployment was performed.

## Evidence inspected

- Open portfolio issues: [#21](https://github.com/dlg309/Diego-Guevara-Portfolio/issues/21) remained open and requested a cleaner background, improved contrast, and a modern presentation. This change addresses that visual direction; it does not claim a reviewer retest or issue acceptance.
- Read `docs/PORTFOLIO_RECORD.md`, both résumé HTML sources, the root FDE résumé PDF, existing content/components/styles, and all three `layout-options/` files before implementation. Other documentation and existing screenshot sources in `docs/` were inventoried; historical user-research status remains unchanged.
- Local résumé PDF `Diego Guevara Resume.pdf` in Downloads supports **Nanina's In the Park – Catering and Wedding venue; Waiter; April 2025 – Present**. It describes wedding/event table service, kitchen/event-staff coordination, plated/buffet/cocktail-hour service, and guest requests. The website summarizes those duties without importing its older education/profile claims or adding metrics. The dates reproduce the source; current employment was not separately reconfirmed. Existing downloadable résumé PDFs were retained, not regenerated.
- `docs/resume.html` supports ALPFA IT Committee / intramural captain involvement, requirements for the app and member points system, task coordination, testing, and troubleshooting. It supports Legacy Leaders membership and Student-Alumni Service Day for Newark. No inspected résumé or record established Diego's specific celebration, fundraising, or homecoming duties, or further Legacy Leaders activities. Clarification was requested; these additions remain omitted pending evidence.
- [ALPFA partner repository](https://github.com/AnabhayanA/alpfa-njit-app) at `f7a9533b3c8c91eb1090fe8ca066c6256c29f2d6`: root/frontend READMEs and recent commits were inspected. The frontend/backend reorganization is partner-authored. The custom Swift module cannot run in Expo Go; production Worker source is absent. The author-filtered history returned `44e5a03` as the latest Diego-authored commit. Existing E-Board/headshot/loading-screen attribution and screenshot snapshot caveats remain. No mobile build, native module, cross-device QA, or production integration was run.
- [Echo Mountain V3](https://github.com/dlg309/EchoMountainGame) inspected at `94b91e6f5dd8ca03df4e81e8b7260da89bf5f810`: README, recursive tree, feature commits, `MountainRun.cs`, asset register, handoff, QA, and status records. The older local checkout was clean at `4bbd7cf`, nine commits behind, and was left unchanged. Public snapshot links govern V3's published evidence.
- V3 QA reports **41/41 PlayMode tests and a successful polished-r2 Windows build**, with an earlier marginal camera obstruction failure followed by passing reruns. These historical results were not rerun. The final r2 player had not been manually launched in that recorded pass; standalone record persistence after reopen remains unresolved. Physical gamepad, listening/audio, performance, and final visual/feel checks remain open. The README names an older build than the latest QA/status entry. GitHub releases returned an empty list. The tree offered no V3 gameplay screenshot; tutorial icon art was not repurposed as evidence.
- V1 keeps the existing browser repository, live-game URL, screenshots, contribution caveats, and dated checks. Its old ID `echo-mountain` remains valid. V3 uses `echo-mountain-v3`; there is no invented V2 entry and no V1 image presented as V3.
- The existing public portfolio URL returned HTTP 200 with the portfolio title and React root. That check does not establish publication of these local changes.

## Files changed

| Files | Change |
| --- | --- |
| `src/content/site.json` | Nanina's entry, supported ALPFA detail, one project order, and the featured-prefix count. |
| `src/content/projects.json` | Explicit V1, separate V3 source/evidence entry, current ALPFA repository structure/limits. Removed unused derived numbers/caption fields; displayed caveats remain. |
| `src/App.jsx` | Five main destinations; summaries, media, and evidence accordions together in Work; homepage uses the JSON order; cleaned comparison strip. |
| `src/CaseDetails.jsx`, `src/ProjectMedia.jsx`, `src/ProjectLandscape.jsx` | V3 support and source-only media treatment, current Work links, removal of an unused earlier-version media branch. |
| `src/main.jsx`, `case-studies/index.html` | Legacy case-study/home fragments redirect with their project hash; alias canonical/social URL points to Work. |
| `src/style.css`, `src/scrollReveals.js` | Sapphire/cyan/ice theme, quieter hero, distinct Work/Experience/Contact rhythm, progressive reveal, immediate keyboard/reduced-motion visibility. Retains 1240px width, 66ch measure, and 4px spacing variables. |
| `layout-options/index.html`, `layout-options/main.js` | Projects first / Experience first labels, current Work destinations, shared reveal behavior. |
| `playwright.config.js`, `tests/browser/portfolio.spec.mjs` | Tests run beneath `/Diego-Guevara-Portfolio/`; updated unified navigation and six-project checks; added V1/V3, alias, motion/focus/contrast and expanded-case checks. |
| `scripts/check-content.mjs`, `tests/metadata.test.mjs` | Validate featured-prefix configuration and Work canonical for the legacy alias. |
| `tests/maintenance.test.mjs` | Follow-up: portable Windows PATH delimiter and log path; confirm the mock CLI ran before accepting a safeguard refusal. |
| `README.md`, `docs/PORTFOLIO_RECORD.md`, this file | Current routing/order/motion behavior, evidence, and actual verification results. |

## Repository checks

- Dependency installation: `npm ci --ignore-scripts` passed using the unchanged lockfile. Node v24.22.3; temporary npm 11.6.2 outside the repository because npm was absent from PATH. No global installation or dependency version changes.
- `npm run check`: passed for six projects and public assets.
- Initial Node suite: **5 passed, 4 skipped, 0 failed** because jq was unavailable. At Diego's request, all four maintenance safeguards were subsequently run: **4/4 passed, none skipped**. The full `node --test tests/*.test.mjs` rerun passed **9/9, none skipped**. jq was still absent from this app's PATH after refreshing user/machine paths, so a temporary official jq 1.8.1 Windows binary was downloaded outside the repository and verified against the release SHA-256 manifest. The first attempted run exposed a Windows test-harness PATH delimiter/log-path problem; that harness was fixed without changing the production maintenance script. Each invocation now confirms the mock GitHub CLI actually ran, preventing missing tools from masquerading as safety refusals. These tests use a mock CLI and made no real GitHub changes.
- `npm run build`: passed. Rolldown emits Radix `use client` directive warnings; no build failure resulted.
- `npm run deadcode`, `npm run assets:check`: passed.
- `npm audit --audit-level=high`: passed, zero reported vulnerabilities at the time of the check.
- `npm run size`: passed the unchanged 100 kB aggregate JavaScript / 8 kB CSS gzip budgets: **99,927 bytes JS and 7,902 bytes CSS**. Initial size failures were resolved by trimming redundant new copy and unused code/styles/data, not by raising limits. JavaScript remains very close to its budget.
- `git diff --check`: passed.

## Desktop and mobile browser checks

- `npm run test:browser`: **22/22 passed**, Chromium at **1440×900** and touch-emulated **390×844**, against the production build beneath `/Diego-Guevara-Portfolio/`.
- After final copy/style cleanup, focused page/contact checks passed **4/4** and expanded evidence/legacy-link checks passed **2/2** at those same sizes.
- Checked homepage ordering, five-destination navigation, all six expanded evidence panels, old `/case-studies/#alpfa` and homepage hash access, V1 live link, V3 no-demo/no-borrowed-image treatment, ALPFA ownership, galleries, PDFs, favicon/social assets, comparison-layout consistency, and no horizontal document overflow.
- Axe scans reported zero violations for the main views, both comparison layouts, and expanded cases. General page/layout audits use reduced motion so Axe's scrolling cannot measure an intermediate fade; expanded cases also passed normal-motion scans. Initial failures caused by transient fade opacity were corrected in the scan setup. An outdated first-project test expectation was updated to follow the intentional JSON ordering.

## Keyboard and reduced-motion checks

- Passed skip-link focus, visible focus outline, menu keyboard handling/Escape/focus return, Enter open/close, gallery keyboard expansion, rapid accordion toggles, delayed lazy load, and content remeasurement.
- Passed below-fold reveal-on-scroll and reveal-on-focus; live switching to reduced motion clears pending reveals. Reduced-motion accordion expansion has no height animation; normal expansion interpolates.
- Computed theme text/accent/focus-token pairs on all three flat surfaces and dark text on action fills meet at least **4.5:1**. These token checks complement the rendered Axe scans; they do not establish manual screen-reader usability.

## Visual and asset checks

- Inspected desktop/mobile Home, Work, Experience, Contact, and expanded ALPFA screenshots. The seven route/view combinations (five main views and two comparison layouts) at both requested sizes had no document overflow, out-of-bounds checked cards/buttons, broken images, JavaScript page errors, or failed local HTTP requests.
- Every published case image URL was requested, including expanded galleries; PDFs had PDF signatures and successful responses. No V3 screenshot or executable download was invented or published.
- Ignored `.preview/` contains local screenshots, build/browser output, and `visual-checks.json`; those artifacts are not part of the deployment. The task-owned preview process was stopped after inspection.

## Remaining limits

No deployment, live-site regression of the new changes, Unity/game/native-mobile testing, real hardware/Safari/Firefox/WebKit checks, manual screen-reader session, real browser zoom test, peer session, or issue-author retest is claimed. The required IS218 customer project remains deferred and is not substituted with ALPFA. Additional involvement claims await verified details. Existing résumé downloads retain their previous contents.
