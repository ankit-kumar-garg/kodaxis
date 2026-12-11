---
description: Run only the developer - implement the tasks in a work item's design.
---

Work item: the text the user typed after this command

1. If no slug was given, list folders in `.kodaxis/work/` and ask which one.
2. If `02-design.markdown` is missing, tell the user to run `/kodaxis:design` first and stop.
3. Use the Agent tool with `subagent_type: "kodaxis:developer"`, giving it the slug.
4. Report files changed and the build result. Suggest `/kodaxis:test <slug>` next.
