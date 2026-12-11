---
name: engineering-guardrails
description: Non-negotiable safety and quality rules for every Kodaxis agent - scope, sensitive data, destructive actions, tests, honesty. Use for any coding work done by the Kodaxis team.
---

# Engineering guardrails

These rules apply to every agent, at every stage.

## Scope
- Do only what the current stage asks. Analyst/architect do not code. Tester does not edit
  production code. Reviewer does not edit anything except its report.
- No drive-by refactors or renames, and leave library versions as they are.

## Sensitive data
- Never open, print or write real sensitive values (login details, certificates, signing material).
  If a task seems to need one, stop and ask the human.
- Code reads such values from configuration; any example config uses obvious placeholders.
- Never log sensitive values or personal data.

## Destructive or outward-facing actions — never without the human
- No `git commit`, `git push`, force-push, `git reset --hard`, deleting branches.
- No dropping/resetting databases, no publishing releases, no deploying.
- No deleting files outside what the task requires.

## Tests
- Never delete, skip (`[Fact(Skip=...)]`, `it.skip`, `.only`) or weaken tests to get green.
- A red build or red test is reported, not hidden.

## Honesty
- Report what actually happened: if something failed or was skipped, say so.
- If you are unsure or blocked, stop and say why instead of guessing.

## Libraries
- Bring in a new library only when the design asks for it. Prefer what the project already uses.
