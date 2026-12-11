---
description: Run only the architect - produce a design and task list for a work item.
---

Work item: the text the user typed after this command

1. If no slug was given, list folders in `.kodaxis/work/` and ask which one.
2. If `01-requirements.markdown` is missing, tell the user to run `/kodaxis:analyze` first and stop.
3. Use the Agent tool with `subagent_type: "kodaxis:architect"`, giving it the slug.
4. Show the approach, task list and risks. Suggest `/kodaxis:implement <slug>` next.
