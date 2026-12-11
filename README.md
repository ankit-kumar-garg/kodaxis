# Synapse

My own team of coding agents for Claude Code, packaged as a plugin so it works in every project.
Tuned for **.NET** and **React**.

- **Agents:** analyst, architect, developer, tester, reviewer
- **Orchestrator:** `/synapse:orchestrate` runs the team with two approval gates
- **Skills:** workflow, engineering guardrails, .NET, React
- **Guardrails:** per-agent tool limits and written rules, plus an optional `synapse-guard`
  plugin whose hook blocks or asks about dangerous commands and secret files

Full explanation of every piece: [docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md)

## Install (once, on any machine)
```powershell
claude plugin marketplace add ankit-kumar-garg/synapse
claude plugin install synapse@synapse-marketplace
claude plugin install synapse-guard@synapse-marketplace   # optional safety hook
```
Restart Claude Code. Type `/synapse` to see the commands.
Get the latest release later with `claude plugin marketplace update synapse-marketplace`,
then `claude plugin update synapse@synapse-marketplace` (and `synapse-guard@synapse-marketplace`).

## Use (in any project)
```
/synapse:init                                   # detect stack, build & test commands
/synapse:orchestrate add a password reset page  # full flow, stops for your OK twice
/synapse:fix login fails when email has capitals
/synapse:review                                 # review your current uncommitted changes
/synapse:status                                 # where is each work item?
```
Single steps: `/synapse:analyze`, `/synapse:design`, `/synapse:implement`, `/synapse:test`.

## Releasing a new version
Versions follow semver and are recorded in [CHANGELOG.md](CHANGELOG.md) and as git tags (`v1.0.0`, …).
Both plugins share one version and are released together.
```powershell
# 1. make changes, note them under "## [Unreleased]" in CHANGELOG.md
node scripts/test-guard.js                       # if you touched the hook
claude plugin validate plugins/synapse --profile directory
# 2. bump the version (patch = fix, minor = new agent/command/skill, major = breaking)
node scripts/release.js minor
# 3. commit, tag, push (the script prints these)
git add -A; git commit -m "release: v1.1.0"; git tag v1.1.0; git push --follow-tags
# 4. pull it into Claude Code
claude plugin marketplace update synapse-marketplace
claude plugin update synapse@synapse-marketplace
claude plugin update synapse-guard@synapse-marketplace
```
Then restart Claude Code. To try changes before releasing, load straight from disk:
`claude --plugin-dir D:\DevAgent\plugins\synapse`.

## Layout
```
.claude-plugin/marketplace.json   marketplace (lists both plugins)
plugins/synapse/                  the agent team (submitted to Anthropic's plugin directory)
  .claude-plugin/plugin.json      plugin name + version, icon.png
  agents/                         analyst, architect, developer, tester, reviewer
  commands/                       orchestrate, init, analyze, design, implement, test, review, fix, status
  skills/                         synapse-workflow, engineering-guardrails, dotnet, react
plugins/synapse-guard/            optional safety hook (GitHub install only; the directory
  hooks/                          doesn't accept hooks from non-Verified publishers)
scripts/test-guard.js             tests for the guard hook
scripts/release.js                bumps the version of both plugins + CHANGELOG
docs/HOW-IT-WORKS.md              the why and how of everything
```
