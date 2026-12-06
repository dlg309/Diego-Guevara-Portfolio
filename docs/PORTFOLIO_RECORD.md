# Portfolio project record

## Current local update — December 5, 2026

The site now uses sapphire surfaces with electric cyan and ice-blue highlights, a single Work destination with project evidence accordions, and reduced-motion-aware scroll reveals. The homepage comparison links are labeled Projects first / Experience first; JSON controls project order and the featured prefix. Legacy case-study URLs retain their hashes through a redirect to Work.

Echo Mountain V1 retains browser evidence; V3 is a separate Unity case with user-supplied December 6 screenshots and source evidence pinned to `94b91e6`. The High Traverse image is the V3 card thumbnail only; the case detail starts with the main menu, followed by Switchyard, West Ridge, rider selection, board customization, and settings. Its historical 41/41 PlayMode/build reports remain distinct from the later captures and unresolved manual-player, persistence, hardware, audio, and performance checks. Nanina's In the Park experience and supported ALPFA committee detail were added from résumé sources. Further involvement claims remain pending evidence. ALPFA ownership and contribution attribution remain explicit.

Local verification passed: 22 desktop/mobile Chromium tests, build, content/assets, dead-code, audit and unchanged bundle budgets. The Node suite initially had 5 passes and 4 jq-dependent skips; the requested jq follow-up passed all four safeguards and the full 9/9 Node suite with no skips after fixing Windows test-harness paths. The mock CLI made no real GitHub changes. No deployment or issue closure occurred. See [the complete source, file-change, check, and limitation report](UPDATE_VERIFICATION_2026-12-05.md) for current evidence; older dated records below describe historical work.

## Audience and promise

Primary reader: an internship recruiter scanning for what Diego has done and can explain. Hypothesis: clear contributions and checked results help them decide whether to investigate further. Secondary reader: a potential collaborator looking for a practical problem-solving approach and a way to connect. Hypothesis: plain language and project context make a technical project approachable. These are hypotheses, not user research findings.

Promise: make Diego’s work, contribution, checks, and next steps easy to understand, and offer direct email and résumé actions. Voice: **clear, curious, practical**.

## Design choice

