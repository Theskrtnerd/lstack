# Feature

1. Trace the closest existing journey from its public entry point to its data owner. Define the outcome a user can observe.
2. Decide the input and stored shapes, compatibility with existing data, and which function owns each decision. For a designed screen, follow the UI selection step before writing its code.
3. Implement one working slice at a time. Check the observable result of each before extending it.
4. Use verify to drive the full feature. For changes to schema, migrations, auth, money or data deletion, run review and recheck fixes for reproduced findings.
5. Follow [Open a PR](open-a-pr.md).

Reply with the new capability, data and boundary decisions, checks and evidence, any remaining risk, and the PR or draft.
