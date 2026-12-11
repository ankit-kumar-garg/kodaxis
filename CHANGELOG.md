# Changelog

All notable changes to the Cortex plugin. Versions follow [semver](https://semver.org):
patch = fixes, minor = new agents/commands/skills, major = breaking changes.

Write changes under **Unreleased** as you make them; `node scripts/release.js <patch|minor|major>`
turns that section into a numbered version.

## [Unreleased]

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
