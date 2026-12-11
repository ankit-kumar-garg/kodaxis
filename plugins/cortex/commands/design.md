---
description: Run only the architect - produce a design and task list for a work item.
argument-hint: <slug>
---

Work item: $ARGUMENTS

1. If no slug was given, list folders in `.cortex/work/` and ask which one.
2. If `01-requirements.md` is missing, tell the user to run `/cortex:analyze` first and stop.
3. Use the Agent tool with `subagent_type: "cortex:architect"`, giving it the slug.
4. Show the approach, task list and risks. Suggest `/cortex:implement <slug>` next.
