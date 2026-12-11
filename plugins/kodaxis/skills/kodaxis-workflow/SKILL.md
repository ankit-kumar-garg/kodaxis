---
name: kodaxis-workflow
description: How the Kodaxis team works together - the .kodaxis/ folder, the project profile, the hand-off files between agents, and the stage order. Use whenever running or continuing a Kodaxis work item.
---

# Kodaxis workflow

The agents never talk to each other directly. They communicate through **files**
in the project being worked on. This makes every step visible and reviewable,
and lets you stop and resume at any point.

## Folder layout (inside the target project)
```
.kodaxis/
  project.md                 <- project profile (stack, build/test commands)
  work/
    <slug>/                  <- one folder per feature / bug, e.g. add-login-page
      00-brief.md            <- the original request (written by the orchestrator)
      01-requirements.md     <- analyst
      02-design.md           <- architect
      03-implementation.md   <- developer
      04-test-report.md      <- tester
      05-review.md           <- reviewer
```
Each file starts with front matter: `stage:` and `status:`.
`/kodaxis:status` reads these to show where every work item is.

## Stage order
```
brief -> requirements -> [HUMAN GATE] -> design -> [HUMAN GATE]
      -> implementation -> testing -> review -> done
                 ^            |          |
                 +---- fix ---+----------+   (max 3 loops, then ask the human)
```

## Slug
Lower-case, words joined by `-`, max ~5 words. Example: "Add password reset email" -> `add-password-reset-email`.

## Project profile: `.kodaxis/project.md`
Created by `/kodaxis:init` (or by the orchestrator if missing). Detect, don't guess:
- .NET: look for `*.sln`, `*.csproj`, `global.json`, `Directory.Build.props`.
- React: look for `package.json` with `react`; detect package manager from the lock file
  (`package-lock.json` -> npm, `pnpm-lock.yaml` -> pnpm, `yarn.lock` -> yarn); Vite vs Next.js.
- Test frameworks: xUnit/NUnit/MSTest in csproj; Vitest/Jest/Playwright in package.json.

```markdown
# Project profile
## Stack
- Backend: .NET 8, ASP.NET Core Web API (src/Api)
- Frontend: React 18 + TypeScript + Vite (web/)
## Commands
- Build: `dotnet build` ; `cd web && npm run build`
- Test:  `dotnet test`  ; `cd web && npm test -- --run`
- Lint:  `cd web && npm run lint`
## Conventions noticed
- ...
```
