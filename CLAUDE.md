# Cortex repo

This repo is a Claude Code **plugin** (`plugins/cortex`) plus a local marketplace
(`.claude-plugin/marketplace.json`). See `docs/HOW-IT-WORKS.md` for the design.

## Principles when editing
- Keep every file short and readable — the owner wants to understand all of it.
- Agents follow the shape: front matter → Your job → Steps → Template → Rules.
- Shared knowledge goes in a skill, not copied into agents.
- The orchestrator must stay a command (subagents can't launch subagents).

## Checks
- Hook change → add a case to `scripts/test-guard.js`, run `node scripts/test-guard.js`.
- Any change → `claude plugin validate plugins/cortex`, bump version in `plugin.json`.
- Update `docs/HOW-IT-WORKS.md` and `README.md` when adding/removing agents, commands, skills or rules.
