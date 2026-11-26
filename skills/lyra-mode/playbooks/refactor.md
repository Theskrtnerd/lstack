# Refactor

1. Name the behavior that must survive the move, including existing callers, stored inputs and failure cases. Capture a passing check through the affected interface before changing structure.
2. Name the simpler structure. Make one move at a time and replay the check after each. Keep any proposed behavior change in separate work.
3. Inspect the final diff for accidental logic changes. Use verify to replay the baseline on the finished product and compare results.

Reply with the structural change, the contract preserved, before and after evidence and any uncovered cases.
