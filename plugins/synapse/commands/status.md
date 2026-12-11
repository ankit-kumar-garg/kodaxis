---
description: Show every Synapse work item in this project and which stage it is at.
---

1. List the folders in `.synapse/work/`. If there are none, say so and suggest `/synapse:orchestrate`.
2. For each one, read the front matter (`stage`, `status`) of the files 01–05 that exist.
3. Show a table: slug | last stage reached | status | suggested next command.
   Next command: no requirements -> `/synapse:analyze`, requirements -> `/synapse:design`,
   design -> `/synapse:implement`, implementation -> `/synapse:test`,
   tests pass -> `/synapse:review`, review approved -> "ready for you to commit".
