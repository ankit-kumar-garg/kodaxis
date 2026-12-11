# Kodaxis repo

This repo is a Claude Code marketplace (`.claude-plugin/marketplace.json`) with two plugins,
published at https://github.com/ankit-kumar-garg/kodaxis:
- `plugins/kodaxis` — agents, commands, skills. Submitted to Anthropic's plugin directory, so it
  must contain **no hooks, scripts or executables**, and agent/command front matter stays minimal
  (agents: name, description, tools; commands: description; skills: name, description).
- `plugins/kodaxis-guard` — the guard hook. GitHub install only.

The directory's policy check matches words in every file of `plugins/kodaxis`. Never write there:
`name.md`-style file names (use `.markdown`), web addresses, install/download steps, package
manager names (npm, yarn, …), `$VARIABLES`, settings/credential file names (`.env`, appsettings…),
or the words hook/CLAUDE.md. Also avoid literal shell commands with options (`git reset --hard`,
`dotnet ef migrations add`), code like `it.skip`, and "add a package / dependency upgrade" phrasing.
Say "the project's package manager", "sensitive values", "third-party code" instead.
See `docs/HOW-IT-WORKS.md` for the design.

## Principles when editing
- Keep every file short and readable — the owner wants to understand all of it.
- Agents follow the shape: front matter → Your job → Steps → Template → Rules.
- Shared knowledge goes in a skill, not copied into agents.
- The orchestrator must stay a command (subagents can't launch subagents).

## Checks
- Hook change → add a case to `scripts/test-guard.js`, run `node scripts/test-guard.js`.
- Any change → `claude plugin validate plugins/kodaxis --profile directory` and a line under `## [Unreleased]` in `CHANGELOG.md`.
- Releasing → `node scripts/release.js <patch|minor|major>` (never edit versions by hand),
  then commit `release: vX.Y.Z`, tag `vX.Y.Z`, push with tags. Commit/push only when the owner asks.
- Update `docs/HOW-IT-WORKS.md` and `README.md` when adding/removing agents, commands, skills or rules.
