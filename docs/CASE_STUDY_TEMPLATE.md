# Case study standard

Use this standard for every dedicated project page. The rendered implementation is `src/ProjectPage.jsx`; the content lives in `src/content/case-studies.json`, `src/content/engineering.json`, and the matching `projects.json` or `project-pages.json` entry. This document defines presentation and claim quality, not game mechanics.

## Recruiter summary

Before Overview, every dedicated project page presents **I did / Result / Proof** using `case-studies.json` `quick`. The result is dated when it cites historical checks. Proof links point only to what they actually establish; when no approved public evidence exists, show an explicit note rather than implying a source. The Work preview reuses this short content and links to the full case study.

## Required hierarchy

1. **Overview:** concise summary, Diego's role, primary capability, and context.
2. **Problem:** operational or technical friction and the people/workflow affected.
3. **Solution:** approach, key workflow/system design, and relationship to the problem.
4. **Architecture:** accurate input, component, data-flow, store, and output blocks. Flag uncertain components with `TODO [VERIFY ARCH]`.
5. **Development:** build sequence, challenges and decisions, contributions, external components, and a concise verified assistance disclosure where relevant.
6. **Results:** verified outcome, how it was measured, date/scope if relevant, and limitations. Use `TODO [VERIFY METRIC]` until source output and denominator are checked.
7. **Evidence:** descriptive links to available repository, commit/PR, specification, checks, demo, and supporting media. Links prove only what the linked source actually shows.

## Technical decision format

Populate all six fields in `engineering.json` as **Problem encountered**, **Investigation and research**, **Alternatives considered**, **Implementation decision**, **Verification and results**, and **Lessons learned**. State an actual comparison and check when documented; otherwise use `TODO [VERIFY]` or `TODO [VERIFY EVIDENCE]`. Do not turn a plan into an implemented feature.

## Contributions and AI

Separate Diego's implemented or directed work, teammate work, AI assistance, and third-party libraries/assets. Link source changes or obtain contributor confirmation before naming another person's scope. Keep detailed AI collaboration notes in `src/content/engineering.json` as maintenance evidence rather than a separate public case-study block. In those notes, describe the delegated task, an actual incomplete/wrong output, Diego's correction, and validation. If a specific episode is absent, write `TODO [AI COLLABORATION]`; do not infer an AI failure from an unrelated bug. State when AI use itself is unverified.

Use real assets under `public/` with descriptive alt text and captions. If a planned capture/video is absent, display `TODO [MEDIA]`. Avoid donor-identifiable or private records. Update [the evidence register](EVIDENCE_REGISTER.md) when evidence is added or a pending claim is resolved. The case study validator is `npm run check`.

`sourceSections` in `case-studies.json` can reference existing `projects.json` section indices for additional verified context, preserving original source wording within the seven-section hierarchy. Do not use a second expandable case-study format. Echo Mountain V2 was clarified by Diego as an earlier stage of V3 with fewer features and the pre-revamp map, rather than a separate final project; no V2 media slot is required.
