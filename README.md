# Cortex

My own team of coding agents for Claude Code, packaged as a plugin so it works in every project.
Tuned for **.NET** and **React**.

- **Agents:** analyst, architect, developer, tester, reviewer
- **Orchestrator:** `/cortex:orchestrate` runs the team with two approval gates
- **Skills:** workflow, engineering guardrails, .NET, React
- **Guardrails:** a hook that blocks or asks about dangerous commands and secret files

Full explanation of every piece: [docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md)

## Install (once, on any machine)
```powershell
claude plugin marketplace add ankit-kumar-garg/cortex
claude plugin install cortex@cortex-marketplace
```
Restart Claude Code. Type `/cortex` to see the commands.
Get the latest release later with `claude plugin marketplace update cortex-marketplace`
and `claude plugin update cortex@cortex-marketplace`.

## Use (in any project)
```
/cortex:init                                   # detect stack, build & test commands
/cortex:orchestrate add a password reset page  # full flow, stops for your OK twice
/cortex:fix login fails when email has capitals
/cortex:review                                 # review your current uncommitted changes
/cortex:status                                 # where is each work item?
```
Single steps: `/cortex:analyze`, `/cortex:design`, `/cortex:implement`, `/cortex:test`.

## Releasing a new version
Versions follow semver and are recorded in [CHANGELOG.md](CHANGELOG.md) and as git tags (`v0.1.0`, …).
```powershell
# 1. make changes, note them under "## [Unreleased]" in CHANGELOG.md
node scripts/test-guard.js                       # if you touched the hook
claude plugin validate plugins/cortex
# 2. bump the version (patch = fix, minor = new agent/command/skill, major = breaking)
node scripts/release.js minor
# 3. commit, tag, push (the script prints these)
git add -A; git commit -m "release: v0.2.0"; git tag v0.2.0; git push --follow-tags
# 4. pull it into Claude Code
claude plugin marketplace update cortex-marketplace
claude plugin update cortex@cortex-marketplace
```
Then restart Claude Code. To try changes before releasing, load straight from disk:
`claude --plugin-dir D:\DevAgent\plugins\cortex`.

## Layout
```
.claude-plugin/marketplace.json   marketplace (lists the plugin)
plugins/cortex/
  .claude-plugin/plugin.json      plugin name + version
  agents/                         analyst, architect, developer, tester, reviewer
  commands/                       orchestrate, init, analyze, design, implement, test, review, fix, status
  skills/                         cortex-workflow, engineering-guardrails, dotnet, react
  hooks/                          hooks.json + guard.js
scripts/test-guard.js             tests for the guard hook
docs/HOW-IT-WORKS.md              the why and how of everything
```
