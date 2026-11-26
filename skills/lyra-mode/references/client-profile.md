# Match or start an engagement

1. Resolve the profile directory from XDG_CONFIG_HOME when set, otherwise from ~/.config. Use its lstack subdirectory. Keep it outside both checkouts. If it resolves inside either, ask for an external location before writing. Leave ~/.config/updates-for-today/ to its own skill.
2. Identify this checkout from its sanitized remote identity, or its local path when offline. Match the repo field or the engagement the engineer named. Search for matching filenames or repo fields without loading unrelated profiles. If two engagements could own it, ask before attaching it to either.
3. For a first visit, inspect contributing and agent instructions, CI, launch and lint config, local branches, the PR template and accessible merged PRs. Strip credentials and query strings from remote identities. Record which source supports each convention. A local branch name alone does not establish the client's merge policy.
4. Fill the fields below in one local Markdown file per engagement. Use a filename-safe client slug. If the client is unknown, use the repo slug provisionally and mark identity unconfirmed. Preserve existing entries when adding a repo. Keep unknowns explicit. Ask together for facts the repo cannot answer and continue independent local work.
5. Update this file when a convention is confirmed or a verified gotcha would save the next engineer time. Record access procedures only. Never copy secrets, private payloads or environment values.

## Profile template

- Client and repo identities (including each base branch):
- Run, test and lint commands, with working directories:
- Branch and commit conventions:
- PR template path or absence, expected size and stacking:
- Reviewers, review process and landing arrangement:
- Permission to commit agent files:
- AI tools allowed and restrictions on sharing context:
- Safe environments and data:
- Project verification skill path per app:
- Update destination and point of contact:
- Topics or information that must never leave the engagement:
- Gotchas, evidence and questions still open:
