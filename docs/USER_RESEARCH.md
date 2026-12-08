# Portfolio user research plan

**Status: pending.** No participant sessions, findings, preference claims, or retests have been recorded. Browser and accessibility checks do not replace observing people use the site.

## 60–90 second recruiter walkthrough

`TODO [VERIFY RELEASE]`: run this with a real reviewer and record the outcome; the script alone is not a completed session.

1. Start a 60–90 second timer on the published Home page. After ten seconds, ask: "What kind of work does Diego do, and what problem could he help solve?"
2. Ask the reviewer to identify the featured project and open its case study without hints.
3. Ask them to find the problem, Diego's contribution, result and limitation, then follow one code/spec/test or demo link. Record whether an unverified TODO was understood as pending evidence.
4. Ask them to find the résumé and a way to contact Diego. Stop the timer and note the path, hesitation, elapsed time, and any help.
5. Record the reviewer/device/date and one change to make. Have the reviewer repeat the confusing task after the change; leave the retest blank until it happens.

For release, separately open the live homepage, `/work/echo-mountain/`, another primary project, and `/background/` directly, refresh a project URL with a section hash, and check a mobile width and a tablet width. `TODO [VERIFY RELEASE]`: repeat these checks after the Phase 5 deployment, including a manual screen-reader/zoom pass and external destination spot-check. Automated CI does not establish human usability.

## Purpose and setup

Learn whether an internship reviewer can quickly understand Diego’s interests, identify his contribution, inspect evidence, and find a way to contact him. A second perspective is a potential collaborator looking for a practical explanation of a project. These are hypotheses to test, not conclusions.

Run the Review 2 task with one classmate; two additional reviewers can provide broader feedback later. Aim for a mix of mobile and desktop use if more people participate. Show the published site. Ask each participant to think aloud; observe without steering them or explaining the layout. Ask permission before taking notes, and ask separately before any audio, video, or screen recording. A participant may skip a question or stop at any time. No tracking or recording has been installed. The fillable three-session sheet is in the ignored `private/design-review/PEER_REVIEW.md` file.

## Review 2 classmate script (ready to send)

