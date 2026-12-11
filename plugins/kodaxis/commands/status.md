---
description: Show every Kodaxis work item in this project and which stage it is at.
---

1. List the folders in `.kodaxis/work/`. If there are none, say so and suggest `/kodaxis:orchestrate`.
2. For each one, read the front matter (`stage`, `status`) of the files 01–05 that exist.
3. Show a table: slug | last stage reached | status | suggested next command.
   Next command: no requirements -> `/kodaxis:analyze`, requirements -> `/kodaxis:design`,
   design -> `/kodaxis:implement`, implementation -> `/kodaxis:test`,
   tests pass -> `/kodaxis:review`, review approved -> "ready for you to commit".
