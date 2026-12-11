---
description: Run only the reviewer - review a work item, or the current uncommitted changes, for bugs, security and design fit.
---

Target: the text the user typed after this command

1. If the target is a slug in `.kodaxis/work/`, use the Agent tool with
   `subagent_type: "kodaxis:reviewer"` for that work item.
2. Otherwise, run the reviewer on the current uncommitted changes (`git diff`) and have it
   return the review in chat instead of a file.
3. Show the verdict and the blocking items.
