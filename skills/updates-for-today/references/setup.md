# First-time setup

Goal: a personal profile, built mostly from what the engineer has already done, so they only confirm instead of filling in a form. Do the research first and ask everything in one compact message at step 6.

Repeat this per client if they send updates to more than one. Each client gets its own profile file.

## 1. Check Slack access first

Do this before anything else, so nobody answers setup questions only to hit a dead end. Check the tool you're running in, not what the user has connected elsewhere: having Slack connected in one AI tool doesn't give another tool access.

1. **Look for a Slack tool**, including any that load on demand. If there isn't one, stop: say that this tool has no Slack access, give the steps from [connecting.md](connecting.md), and say that setup can continue once it's connected.
2. **Make a real read call:** fetch the user's own Slack profile. A tool can be listed and still fail. If it asks for sign-in or returns an error, stop and say which, rather than treating it as missing.
3. **Look for a tool that posts or drafts messages.** If there's none, continue, but tell the user they'll get a message to copy and paste instead of having it posted.

## 2. Check the other sources

Check GitHub (recommended), then Linear, Granola and Loom (optional). For anything missing, [connecting.md](connecting.md) explains how to connect it in the agent being used.

Any source other than Slack can be skipped and added later. Report what's connected.

## 3. Identify the user

Use the Slack profile from step 1 for user ID, name and timezone. If `gh` is available, get their login with `gh api user --jq .login`.

## 4. Find their daily updates

Search the user's own Slack messages from the last 90 days, newest first. Start with "updates for today" and "update for today". Only if those don't turn up repeated updates, try "daily update", "eod update", "standup" and "today i". Search is usually case-insensitive, so check the capitalisation in the results yourself.

Group the matches by channel:

- **Destination:** the channel with repeated recent updates is the likely destination. Channels named for a client, or with members from outside the company, are strong signals.
- **Self-DMs:** usable as style samples, but never a destination. People often draft there first.
- **Older channels:** an engineer may have changed client. Prefer the most recent, and mention the others so they can add a profile.
- **Thread replies:** note whether updates are top-level posts or replies under a daily thread.

**If there's no history**, as with a new starter, ask them to paste 2–3 messages they like, or to name the channel. Use teammates' updates in that channel only for the expected shape (sections, level of detail), and ask how they'd like to sound. Don't imitate a colleague's personal voice. Record in the profile that the style is provisional and re-learn it after they've posted about five updates.

## 5. Learn the style and infer the sources

Read 8–15 of their most recent updates in full, with their threads. Use recent ones most, since style drifts when someone changes client.

Be concrete enough that another writer could reproduce it:

- **Openers:** exact text and capitalisation. Record every common variant, since many people change theirs from day to day.
- **Structure:** bullet nesting, recurring sections ("prs awaiting review", "questions", "what to do tomorrow") and how often they appear.
- **Links:** display format for PRs, tickets and Looms, for example a bare URL, `#123`, or a word like `pr`.
- **Status wording:** their recurring phrases for work states, such as "picked up", "ready for review" or "wip". These carry much of a person's voice.
- **Detail:** typical length, and how it scales with the amount of work. Whether they explain why, give numbers, or use a "tldr".
- **Testing and confidence:** how they report what they verified, and how they hedge when unsure.
- **Voice:** casing, punctuation, abbreviations, emoji frequency, how they address the client, how they admit blockers and raise questions.
- **Sign-off:** their closing line, if they use one.
- **Thread use:** whether details go in a thread.
- **Continuity:** whether they refer back to earlier updates.

If they have no sample of a situation, such as a hard blocker, leave that item out rather than guessing a phrase.

Pick 3 verbatim examples for the profile: a big day, their shortest typical day, and one that includes blockers or questions. Search results can drop formatting such as backticks, so copy examples from the channel or thread read, not from search results.

Infer the source settings from the same messages:

- **GitHub repos:** the `owner/repo` in PR links.
- **Linear workspace:** the slug in `linear.app/<workspace>` links.
- **Client email domain:** from the channel's external members. Use it to find client meetings in Granola.
- **Loom:** whether Loom links appear at all.

Then find out which AI agents they use and where they work:

```bash
python3 ../scripts/agent_chats.py detect --days 30
```

Run it using the real path to this skill's `scripts` folder. It lists the agents with chats on this machine and the repos they ran in, without showing any chat content. Folders whose repo matches the allow-list are the local repo paths. If it finds no chats, or Python isn't available, leave chats off and ask for the local path instead.

## 6. Confirm in one message

Show what you found and ask them to correct it, rather than asking open questions:

- Destination channel, and whether updates are top-level or threaded
- Style summary, in a few bullets
- GitHub repos, as a strict allow-list. Work in any other repo will never appear in an update
- Linear workspace, Granola meeting filter, and Loom approach, each on or off
- Local repo paths found by `detect`. These catch branches with no PR, unpushed commits and work in progress
- Agent chats: which agents were found, and whether to read their chats in these repos each run. Chats are private, so ask explicitly and leave them off unless the user says yes
- What should never be mentioned to this client. Propose anything you noticed while reading, such as a client asking that certain data stays out of Slack, or internal staff and bots sharing the channel

## 7. Write the profile

Copy [../assets/profile-template.md](../assets/profile-template.md) to `~/.config/updates-for-today/<project>.md`, using a short lowercase client name for `<project>`, and fill it in. Create the folder if needed. Never store passwords, tokens or API keys in the profile.

This location is outside most project folders, so a sandbox may need the user's approval to write there. If it can't be written, give them the finished profile and the path to save it to. If the environment doesn't keep files between sessions, tell them the profile won't persist, so setup would have to run again each time.

Tell them that the profile contains verbatim client messages and stays on their machine, and that it isn't part of the shared skill.

## 8. Offer a first draft

Ask if they'd like to run today's update now. If they typed "updates for TODAY" to get here, continue straight into the main workflow in SKILL.md.

## Re-learning later

When asked to re-learn the style, repeat steps 4–6 for the style only, and update the Style and Examples sections. Keep Sources as they are. Keep Corrections too, and flag any that the recent messages now contradict.
