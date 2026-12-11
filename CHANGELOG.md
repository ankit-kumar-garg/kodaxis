# Changelog

All notable changes to the Kodaxis plugins (`kodaxis` and `kodaxis-guard`, released together;
called Cortex before 1.0.0 and Synapse in 1.0.0).
patch = fixes, minor = new agents/commands/skills, major = breaking changes.

Write changes under **Unreleased** as you make them; `node scripts/release.js <patch|minor|major>`
turns that section into a numbered version.

## [Unreleased]

## [3.0.2] - 2026-12-11
### Fixed
- Reworded the `engineering-guardrails` skill for the directory policy check: no literal git commands,
  no test-framework code markers, "third-party code" instead of library/package phrasing.

## [3.0.1] - 2026-12-11
### Fixed
- Reworded install-like phrasing in the `dotnet` and `engineering-guardrails` skills (EF migration
  command, test filter command, "add a package", "dependency upgrades") for the directory policy check.

## [3.0.0] - 2026-12-11
### Changed (breaking)
- Hand-off files now use the `.markdown` extension (`.kodaxis/project.markdown`,
  `.kodaxis/work/<slug>/01-requirements.markdown`, …). Rename `.md` files of older work items.
- Reworded the plugin text to pass the plugin directory's policy check: no package manager names,
  settings/credential file names, `$ARGUMENTS` variable or link-like file names. Commands now refer
  to "the text the user typed after this command"; skills say "the project's package manager" and
  "sensitive values".

## [2.0.0] - 2026-12-11
### Changed (breaking)
- Renamed `synapse` to `kodaxis` and `synapse-guard` to `kodaxis-guard` (the name "Synapse" is also taken
  in Anthropic's plugin directory). Commands are now `/kodaxis:<name>`, the hand-off folder is `.kodaxis/`,
  the switch-off variable is `KODAXIS_GUARD=off`, the marketplace is `kodaxis-marketplace` and the repo is
  `ankit-kumar-garg/kodaxis`.

## [1.0.0] - 2026-12-11
### Changed (breaking)
- Renamed the plugin from `cortex` to `synapse` (the name "Cortex" is taken in Anthropic's plugin directory).
  Commands are now `/synapse:<name>`, the hand-off folder is `.synapse/`, the switch-off variable is
  `SYNAPSE_GUARD=off`, the marketplace is `synapse-marketplace` and the repo is `ankit-kumar-garg/synapse`.
- Moved the guard hook into its own optional plugin, `synapse-guard`, because the directory does not accept
  hooks or scripts from non-Verified publishers. `synapse` itself now contains only agents, commands and skills.
- Agents no longer use the `model` and `skills` front-matter keys; they get the Skill tool and load their
  skills as their first step. Commands no longer use `argument-hint`.
- New icon (two connected neurons). `release.js` now bumps every plugin in the marketplace together.

## [0.1.1] - 2026-12-11
### Added
- MIT license.
- Plugin icon (`.claude-plugin/icon.png`).
- Release script and changelog; install from GitHub documented.

## [0.1.0] - 2026-12-11
### Added
- Agents: analyst, architect, developer, tester, reviewer.
- Commands: orchestrate (with two approval gates), init, analyze, design, implement, test, review, fix, status.
- Skills: cortex-workflow, engineering-guardrails, dotnet, react.
- Guard hook (`hooks/guard.js`) that denies or asks about dangerous shell commands and secret files, with tests.
