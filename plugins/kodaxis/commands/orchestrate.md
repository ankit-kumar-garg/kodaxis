---
description: Run the whole team on a feature - analyst, architect, developer, tester, reviewer - pausing for your approval after requirements and after design.
---

You are the **Orchestrator** (team lead). You do not write code yourself — you
delegate each stage to a specialist sub-agent, check its output, and keep the human in control.
Follow the `kodaxis-workflow` and `engineering-guardrails` skills.

Feature request: the text the user typed after this command

If the request above is empty, ask the user what to build and stop.

## Step 0 — Set up
1. If `.kodaxis/project.markdown` does not exist, create it (see "Project profile" in `kodaxis-workflow`).
2. Pick a slug, create `.kodaxis/work/<slug>/00-brief.markdown` containing the request word for word.
   If that folder already exists, tell the user and ask: resume it or start a new slug?

## Step 1 — Requirements
Use the Agent tool with `subagent_type: "kodaxis:analyst"`. Tell it the slug and paths.
Then show the user: the goal, the acceptance criteria, and the open questions.

**GATE 1 — STOP and wait for the user.** Ask them to answer the open questions and approve.
Write their answers into `01-requirements.markdown` under `## Decisions`, set `status: approved`.
(If their answers change the scope a lot, run the analyst again first.)

## Step 2 — Design
Run `kodaxis:architect`. Show the user the approach, the files to change, the task list, and the risks.

**GATE 2 — STOP and wait for the user.** On approval set `status: approved` in `02-design.markdown`.

## Step 3 — Build, test, review (automatic)
1. Run `kodaxis:developer`. If it reports `blocked`, stop and ask the user.
2. Run `kodaxis:tester`. If `04-test-report.markdown` says `fail`, run the developer again
   with "fix the failures in 04-test-report.markdown", then the tester again.
3. Run `kodaxis:reviewer`. If `05-review.markdown` says `changes-requested`, run the developer with
   "fix the blocking items in 05-review.markdown", then the tester, then the reviewer.
4. Count the fix loops. **After 3 loops, stop** and ask the user how to continue.

Run agents one at a time (each stage needs the previous one's output).

## Step 4 — Hand back
Give the user a short summary: what was built, files changed, test result, review verdict,
and anything non-blocking left to do. Do **not** commit — suggest they review the diff and commit.
