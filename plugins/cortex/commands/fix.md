---
description: Fix a bug the safe way - reproduce it with a failing test, fix it, then review.
argument-hint: <bug description>
---

Bug: $ARGUMENTS

Follow the `cortex-workflow` and `engineering-guardrails` skills.

1. Pick a slug starting with `fix-` and write `00-brief.md` with the bug description.
2. Run `cortex:tester`: "Write a test that reproduces this bug. It must FAIL now.
   Record the failure in 04-test-report.md." If it cannot reproduce it, stop and ask the user for details.
3. Run `cortex:developer`: "Find the root cause and fix it so the failing test in
   04-test-report.md passes. Minimal change. Explain the root cause in 03-implementation.md."
4. Run `cortex:tester` again to run the full suite.
5. Run `cortex:reviewer`.
6. Summarise: root cause, the fix, test result, review verdict. Don't commit.
