# Gathering from each source

`WINDOW` is the timestamp of the last update, in UTC ISO format such as `2026-01-15T14:04:37Z`. Only query what the profile allow-lists. If a tool's parameters differ from what's described here, follow its schema.

## Slack

- Read the replies on the last update's thread. Client questions and requests here are the highest-priority input.
- Read the channel since `WINDOW` for messages that mention the user or respond to them. A channel read can leave out new replies under older threads, so also read the threads of the previous two updates and search the channel for thread messages since `WINDOW`.
- Search the user's own messages since `WINDOW` for `loom.com` and for links to allow-listed repos, to catch work they shared elsewhere. Don't use the content of other channels unless it concerns this client.

## GitHub

Prefer `gh`, or use a GitHub connector for the same information. `gh` needs network access, which some sandboxes block until approved. Run these for each allow-listed repo:

```bash
# PRs I authored that changed since the last update
gh pr list --repo OWNER/REPO --author @me --state all --search "updated:>=WINDOW" --limit 30 \
  --json number,title,url,state,isDraft,createdAt,mergedAt,closedAt,baseRefName,headRefName,reviewDecision,body,commits

# PRs I reviewed
gh pr list --repo OWNER/REPO --state all --search "reviewed-by:@me -author:@me updated:>=WINDOW" --limit 20 \
  --json number,title,url,state,author

# Comments and reviews on a PR
gh pr view NUMBER --repo OWNER/REPO --json comments,reviews
```

An updated timestamp doesn't mean the user did anything, since a bot or a reviewer may have touched the PR. Count a PR as today's work only if at least one of these falls inside the window:

- it was created, merged or closed
- it has a commit with `authoredDate` at or after `WINDOW`. Don't use `committedDate`, because a rebase resets it and makes old commits look new
- the user replied to review comments

Also check every PR mentioned in the last update, even if it doesn't appear above, so you can report what changed or that it's still waiting.

Read the comments and reviews on every PR that counts as today's work, and on any PR tied to an open item from the last update. Answers to open questions, and decisions, often appear only there.

Use the PR body for what changed and why, and the commit list for scope. Bodies go stale: test counts and timings may predate a rebase or later commits, so check the date of any number you use, or leave it out. Don't copy either verbatim, since they're usually written for engineers rather than the client, and they may be in a different voice. Say which branch a PR merged into (`baseRefName`), because "merged" into a staging branch isn't the same as merged to main.

The GitHub events API can show pushes, but its `PushEvent` payloads may carry no commit list, and it covers every repo including personal ones, so filter strictly by repo if you use it.

## Local changes

PR queries miss branches with no PR, unpushed commits and work in progress. For each local repo path in the profile, first check that its `origin` remote matches an allow-listed repo, then run:

```bash
# Commits since the last update, on every branch
git -C PATH log --all --author="NAME_OR_EMAIL" --since="WINDOW" --format="%h %ad %D %s" --date=iso

# Commits that exist only on this machine
git -C PATH log --branches --not --remotes --author="NAME_OR_EMAIL" --format="%h %ad %D %s" --date=iso

# Work in progress, including other checkouts of the repo
git -C PATH worktree list
git -C PATH status -sb
git -C PATH diff --stat HEAD
```

`--since` filters by commit date, so a rebase can bring in old commits: discard any whose author date (`%ad`) falls before the window. Run `status` and `diff` in each worktree, and read a diff only when you need it to understand a change.

Uncommitted changes are never finished work. They may be unrelated, generated, or about to be thrown away. Only mention them if an agent chat or the diff shows they belong to client work, and describe them as in progress.

Without a local path, say at the review step that branches with no PR weren't checked.

## Agent chats

If the profile turns chats on, this shows what the engineer worked on, why, what they tried, and what they decided, including work that never reached a PR:

```bash
python3 SKILL_FOLDER/scripts/agent_chats.py extract --repos OWNER/REPO --since WINDOW --agents claude,codex
```

The script is read-only, and only returns chats that ran inside the listed repos. It returns the engineer's prompts, the agent's closing message for each turn, and files edited, with likely secrets redacted. If it warns that older chats were left out or a log format changed, say so at the review step.

Use chats to explain and connect, not to prove:

- **State comes from GitHub and git.** A chat saying "merged", "tests pass" or "fixed" is a lead, because the agent may be wrong or later work may have changed it. Confirm it in GitHub or git. If you can't, leave it out or mark it `[check: ...]`.
- **Numbers need a source.** Use a measurement from a chat only if the engineer ran it inside the window and nothing later replaced it, and mark it `[check: ...]` unless a PR or commit also shows it.
- **Discussion isn't delivery.** Plans, ideas, and abandoned approaches aren't work done. Mention them only as what was explored or decided.
- **Keep chats private.** Never quote them or reveal their tone, frustrations or side topics. Write the outcome in the engineer's words, and don't mention that the information came from a chat unless they do that themselves.
- **Stay on topic.** A chat in a client repo can still wander into other clients or personal matters. Leave those out.
- **Check drafts against Slack.** A draft in a chat may never have been posted, and it may be out of date. Slack shows what the client has actually seen.
- **Pick up preferences.** If the engineer told an agent how client messages should read, follow that, and offer to add it to the profile's Corrections.

For an agent the script doesn't support, say at the review step that its chats weren't read, or add a parser to the script.

## Linear

Using the profile's workspace, list issues assigned to the user that were updated since `WINDOW`. Note status changes, new issues they created, and comments they wrote. Link tickets to PRs by the identifier in the branch name, PR title or body.

Check that the workspace matches the profile before using results. A Linear connector signs in to a specific workspace, which may belong to a different client.

If an update links tickets, use the same link format as the profile.

## Granola

Search meetings since `WINDOW`, then keep only those that match the profile's filter (attendee email domain or title keywords). Read the notes of what's left, and search the transcript only for a specific decision or number.

Use meetings for decisions, direction and context. Rephrase in the engineer's words. Never quote a transcript, and leave out internal-only meetings unless the outcome is something the client already knows about.

If a meeting doesn't clearly belong to this client, leave it out and mention that at the review step.

## Loom

With a Loom or Atlassian connector, list the user's recordings since `WINDOW`, and use the title and summary.

Without one, collect Loom links from the user's Slack messages, PR bodies and Linear comments since `WINDOW`, and attach each to the piece of work it demonstrates. Don't describe the contents of a video you can't read. Use the surrounding message for context, or add a `[check: ...]` marker. If nothing is found, say at the review step that Looms weren't checked directly, so the user can paste any.
