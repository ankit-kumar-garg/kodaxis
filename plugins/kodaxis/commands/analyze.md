---
description: Run only the analyst - turn a request into requirements with acceptance criteria and open questions.
---

Request: the text the user typed after this command

1. Pick a slug and write `.kodaxis/work/<slug>/00-brief.markdown` with the request (see `kodaxis-workflow`).
2. Use the Agent tool with `subagent_type: "kodaxis:analyst"`, giving it the slug.
3. Show the user the acceptance criteria and open questions. Suggest `/kodaxis:design <slug>` next.
