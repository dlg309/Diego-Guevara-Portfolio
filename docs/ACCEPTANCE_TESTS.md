# Portfolio acceptance criteria

This is the release checklist. Automated coverage lives in `tests/browser/portfolio.spec.mjs` and `tests/*.test.mjs`; [the peer script](USER_RESEARCH.md) remains the separate human-review protocol. A checklist item is a criterion, not a claim that a human test has occurred.

| Area | Acceptance check | Verification |
| --- | --- | --- |
| Home | Name, NJIT identity, headline, four capabilities, résumé/work actions, availability, profile/contact links visible and meaningful within ten seconds. | Browser assertions plus a timed human recall task. `TODO [VERIFY]`: record a real reviewer result. |
| Routes | Home, Work, Experience, Background, Contact, comparison, and all ten static project entries load directly and after refresh under the GitHub Pages subpath; legacy fragments resolve to Work. | `npm run build`, `npm run test:browser`, direct live URL spot checks. |
| Project pages | All ten cases show all seven headings, documented decision fields, evidence notes, responsive project directory/selector and section anchors; Work links to cases without full project disclosures. | Content validator and browser coverage for all project routes, legacy redirects, desktop navigation and mobile/tablet selection. |
| Function | Work accordions, project links, résumé PDFs, email/profile actions, mobile menu, and in-page navigation remain usable. | Playwright link, document, keyboard, and navigation assertions. |
| Responsive | At 390px mobile and 1440px desktop, text/media remain readable; no unintended horizontal page scrolling. | Browser viewport checks; inspect additional breakpoints during design changes. |
| Accessibility | One meaningful H1, labeled controls, skip link first in keyboard order, visible focus, keyboard-operable menus/selectors/accordions, descriptive images, reduced-motion behavior. | Playwright keyboard/reduced-motion assertions and axe; `TODO [VERIFY]`: conduct a manual screen-reader and zoom review. |
| Performance | No missing referenced assets; production JS/CSS remain under `.size-limit.json` budgets; images do not break layout. | `npm run check`, `npm run assets:check`, `npm run build`, `npm run size`; interpret historical measurements only in their dated record. |
| Release | Content, unit, audit, deadcode, assets, build, bundle, desktop/mobile browser, CodeQL and Pages deploy jobs pass for the release commit. | `.github/workflows/` run status; inspect deployed routes. |
| Recruiter review | In 60–90 seconds, a reviewer finds the professional direction, one case's problem/contribution/outcome/evidence, résumé, and contact without hints. | Observe and record path, hesitation, completion and retest in `docs/USER_RESEARCH.md`; `TODO [VERIFY]`: no completed peer session is documented. |

Do not label a checklist as passed without the matching run or observation. For claim-specific release gates, use [the evidence register](EVIDENCE_REGISTER.md).

Release follow-up: `TODO [VERIFY RELEASE]` for the timed recruiter session, manual screen-reader and zoom review, upstream external-link destinations not independently opened, and a final live route/media check after the release push. See the short script in [the research plan](USER_RESEARCH.md).

## Proof-first content pass

- Every dedicated project route opens directly and shows I did / Result / Proof before Overview, with honest evidence limits and no new unsupported metric.
- Work project selection preserves the query value on refresh/back and presents the concise preview plus a direct case link; keyboard focus remains visible.
- Home links directly to Pledge Reminder Automation and Registration Reconciliation while Echo Mountain V3 remains featured.
- Background's dated QA example links to its pinned source and does not assign the fixture correction to a named agent.
- The ALPFA route and canonical URL stay stable while the visible label and metadata read ALPFA NJIT App.
