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
  project.markdown           <- project profile (stack, build/test commands)
  work/
    <slug>/                  <- one folder per feature / bug, e.g. add-login-page
      00-brief.markdown            <- the original request (written by the orchestrator)
      01-requirements.markdown     <- analyst
      02-design.markdown           <- architect
      03-implementation.markdown   <- developer
      04-test-report.markdown      <- tester
      05-review.markdown           <- reviewer
```
All of these are Markdown files with the long `.markdown` extension (always use exactly these names).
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
Lower-case, words joined by `-`, max ~5 words. Example: "Add order export to CSV" -> `add-order-export-csv`.

## Project profile: `.kodaxis/project.markdown`
Created by `/kodaxis:init` (or by the orchestrator if missing). Detect, don't guess:
- .NET: look for solution and C# project files (`*.sln`, `*.csproj`).
- React: look for a Node project manifest that lists `react`. Use the JavaScript package manager
  that the project's lock file belongs to, and its `build` / `test` / `lint` scripts. Vite or Next.js?
- Test frameworks: xUnit/NUnit/MSTest in the C# test projects; Vitest/Jest/Playwright in the Node manifest.

```markdown
# Project profile
## Stack
- Backend: .NET 8, ASP .NET Core Web API (src/Api)
- Frontend: React 18 + TypeScript + Vite (web/)
## Commands
- Build: `dotnet build` ; in web/: the package manager's `build` script
- Test:  `dotnet test`  ; in web/: the `test` script, in run-once (non-watch) mode
- Lint:  in web/: the `lint` script
## Conventions noticed
- ...
```
Write the exact commands you found (with the real package manager) into the profile.
