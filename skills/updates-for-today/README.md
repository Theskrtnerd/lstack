# Updates for TODAY

Type `updates for TODAY` in your AI coding agent. It checks what you did since your last update, writes it in your style, and shows you the draft. Nothing goes to the client until you approve it.

## Install

This skill ships with lstack. Follow the install steps in the [lstack README](../../README.md), then start a new session.

## You need

- **Slack access** (required).
- **Any of these** (optional, and the more you connect, the better the draft): GitHub through the `gh` CLI, Linear, Granola, and Loom through the Atlassian connector.
- **Somewhere to keep a file:** your profile is saved on your machine.
- **Python 3** (optional): reads your Claude Code and Codex chats in client repos, if you turn that on during setup. The script is read-only, and chats stay on your machine apart from what your agent reads to write the draft.

[references/connecting.md](references/connecting.md) has the connection steps for each agent.

## First run

Type `updates for TODAY`. If your agent doesn't pick that up by itself, invoke the skill by name. It checks your Slack access first, then finds your past updates, learns your style, works out your repos and Linear workspace from your links, and asks you to confirm.

Your profile is saved to `~/.config/updates-for-today/<client>.md`. It's separate from the skill and from any one agent, so reinstalling won't erase it and you can switch agents without redoing setup. It contains verbatim client messages, so don't share it.

## Later

- `updates for TODAY`: draft today's update.
- "re-learn my update style": refresh your style from recent messages.
- "set up updates for a new client": add another client.
- Edit `~/.config/updates-for-today/<client>.md` directly to change anything.
