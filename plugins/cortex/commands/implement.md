---
description: Run only the developer - implement the tasks in a work item's design.
argument-hint: <slug>
---

Work item: $ARGUMENTS

1. If no slug was given, list folders in `.cortex/work/` and ask which one.
2. If `02-design.md` is missing, tell the user to run `/cortex:design` first and stop.
3. Use the Agent tool with `subagent_type: "cortex:developer"`, giving it the slug.
4. Report files changed and the build result. Suggest `/cortex:test <slug>` next.
