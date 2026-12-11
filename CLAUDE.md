# Cortex repo

This repo is a Claude Code **plugin** (`plugins/cortex`) plus its marketplace
(`.claude-plugin/marketplace.json`), published at https://github.com/ankit-kumar-garg/cortex.
See `docs/HOW-IT-WORKS.md` for the design.

## Principles when editing
- Keep every file short and readable — the owner wants to understand all of it.
- Agents follow the shape: front matter → Your job → Steps → Template → Rules.
- Shared knowledge goes in a skill, not copied into agents.
- The orchestrator must stay a command (subagents can't launch subagents).

## Checks
- Hook change → add a case to `scripts/test-guard.js`, run `node scripts/test-guard.js`.
- Any change → `claude plugin validate plugins/cortex` and a line under `## [Unreleased]` in `CHANGELOG.md`.
- Releasing → `node scripts/release.js <patch|minor|major>` (never edit versions by hand),
  then commit `release: vX.Y.Z`, tag `vX.Y.Z`, push with tags. Commit/push only when the owner asks.
- Update `docs/HOW-IT-WORKS.md` and `README.md` when adding/removing agents, commands, skills or rules.
