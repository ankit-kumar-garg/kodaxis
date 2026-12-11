---
description: Run only the tester - write tests for a work item (or for given files) and run the suite.
argument-hint: <slug | file/folder to test>
---

Target: $ARGUMENTS

1. If the target is a slug in `.cortex/work/`, use the Agent tool with
   `subagent_type: "cortex:tester"` for that work item.
2. Otherwise (a file, folder, or nothing = current uncommitted changes), run the tester and tell it
   to write tests for that code directly and show its report in chat instead of a file.
3. Report pass/fail and failures.