Send this link and the seven tasks below to a classmate: [portfolio homepage](https://dlg309.github.io/Diego-Guevara-Portfolio/). The two comparison URLs are [Option A - Project-first](https://dlg309.github.io/Diego-Guevara-Portfolio/layout-options/?view=cards) and [Option B - Experience-first](https://dlg309.github.io/Diego-Guevara-Portfolio/layout-options/?view=index). Use the published site and first check its routes. Start from the homepage, use your own path, and say when each task is done. Do not give hints unless the reviewer is stuck; note any help received.

1. Find Echo Mountain V1, the creative browser game, and open its case study or live demo. Distinguish it from the Unity V3 case.
2. Find the IS218 Group Customer Studio case at `/work/customer-studio/` and explain the public browser simulation's limits. ALPFA NJIT is a separate collaborative project.
3. Find and open Diego's résumé PDF.
4. Find Diego's GitHub and LinkedIn profiles.
5. Identify Diego's individual contribution to one project and show where the evidence lives.
6. Open both layout alternatives and navigate to projects and experience in each.
7. Say which layout is easier to use and explain what made it easier or harder.

For each task attempted, record the path you took, whether you completed it, any hesitation, and any help. After the session, send the filled feedback fields below to Diego. Do not enter personal information into a public GitHub issue without the reviewer's consent; a GitHub username or participant code is enough.

### Feedback and issue fields

Copy one block per task or problem into the eventual GitHub issue (or send it privately first). Leave retest blank until a real follow-up attempt.

```text
Reviewer name, GitHub username, or participant code:
Review date:
Device and browser:
Task attempted:
Expected result:
Actual result and path taken:
Difficulty encountered / help received:
Suggested improvement:
Preferred layout and reasoning:
Retest date / task / actual result (pending):
```

When genuine feedback arrives, create or update a GitHub issue for each actionable problem, identify the cause, make the change, add a focused regression test, and reference the issue in the commit or pull request. Redeploy through the existing GitHub Pages workflow. Send the original reviewer the affected task and the updated link, then record what they actually found. Close the issue only after that retest verifies the improvement.

## First impression: five seconds

Show the top of the homepage for five seconds, then hide it. Ask:

1. “What does Diego do or study? What kinds of opportunities or work is he interested in?”
2. “What do you remember about the site, and what did it communicate?”

Record what they actually say before revealing the page again. Do not fill gaps or prompt an answer. A missed detail is a signal to investigate, not proof that every visitor will miss it.

## Desirability

After the five-second questions, let the participant view the page. Ask: “What three to five words describe how this site feels?” Follow with: “What on the page made you choose those words?” Compare their own words with the intended clear, curious, practical tone without implying a correct answer.

## Task-based usability

For the redesigned site, start with this combined peer-review task: “Find one of my individual projects, explain what I contributed to the collaborative ALPFA app and who owns its repository, then locate my code, résumé, and professional profiles.” Record the actual observation, issue, change, and retest; a blank local record is available in `private/design-review/PEER_REVIEW.md`.

Start each task at the homepage. Read each prompt neutrally, allow the participant to use their own path, and ask them to say when they think they are done. Observe hesitation, missed links, and their actual words. Count clicks or taps where useful, but do not treat a small number of participants as a representative conversion rate.

1. “Find the ALPFA NJIT app and explain what Diego contributed and who owns the repository.”
2. “Find a project that connects Diego’s work experience with a practical problem. What does it do?”
3. “Find and open Diego’s résumé.” Note the number of clicks or taps from the homepage; the design target is no more than two.
4. “Find a way to contact Diego. What would you do if your device has no email app configured?” Note clicks or taps from the homepage; the target is no more than two.

After each task, ask “What, if anything, was confusing?” Avoid leading questions or helping unless the participant requests it; record any assistance. Check the résumé and email destination in advance so a technical outage is not mistaken for a navigation issue.

## Required peer review task

For the required Review 2 classmate, use the seven-task script above. The shorter sequence in `private/design-review/PEER_REVIEW.md` remains an optional follow-up for additional reviewers. Record each person’s actual observation, hesitation, task completion, and any assistance. If a change follows, retest the affected task with a real person and record the actual result in `PORTFOLIO_RECORD.md`. Keep results blank until sessions happen; do not infer feedback from automated checks.

## Navigation check: tree test

If the site’s navigation labels or hierarchy change, show a text-only list of the actual top-level links from the current build, without styling. Ask where the participant would first look for Diego’s résumé, his ALPFA contribution, and work experience. Record the first choice and any revised choice. Keep the list synchronized with the site; do not tell the participant where the answer lives. Skip this exercise if no navigation question remains.

## Recording observations and retesting

Keep raw notes, participant identities, and contact information in an ignored local `private/` file, not in this public document or the site. Use participant codes instead of names. `.gitignore` is not encryption. With consent, make a new local note using this structure:

```text
Session date / participant code:
Device and viewport or browser:
Consent to notes / recording (separate decisions):
Five-second recall and exact words:
Desirability words / explanation:
Task 1–4: outcome, path, clicks or taps, hesitation, help given:
Tree test: first choice / revised choice (if conducted):
Issue observed / evidence:
Change made / date:
Retest with participant or another reviewer / date / actual result:
Open questions:
```

In the public project record, publish only a consented, non-identifying summary and actual change/retest evidence. Do not imply that an issue was filed or a peer review completed unless it happened.

A/B experiments, heatmaps, and session replay are not needed to start this small study. Consider them later only for a specific question, with enough consenting visitors and appropriate privacy protections; obtain authorization before adding tools or recording sessions.

## Short-card and navy-surface review

The cards now show purpose, one contribution sentence, an image, technology labels, and a case-study link. Role, scope, detailed checks and source links are inside the case study. Test this revision with three real reviewers; findings remain pending.

Start at the homepage without coaching:

1. “What did Diego contribute to the ALPFA app? Show me where you would check that.”
2. “Find and open Diego’s résumé.”
3. “Find a way to email Diego.”

For each reviewer record device, completion, clicks/taps, first hesitation, any assistance and their actual words. The résumé and email targets are at most two clicks; the contribution task should lead to the relevant case study and evidence. If a reviewer mistakes a heading or status for a link, note the element. After fixing observed friction, repeat the affected task and record the actual retest result. Browser automation verifies functionality, not these human outcomes.
