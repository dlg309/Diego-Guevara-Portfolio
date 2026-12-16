# Portfolio coding agent instructions

Scope: this React + Vite portfolio repository. Read the relevant source, route entries, content schema, tests, and `git status` before changing anything. Preserve user work and existing links.

- Preserve the navy/silver CSS tokens, typography, navigation order, responsive behavior, and static GitHub Pages routing. Use current components and content files. Avoid framework migrations, new dependencies, unrelated refactors, and changes to the Experience or Contact flow unless requested.
- Keep the homepage, cards, six case study records, engineering records, and dedicated route entries in sync. Follow `docs/PORTFOLIO_SPEC.md` and `docs/CASE_STUDY_TEMPLATE.md`; update the content validator and relevant browser tests when a schema or route changes.
- Do not invent metrics, dates, screenshots, commit/issue IDs, URLs, architecture components, AI failure stories, or teammate attribution. Trace claims to repository evidence. Use an explicit `TODO [VERIFY]` or the existing specific TODO marker, and update `docs/EVIDENCE_REGISTER.md` before strengthening a claim.
- Do not publish private donor information, local reference project copies, or material in `private/`. Refer to redacted outputs when needed.
- Run `npm run check`, `npm test`, `npm run build`, and applicable browser tests. Run `npm run deadcode`, `npm run assets:check`, `npm audit --audit-level=high`, and `npm run size` for publishable changes. Report failed or unavailable checks accurately. Run `npm run lint` too. There is no typecheck script.
- Keep Part II Echo Mountain game engine, WebGL/browser export, physics, and gameplay specifications outside portfolio maintenance work unless explicitly requested. Portfolio case evidence can link to those projects without changing them.

Record meaningful decisions and follow-ups in `docs/PORTFOLIO_RECORD.md`; use `docs/ACCEPTANCE_TESTS.md` for release checks. Historical dated records are evidence of their own period, not current test results.
