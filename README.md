# Kodaxis

My own team of coding agents for Claude Code, packaged as a plugin so it works in every project.
Tuned for **.NET** and **React**.

- **Agents:** analyst, architect, developer, tester, reviewer
- **Orchestrator:** `/kodaxis:orchestrate` runs the team with two approval gates
- **Skills:** workflow, engineering guardrails, .NET, React
- **Guardrails:** per-agent tool limits and written rules, plus an optional `kodaxis-guard`
  plugin whose hook blocks or asks about dangerous commands and secret files

Full explanation of every piece: [docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md)

## Install (once, on any machine)
```powershell
claude plugin marketplace add ankit-kumar-garg/kodaxis
claude plugin install kodaxis@kodaxis-marketplace
claude plugin install kodaxis-guard@kodaxis-marketplace   # optional safety hook
```
Restart Claude Code. Type `/kodaxis` to see the commands.
Get the latest release later with `claude plugin marketplace update kodaxis-marketplace`,
then `claude plugin update kodaxis@kodaxis-marketplace` (and `kodaxis-guard@kodaxis-marketplace`).

## Use (in any project)
```
/kodaxis:init                                   # detect stack, build & test commands
/kodaxis:orchestrate add a password reset page  # full flow, stops for your OK twice
/kodaxis:fix login fails when email has capitals
/kodaxis:review                                 # review your current uncommitted changes
/kodaxis:status                                 # where is each work item?
```
Single steps: `/kodaxis:analyze`, `/kodaxis:design`, `/kodaxis:implement`, `/kodaxis:test`.

## Releasing a new version
Versions follow semver and are recorded in [CHANGELOG.md](CHANGELOG.md) and as git tags (`v2.0.0`, …).
Both plugins share one version and are released together.
```powershell
# 1. make changes, note them under "## [Unreleased]" in CHANGELOG.md
node scripts/test-guard.js                       # if you touched the hook
claude plugin validate plugins/kodaxis --profile directory
# 2. bump the version (patch = fix, minor = new agent/command/skill, major = breaking)
node scripts/release.js minor
# 3. commit, tag, push (the script prints these)
git add -A; git commit -m "release: v2.1.0"; git tag v2.1.0; git push --follow-tags
# 4. pull it into Claude Code
claude plugin marketplace update kodaxis-marketplace
claude plugin update kodaxis@kodaxis-marketplace
claude plugin update kodaxis-guard@kodaxis-marketplace
```
Then restart Claude Code. To try changes before releasing, load straight from disk:
`claude --plugin-dir D:\DevAgent\plugins\kodaxis`.

## Layout
```
.claude-plugin/marketplace.json   marketplace (lists both plugins)
plugins/kodaxis/                  the agent team (submitted to Anthropic's plugin directory)
  .claude-plugin/plugin.json      plugin name + version, icon.png
  agents/                         analyst, architect, developer, tester, reviewer
  commands/                       orchestrate, init, analyze, design, implement, test, review, fix, status
  skills/                         kodaxis-workflow, engineering-guardrails, dotnet, react
plugins/kodaxis-guard/            optional safety hook (GitHub install only; the directory
  hooks/                          doesn't accept hooks from non-Verified publishers)
scripts/test-guard.js             tests for the guard hook
scripts/release.js                bumps the version of both plugins + CHANGELOG
docs/HOW-IT-WORKS.md              the why and how of everything
```
