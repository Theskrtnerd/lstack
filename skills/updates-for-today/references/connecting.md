# Connecting your agent

The skill doesn't depend on a particular agent or model. It needs these abilities, however they're provided: an MCP connector, a command-line tool, or a built-in integration.

## What's needed

| Source | Required? | Abilities needed | MCP address or tool |
|---|---|---|---|
| Slack | **Yes** | Read own profile, search messages, read channels and threads. Posting or drafting is optional: without it, you get a message to copy and paste | `https://mcp.slack.com/mcp` |
| GitHub | Recommended | List PRs, commits, comments and reviews | `gh` command-line tool, after `gh auth login` |
| Linear | Optional | List your issues and comments | `https://mcp.linear.app/mcp` |
| Granola | Optional | Search meetings, read notes | `https://mcp.granola.ai/mcp` |
| Loom | Optional | List recordings. Without this, Loom links are found in Slack, PRs and tickets | `https://mcp.atlassian.com/v2/mcp`, if your team has Loom through Atlassian |

Your Slack workspace admin may need to approve the connection. Slack publishes its own [setup guide for agents](https://docs.slack.dev/ai/slack-mcp-server/connect-to-harnesses), which is the place to check if the steps below don't work.

Sign in through your agent's own flow, so credentials stay in its credential store. Never paste tokens into a chat or the profile.

## Claude Code

Connect sources in Settings → Connectors. If one needs signing in, type `/mcp` in a session.

## Codex

```bash
codex mcp add slack --url https://mcp.slack.com/mcp
```

```bash
codex mcp login slack
```

Do the same for Linear and Granola, using their addresses above. Codex's default sandbox blocks network access and writes outside the project, so approve them when asked. That covers `gh` calls and saving your profile.

## Any other agent

1. **If it supports MCP:** add the addresses above using its own MCP setup, then sign in.
2. **If it doesn't support MCP:** add a tool or extension that provides the abilities in the table, such as a command-line tool for Slack. The skill will use whatever it finds.
3. **If it can't run any of these:** the skill won't work there, because Slack is required.

Check that it worked by asking your agent to read your own Slack profile.
