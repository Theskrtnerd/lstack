# Open a PR

1. Identify the target repo, base and head. Read the client's PR template, conventions and review process. Inspect the entire proposed diff, including relevant uncommitted work; distinguish what a pushed branch would actually contain.
2. Size the review for five minutes. Separate mechanical edits from logic and split a larger change into independently checkable PRs. Preserve unrelated work.
3. Check the actual artifact via verify, reusing current evidence for the exact change. Run applicable repo checks. Include a screenshot or recording for every visible change. Keep missing checks explicit.
4. Draft the title and body in the client's format. Cover why, what changed, risk level and reason, verification and evidence. Flag schema, migrations, auth, money or data deletion by name when touched. Inspect the evidence and strip private context. For a local draft give usable local paths; do not claim the reviewer can access them remotely.
5. Show the draft and wait unless the engineer explicitly requested opening this PR. Respect a local-only request or missing remote. Only push or merge to the client's default branch if the profile confirms that arrangement and the engineer approves the exact operation. Confirm any published PR and its base and head from the host.

Reply with the PR link or the local title and body, intended base and head, evidence and remaining risks or approval needed.
