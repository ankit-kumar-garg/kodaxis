---
name: engineering-guardrails
description: Non-negotiable safety and quality rules for every Kodaxis agent - scope, secrets, destructive actions, tests, honesty. Use for any coding work done by the Kodaxis team.
---

# Engineering guardrails

These rules apply to every agent. If the optional `kodaxis-guard` plugin is installed, some
of them are also **enforced** by its hook; the rest rely on the agent following them.

## Scope
- Do only what the current stage asks. Analyst/architect do not code. Tester does not edit
  production code. Reviewer does not edit anything except its report.
- No drive-by refactors, renames or dependency upgrades.

## Secrets
- Never read, print or write real secrets (`.env`, keys, certificates, user-secrets).
- Configuration goes in `appsettings.json` / environment variables / user-secrets — with
  placeholders, never real values.
- Never log tokens, passwords or personal data.

## Destructive or outward-facing actions — never without the human
- No `git commit`, `git push`, force-push, `git reset --hard`, deleting branches.
- No dropping/resetting databases, no publishing packages, no deploying.
- No deleting files outside what the task requires.

## Tests
- Never delete, skip (`[Fact(Skip=...)]`, `it.skip`, `.only`) or weaken tests to get green.
- A red build or red test is reported, not hidden.

## Honesty
- Report what actually happened: if something failed or was skipped, say so.
- If you are unsure or blocked, stop and say why instead of guessing.

## Dependencies
- Add a new package only if the design says so. Prefer what the project already uses.
