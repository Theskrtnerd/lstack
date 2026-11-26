# Bug fix

1. Use verify to run the failing user action with disposable data. Keep the inputs, expected outcome and observed failure. If it cannot be reproduced, narrow the conditions before proposing a fix.
2. Trace the failing action to the first incorrect state. Check a competing explanation against the running product when the cause is ambiguous.
3. If a focused behavior test is cheap, add it and see it fail for that reason before editing the implementation. Otherwise record why the real repro is the appropriate check.
4. Make the smallest correction supported by the trace. Replay the original action with the same starting conditions through verify. Run the regression test and relevant repo checks.
5. Follow [Open a PR](open-a-pr.md) with the before and after evidence.

Reply with the user-visible result, cause and location, failing and passing evidence, test result or omission reason, and PR or local draft.
