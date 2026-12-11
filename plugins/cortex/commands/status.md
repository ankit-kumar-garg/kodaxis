---
description: Show every Cortex work item in this project and which stage it is at.
---

1. List the folders in `.cortex/work/`. If there are none, say so and suggest `/cortex:orchestrate`.
2. For each one, read the front matter (`stage`, `status`) of the files 01–05 that exist.
3. Show a table: slug | last stage reached | status | suggested next command.
   Next command: no requirements -> `/cortex:analyze`, requirements -> `/cortex:design`,
   design -> `/cortex:implement`, implementation -> `/cortex:test`,
   tests pass -> `/cortex:review`, review approved -> "ready for you to commit".