- **A — evidence-first (selected):** one system-sans family, a matte black and navy base, blue actions, real project imagery, and scannable contribution/evidence links. The opening prioritizes Diego’s business-and-technology focus, a résumé action, and an illustrative map of his projects. ALPFA screenshots appear in its card and case study; Echo Mountain remains a supporting project rather than the portfolio’s identity. The visual language keeps the work broad across business and technology roles.
- **B — editorial comparison:** serif display type, a more expressive stacked composition, and a larger Echo Mountain feature, using the same verified introduction and representative ALPFA project. It adds personality but gives a game project more opening emphasis and takes more space before the project collection. The comparison is in `private/design-review/alternatives.html` with local captures; it is excluded from `dist/`.
- References: [Figma’s UI design guide](https://www.figma.com/resource-library/what-is-ui-design/) for hierarchy and consistent interaction patterns, [GOV.UK headings](https://design-system.service.gov.uk/styles/headings/) for consistent structure, and the publicly accessible [Mobbin landing page](https://mobbin.com/) for browsing-oriented visual hierarchy. The gated Mobbin pattern library was not inspected; no branding or product screenshots were copied. No real user preference is claimed.

## Stories and acceptance checks

1. Recruiter: understand Diego’s contribution. **Check:** each published case describes his role separately from team or agent work, or explicitly says it needs confirmation.
2. Technical reviewer: inspect evidence. **Check:** available repository, specification, and PR links are descriptive and functional; unavailable links are omitted.
3. Collaborator: understand interests and connect. **Check:** introduction and project context are visible; email and copy-email actions work.
4. Mobile visitor: read without horizontal page scrolling. **Check:** cards and columns stack at narrow widths and text remains usable.
5. Keyboard visitor: navigate the page. **Check:** skip link appears on focus, links have visible focus, and all sections are reachable.

## Evidence and status

- [RPS repository](https://github.com/dlg309/RPS_Game218), [specification and recorded checks](https://github.com/dlg309/RPS_Game218/blob/main/SPEC.md), [PR](https://github.com/dlg309/RPS_Game218/pull/2). The documented coding-agent assistance and user review are distinguished in the case.
- [ALPFA NJIT App](https://github.com/AnabhayanA/alpfa-njit-app): personal collaborative Expo / React Native project in Diego’s partner’s repository; Diego confirmed it is not the IS218 customer project. Public Diego-authored commits document E-Board profile additions ([768aa0d](https://github.com/AnabhayanA/alpfa-njit-app/commit/768aa0d)), headshot updates ([aff7214](https://github.com/AnabhayanA/alpfa-njit-app/commit/aff7214c2863175ff8c1b98a97cb141e998dc68e)), and loading-screen layout/dependency fixes ([44e5a03](https://github.com/AnabhayanA/alpfa-njit-app/commit/44e5a033497fc267570cbe378f5610a4e87201f5)). The repository includes a legacy upload backend, while production Cloudflare Worker source is absent. Cross-device QA, production integrations, and builds remain unverified for this portfolio.
- ZipHeatMap: Diego confirms he developed a MATLAB app for University Advancement operations to map donor concentration by ZIP code. The maps made the geographic pattern easier to see and present to department leadership. The packaged app and its application instructions were unavailable to rerun or verify during this review; no usage counts, measured time savings, or specific leadership decision are claimed. Donor data remains private.
- [Tempo repository](https://github.com/dlg309/Tempo-AI-Assistant): the default branch remains the earlier React/Vite and FastAPI project. The Next.js/Supabase rebuild was reviewed on its [published branch](https://github.com/dlg309/Tempo-AI-Assistant/tree/revamp/tempo-next) at commit `44377e9` on November 12, 2026. Its [progress record](https://github.com/dlg309/Tempo-AI-Assistant/blob/44377e92b0eeefce607d8ce2a76adc93b22e7dde/docs/PROGRESS.md) reports 43 unit, 22 embedded database, and 10 mocked desktop/mobile browser tests. Live Supabase, Gemini, calendar-feed, and hosted-cron integrations remain unverified; the branch README says there is no production deployment. Diego’s résumé describes earlier database/API contributions, and the rebuild record documents coding-agent assistance.
- [Echo Mountain](https://github.com/dlg309/Echo-Mountain): the public commit history attributes the initial browser prototype, later modes, and test additions to Diego’s GitHub account. The project record does not say whether development assistance was used. At commit `b8620a9`, its Node suite passed 57 tests locally on November 12, 2026. The [live browser game](https://dlg309.github.io/Echo-Mountain/) opened on desktop and mobile; a downhill run started in both without JavaScript page errors.
- Required group customer case study: **pending identification and evidence**. ALPFA is a personal collaborative project, not the required IS218 customer project.
- Course guidance URLs supplied in the brief could not be accessed during this build; check official course materials and Canvas. The proposed portfolio rubric is illustrative, not a confirmed grade rubric; RPS-001 remains separate.

## Changed / checked / next

- **Changed:** revised the introduction and hero focus panel; shortened card contributions; added clearly labeled project visuals to cards and case studies; placed selected evidence links near their claims; and reduced the course note. ALPFA now uses Diego-provided screenshots of the dashboard, events, About, loading screen, and app credit. The case study labels event details as a snapshot and includes full-size links; three additional screenshots can be expanded. ZipHeatMap and Tempo use original illustrative diagrams. RPS uses a real screenshot of a completed local round with synthetic moves; a temporary emoji font supplied missing glyphs during capture. The order and detailed contribution and limitation text remain intact.
- **Checked:** on November 5, 2026, `npm ci --ignore-scripts` and `npm run build` passed. Playwright Chromium at 320, 375, 768 and 1440 px and Playwright Firefox at 375 and 1440 px showed no page overflow, broken internal anchors, or missing project images; reduced motion and the skip link were checked. All 32 links received visible keyboard focus in a Chromium pass. Axe scans reported no violations at 375 and 1440 px in Chromium. Mobile touch emulation followed all four case links; the résumé and full-size RPS image returned HTTP 200. GitHub destinations returned HTTP 200; LinkedIn returned HTTP 999, so its profile could not be independently verified. WebKit, real Safari, Chrome and Edge, a manual screen reader, and actual user sessions were not tested. Historical project check results were not rerun for this portfolio.
- **Screenshot update checked:** the build passed; all five ALPFA JPEGs loaded with alternative text in Playwright Chromium and Firefox. The gallery opened and closed with a keyboard, no horizontal overflow appeared at 320–1440 px, and Chromium axe scans at 320, 375, and 1440 px reported no violations. No manual screen-reader or real-user testing was conducted.
- **Follow-up checked (November 9, 2026):** raised evidence metadata to 14px and card corners to 8px; reconciled this record with the evidence-first production direction and added the pending peer-review task and blank outcome fields. `npm run check`, all 3 existing tests, the production build, and `npm audit --audit-level=high` passed; the audit reported 0 vulnerabilities. The integrated browser showed no horizontal overflow, broken images, unnamed links, invalid internal anchors, console errors, or failed requests at 360, 390, 768, 1024, 1440, landscape 844×390, and 720 CSS px (a zoom-width approximation, not an actual 200% browser-zoom test). The skip link received first keyboard focus; an ALPFA case opened at 390 and 1440; the résumé returned HTTP 200. Computed contrast ratios were 11.47:1 for muted text on the page background, 7.69:1 for metadata on a raised surface, 12.58:1 for the accent on the background, and 11.01:1 for button text on its accent surface. Desktop and mobile opening views were inspected. No type-check or lint scripts are configured; Axe, manual screen-reader use, real-device/browser testing, actual 200% zoom, and peer sessions were not run in this pass.
- **Final evidence pass (November 9, 2026; historical status):** incorporated the user-confirmed ZipHeatMap outcome and NJIT summary from draft PR #6 while retaining the local optimization work. The ZipHeatMap Windows package and instructions were unavailable for a fresh run, so the case states that limitation and claims no measured savings or leadership decision. Public commit history was checked for ALPFA and Echo Mountain; Tempo’s counts and version status were reconciled to its published branch documentation. Local checks passed: `npm run check`, all 8 tests (using a temporary `jq` outside the repository), `npm run deadcode`, `npm run assets:check`, `npm audit --audit-level=high` (0 vulnerabilities), `npm run build`, and `npm run size` (92.09 kB JS and 5.02 kB CSS gzip). At that point, the Pages URL served older content and the changes had not been published. Those deployment statements describe November 9 only.
- **Published review (November 12, 2026):** Diego confirmed the May 2028 graduation estimate, NJIT role and dates, AWS and Azure certification status, Legacy Leaders involvement, LinkedIn ownership, and that ALPFA is a personal project rather than IS218 coursework. PR #7 merged the current matte black and navy site, a one-page and detailed résumé, a branded social preview, project evidence, and permanent Playwright checks. Verify, browser/accessibility, bundle/dead-code, and CodeQL jobs passed; the Pages workflow deployed commit `af0e47d`. The live site returned both PDFs, the social image, and favicon; all 12 desktop/mobile browser checks passed against the public URL. The current Echo Mountain main branch passed 57 Node tests locally; its public demo opened and a downhill run started on desktop and mobile without page errors. No real peer sessions or manual screen-reader sessions were conducted.
- **Next:** identify the actual IS218 customer project and its evidence, update Tempo and ALPFA when their published work changes, and carry out real peer review using the pending [research plan](USER_RESEARCH.md).

## Peer review and retest

Three real peer sessions remain pending. The neutral review asks each person for five-second homepage recall, asks them to find Diego’s ALPFA contribution, then asks them to locate the résumé and email. The ignored local `private/design-review/PEER_REVIEW.md` sheet contains three blank reviewer records.

- Reviewer / date:
- Observed issue:
- Change made:
- Retest / date / actual result:

Do not fill these fields until the review and retest happen. The required course customer project remains unidentified; ALPFA is a personal collaborative project.

## Public and private boundary

This file contains only material intended for public sharing. Role comparisons, eligibility, and personal reflection belong in an ignored local `private/` file, not the site or public project record.


## Review 2 — first working slice (draft, November 26, 2026)

- **Work/site:** [current portfolio](https://dlg309.github.io/Diego-Guevara-Portfolio/); [two layout options](https://dlg309.github.io/Diego-Guevara-Portfolio/layout-options/?view=cards) (published and opened on November 26, 2026). Both options render the same project and profile content from `src/content/site.json` and `src/content/projects.json`. The cards emphasize a short contribution beside each project; the compact index supports scanning the full list.
- **Creative case:** [Echo Mountain case study](https://dlg309.github.io/Diego-Guevara-Portfolio/case-studies/#echo-mountain) and [repository](https://github.com/dlg309/Echo-Mountain). The browser prototype is labeled in development. Tempo is also labeled as a rebuild in progress.
- **Collaborative case:** [ALPFA NJIT App case study](https://dlg309.github.io/Diego-Guevara-Portfolio/case-studies/#alpfa) links to the partner-owned repository and Diego's documented commits. It is **not** the required IS218 customer studio case.
- **Required group customer case:** pending confirmation of the chosen customer, Diego's contribution, repository, and checks. Add the actual case before claiming this checkpoint complete.
- **Résumé and profiles:** the site links the [one-page résumé draft](https://dlg309.github.io/Diego-Guevara-Portfolio/Diego_Guevara_Resume_One_Page.pdf), [GitHub](https://github.com/dlg309), and [LinkedIn](https://www.linkedin.com/in/diegoguevara2093).
- **Changed:** added a public comparison page whose two layouts share the same source content and links.
- **Checked:** source paths and case-study destinations were reviewed. On November 26, PR #16 passed Verify portfolio (content, unit tests, audit, build, and size), Dead code and bundle budget, Browser and accessibility checks (including the new two-view link and overflow check), and CodeQL. The published comparison page opened with five project entries, résumé, GitHub, LinkedIn, and repository links; switching to the index retained the same entries. No classmate review or retest is claimed.
- **Change/check link:** [Review 2 pull request and checks](https://github.com/dlg309/Diego-Guevara-Portfolio/pull/16). The aggregate CSS budget is 8 kB for the additional comparison route; its measured CSS was 6.81 kB gzip before the final browser test commit.
- **Next:** confirm and add the IS218 group case; have a classmate find projects, résumé, GitHub, and LinkedIn; record the actual issue, change, and retest below. Keep the full career reflection in private Canvas.

### Classmate task and outcome

Ask: “Starting at the homepage, find a creative project and the group customer project. Show me my résumé, GitHub, and LinkedIn. Which layout helps you find them?”

- Reviewer code / date:
- First attempt: what they found, where they hesitated, and any help:
- Issue link:
- Change link:
- Retest / date / what they found:

Leave these blank until a real classmate completes the task and retest.

## Review 2 — completed local slice (December 1, 2026)

The public comparison added in [PR #16](https://github.com/dlg309/Diego-Guevara-Portfolio/pull/16) originally changed only the project list between cards and an index. [Commit 2735eec](https://github.com/dlg309/Diego-Guevara-Portfolio/commit/2735eec3ae7ae390c31e0eac3cc54ac505c5c63d) makes the two options distinct in information order and section navigation, using the existing content JSON for every project, experience entry, credential, skill group, résumé link, and profile link. The homepage now links directly to both options. The supplied `docs/download.svg` and `docs/download (1).svg` were inspected as project-first and experience-first mockups; the existing visual system remains in use.

| Requirement | Status and evidence |
| --- | --- |
| Two layouts with shared content and different organization | Implemented locally: [Option A, project-first](https://dlg309.github.io/Diego-Guevara-Portfolio/layout-options/?view=cards) puts project cards and case links first; [Option B, experience-first](https://dlg309.github.io/Diego-Guevara-Portfolio/layout-options/?view=index) puts experience, credentials, and skills first, then a compact project index. Both have the same facts, résumé PDFs, GitHub, LinkedIn, and project links. |
| Creative project | Echo Mountain appears in both options, with its [case study](https://dlg309.github.io/Diego-Guevara-Portfolio/case-studies/#echo-mountain), live demo, and repository. |
| Required IS218 group customer project | **Deferred by Diego until the project is further along.** The comparison labels the gap. The ALPFA collaborative case is separate and does not satisfy this requirement. |
| Classmate review and feedback | **Awaiting a real classmate.** The [seven-task procedure and feedback fields](USER_RESEARCH.md) are ready. No observations, preferences, or issues are attributed to a reviewer. |
| Feedback fix and retest | **Awaiting genuine feedback.** Create an issue, change and regression test, redeploy, then record the original reviewer's actual retest before closing it. |
| Personal career reflection | Kept outside the published website and repository. |

**Design decision:** Recommend Option A provisionally for a reviewer seeking evidence of work: visible project summaries, individual contributions, and direct case links make the portfolio's main proof easy to scan. Its tradeoff is that experience and qualifications require scrolling. Option B gives professional experience and certifications immediate priority and offers a shorter project index; its tradeoff is that project contributions and case studies come later and compact rows carry less visual context. The recommendation is a design judgment, not a measured usability result; the classmate's preference can change it.

**Local verification, December 1:** `npm run check` passed for five projects; `npm test` passed 9/9; `npm run build` passed; `npm run size` passed at 97.5 kB aggregate JavaScript and 6.97 kB CSS gzip; `npm run deadcode`, `npm run assets:check`, and `npm audit --audit-level=high` passed with zero reported vulnerabilities. `npm run test:browser` passed 16/16 desktop and mobile Chromium tests. The layout test checks both orders, identical project and background content, résumé response, profile and repository URLs, section navigation, no horizontal overflow at desktop/tablet/mobile widths, and an Axe scan with zero reported violations.

**Published verification, December 1:** the [GitHub Pages deployment](https://github.com/dlg309/Diego-Guevara-Portfolio/actions/runs/46770053425) of commit `847cba7` succeeded. The same 16/16 Playwright tests passed against the public Pages URL, including the homepage option links, both layout routes, PDFs, keyboard navigation, and Axe scans. [Verify portfolio](https://github.com/dlg309/Diego-Guevara-Portfolio/actions/runs/46770053349), [dead code and bundle budget](https://github.com/dlg309/Diego-Guevara-Portfolio/actions/runs/46770053615), and [CodeQL](https://github.com/dlg309/Diego-Guevara-Portfolio/actions/runs/46770053414) also passed. GitHub and the linked project repository pages returned HTTP 200; LinkedIn returned HTTP 999 to the automated request, so only its configured destination was verified. Automated checks do not establish human usability, a manual screen-reader result, or the missing group project.

**Known limitations and next steps:** when the group project is ready, confirm its name, customer, repository, team roles, Diego's contribution, and checks, then add its evidence-backed case study. After that, run the complete classmate script and record actual feedback and retest. The project copies in `docs/` and personal reflection remain excluded from deployment.

## ZipHeatMap application screenshots (December 1, 2026)

Diego supplied seven screenshots of the MATLAB ZipHeatMap application and confirmed that the displayed ZIP codes, counts, and map use sample or public data. [Commit 396708d](https://github.com/dlg309/Diego-Guevara-Portfolio/commit/396708d1cc7b34053fd85f2de0ea9bf794e14b11) places the map view in Selected Work and adds the map, setup, data-check, statistics, filter, About, and launch views to Project Notes, with full-size links. The earlier workflow diagram remains in the gallery and is labeled as an illustration. Real donor records, input spreadsheets, and maps based on private donor data remain unpublished. The screenshots show the interface and its workflow; they are not evidence of a fresh run of the packaged Windows app or a measured outcome.

**Local verification:** content and asset checks passed for all five projects; the production build passed; size stayed within the 100 kB JavaScript and 8 kB CSS gzip budgets (98.01 kB and 6.97 kB); all 9 unit and integration tests passed; dead-code check passed. All 18 desktop and mobile browser tests passed. The new checks loaded the map on the work card and all eight images in the case media area (seven app screenshots plus the existing diagram). The card and case media were visually inspected at 390 and 1440 px.

**Published verification:** the [Pages deployment](https://github.com/dlg309/Diego-Guevara-Portfolio/actions/runs/46771658319), [browser and accessibility checks](https://github.com/dlg309/Diego-Guevara-Portfolio/actions/runs/46771658258), verify, dead-code/bundle, and CodeQL workflows passed for commit `396708d`. The focused ZipHeatMap browser checks passed 2/2 against the public site at desktop and mobile sizes, including the work card and all gallery image URLs.

## Site color follow-up (December 1, 2026)

At Diego's request, the site-wide background, header, project surfaces, actions, and comparison page use a visibly blue palette instead of the near-black background. The favicon, browser theme color, project landscape platforms, and social preview use the same blue. Portfolio content and the ZipHeatMap screenshots remain in place. The blue palette was inspected at 390 and 1440 px; computed contrast ratios for text, muted text, and metadata on the main background were 13.4:1, 10.88:1, and 9.14:1, respectively. Locally, the production build, 9 unit and integration tests, 18 desktop/mobile browser tests, content check, asset check, dead-code check, and bundle budgets passed. The browser suite's Axe scans reported no violations. The published result will be checked after deployment.

## Echo Mountain V3 screenshots (December 6, 2026)

Diego supplied captures of the Unity prototype's main menu, rider gallery, board customizer, Switchyard, High Traverse, West Ridge, and Display settings. The High Traverse capture appears on the Work card; the case study orders the images as High Traverse, main menu, Switchyard, West Ridge, rider gallery, board customizer, and Display settings. The card uses the screenshot's natural proportions so the full frame appears without a blank strip. All seven images have descriptive alternative text and full-size links. These later interface captures do not rerun or supersede the November 18 QA record pinned to `94b91e6`; persistence, hardware, audio, performance, and visual acceptance remain unverified by those historical checks.
