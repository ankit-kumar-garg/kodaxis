---
description: Detect this project's stack and build/test commands and save them to .cortex/project.md, which every Cortex agent reads.
---

Create (or refresh) `.cortex/project.md` for the current project.

1. Follow "Project profile" in the `cortex-workflow` skill. Detect from real files — don't guess.
2. Try the build and test commands once to confirm they work. Record the result.
3. Note 3–8 conventions you actually observed (folder structure, naming, test style).
4. If `.cortex/project.md` already exists, show what changed instead of silently overwriting.
5. Tell the user what you found, and that `.cortex/` can be committed (shared with the team)
   or added to `.gitignore` — their choice.
