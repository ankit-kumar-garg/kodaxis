---
description: Detect this project's stack and build/test commands and save them to .kodaxis/project.markdown, which every Kodaxis agent reads.
---

Create (or refresh) `.kodaxis/project.markdown` for the current project.

1. Follow "Project profile" in the `kodaxis-workflow` skill. Detect from real files — don't guess.
2. Try the build and test commands once to confirm they work. Record the result.
3. Note 3–8 conventions you actually observed (folder structure, naming, test style).
4. If `.kodaxis/project.markdown` already exists, show what changed instead of silently overwriting.
5. Tell the user what you found, and that `.kodaxis/` can be committed (shared with the team)
   or added to `.gitignore` — their choice.
