---
description: Fix a bug the safe way - reproduce it with a failing test, fix it, then review.
---

Bug: $ARGUMENTS

Follow the `kodaxis-workflow` and `engineering-guardrails` skills.

1. Pick a slug starting with `fix-` and write `00-brief.md` with the bug description.
2. Run `kodaxis:tester`: "Write a test that reproduces this bug. It must FAIL now.
   Record the failure in 04-test-report.md." If it cannot reproduce it, stop and ask the user for details.
3. Run `kodaxis:developer`: "Find the root cause and fix it so the failing test in
   04-test-report.md passes. Minimal change. Explain the root cause in 03-implementation.md."
4. Run `kodaxis:tester` again to run the full suite.
5. Run `kodaxis:reviewer`.
6. Summarise: root cause, the fix, test result, review verdict. Don't commit.
