---
description: Run only the analyst - turn a request into requirements with acceptance criteria and open questions.
argument-hint: <feature request>
---

Request: $ARGUMENTS

1. Pick a slug and write `.cortex/work/<slug>/00-brief.md` with the request (see `cortex-workflow`).
2. Use the Agent tool with `subagent_type: "cortex:analyst"`, giving it the slug.
3. Show the user the acceptance criteria and open questions. Suggest `/cortex:design <slug>` next.
