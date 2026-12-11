---
description: Run only the analyst - turn a request into requirements with acceptance criteria and open questions.
---

Request: $ARGUMENTS

1. Pick a slug and write `.synapse/work/<slug>/00-brief.md` with the request (see `synapse-workflow`).
2. Use the Agent tool with `subagent_type: "synapse:analyst"`, giving it the slug.
3. Show the user the acceptance criteria and open questions. Suggest `/synapse:design <slug>` next.
