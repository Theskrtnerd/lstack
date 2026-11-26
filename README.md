# lstack

Agent skills for Lyra forward-deployed engineers.

[pstack](https://github.com/cursor/plugins/tree/main/pstack) makes an agent write rigorous code. lstack covers the rest of an engagement: getting into a client's codebase fast, clearing the design bar, proving the work with something the client can watch, and keeping them informed without it costing you an hour a day.

lstack does not replace pstack. Install both. lstack skills hand engineering work (verification skills, review panels, stacked PRs) to pstack when it is installed, and fall back to plain steps when it is not.

## Install

The repo is private, so you need GitHub access to it first.

**Claude Code**

```
/plugin marketplace add Theskrtnerd/lstack
/plugin install lstack@lyra
```

Claude Code prefixes plugin skills, so `updates-for-today` is `/lstack:updates-for-today`. To update later, run `claude plugin update lstack@lyra`.

**Codex, Cursor and other agents**

```bash
npx skills add Theskrtnerd/lstack
```

It asks which skills you want and which agent to install them for. If your agent has no skills folder, clone the repo and tell the agent to read `skills/<name>/SKILL.md`.

## What ships today

| skill | use it when |
|---|---|
| [`updates-for-today`](./skills/updates-for-today/SKILL.md) | you type `updates for TODAY`. Drafts your daily client update in your own Slack style from GitHub, Linear, Loom and Granola, and posts only after you approve. |
| [`test-record-loom`](./skills/test-record-loom/SKILL.md) | a feature is built and the client should see it working. Tests it in the running app, records the verified flow, and uploads to Loom. |
| [`product-design-taste`](./skills/product-design-taste/SKILL.md) | you build or review UI. Follows the product's design system and removes generated filler before a client sees it. |
| [`clear-responses`](./skills/clear-responses/SKILL.md) | you want short, scannable agent replies. A personal preference, not a default. |

## How lstack is organised

Skills are grouped by where you are in an engagement, not by technology. Client stacks differ too much for stack-specific skills to be shared; the engagement lifecycle is the same for everyone.

| group | covers |
|---|---|
| **engage** | before and around the work: prep, first call, trial, handoff |
| **deliver** | the build loop: understand, design, build, prove, open a PR |
| **communicate** | everything the client reads: updates, questions, demos |
| **principles** | short rules the other skills cite by name |
| **meta** | setup, help, and improving lstack itself |

Two ideas hold it together.

**One client profile.** Each engagement gets a profile at `~/.config/lstack/<client>.md`: repos, channels, point of contact, their conventions, their rules on AI tools, and what must never be mentioned outside. Every skill reads it. Profiles stay on your machine and never enter this repo or a client repo. `updates-for-today` already works this way; the planned `setup-lstack` extends the same profile to the other skills.

**One entry point.** `lyra-mode` (planned) reads the task and the client profile, picks a playbook, and runs the other skills as the steps need them. You should not have to remember skill names.

## Roadmap

Nothing below is built yet. Names and scope are open; open an issue or PR to argue for a change.

### engage

| skill | use it when |
|---|---|
| `intro-loom` | you need a new intro Loom. Drafts the script and slides: forward-deployed framing, one quantified outcome per slide, drawn from your impact log. |
| `first-call-prep` | you have been pitched to a client. Researches their product, stack and team, and prepares what to ask and what to show. |
| `client-onboard` | day one in a new codebase. Gets it running, maps the architecture and conventions, lists what is confusing, and proposes first wins. Writes the client profile. |
| `trial-plan` | a trial starts. Plans visible wins for the trial window and the update cadence. |
| `impact-log` | work lands. Keeps a running record of outcomes with numbers and links, for reviews and the next intro Loom. |
| `handoff` | an engagement ends. Writes the handoff document, lists open work and decisions, and checks access is returned. |

### deliver

| skill | use it when |
|---|---|
| `lyra-mode` | starting any non-trivial task. Routes to a playbook: onboarding, feature, UI change, bug fix, PR, handoff. |
| `design-variants` | a feature has UI. Produces two or three options in a design canvas or HTML before any code, so the client picks a direction early. |
| `click-through` | UI is ready to show. Walks the flow end to end as the user, across states and widths, and reports what a designer would reject. |
| `reviewable-pr` | opening a PR. Small or stacked, risk-rated, with screenshots or a Loom for every visible change, and a body a reviewer can act on in five minutes. |
| `split-pr` | an agent produced one large diff. Splits it into a stack of units that each verify alone. |
| `self-review` | before a client reads the diff. Reviews the parts where mistakes are expensive: schema, migrations, auth, money, data deletion. |
| `prod-watch` | your change is deployed. Checks logs and errors for it, so you report a problem before the client finds it. |
| `security-sweep` | advisories land. Checks the repos in the client profile against this week's advisories and lists what needs patching. |

### communicate

| skill | use it when |
|---|---|
| `priority-sync` | weekly, or when priorities feel unclear. States what you believe the priorities are and asks the client to confirm or reorder. |
| `unblock-ask` | you are blocked on the client. Writes the question with context, options, a recommendation, and what you will do if nobody answers. |
| `client-reply` | the client asked something in a thread. Drafts the answer from evidence in the repo and tools. |
| `meeting-to-actions` | a client call ended. Turns the meeting notes into action items, tickets, and a line for the next update. |

### principles

One short skill each, in the style of pstack's principles.

| principle | rule |
|---|---|
| `outcomes-not-code` | The client reviews what you built, not how. Own the feature end to end: review, test, deploy, watch. |
| `no-slop-to-client` | Nothing reaches a client that a good designer would not ship. The first thing the model gives you is a draft. |
| `show-the-work` | Every visible change comes with a screenshot or a recording. |
| `status-from-the-source` | Say merged, deployed or tested only when the tool shows it at the time of writing. |
| `small-reviewable-units` | Size work for a reviewer with five minutes. |
| `their-house-their-rules` | The client's conventions, tools and AI policy win over your preferences. |
| `client-boundary` | Nothing crosses between clients: no code, context, data or names. Internal Lyra matters stay internal. |
| `close-the-loop` | Every client ask is answered or acknowledged in the next update. With a timezone gap, silence costs a day. |

### subagents

| agent | job |
|---|---|
| `design-critic` | Read-only. Reviews rendered UI against the product's design system and returns specific findings. |
| `busy-founder` | Read-only. Reads a PR or update as the client would in two minutes and reports what is unclear. |
| `leak-check` | Read-only. Scans an outbound message or PR for other clients, internal matters, secrets and personal data. |

### meta

| skill | use it when |
|---|---|
| `setup-lstack` | first install or a new client. Detects your agent and connected tools, and creates the client profile. |
| `lstack-help` | you are unsure which skill fits. |
| `reflect` | a task went badly or well. Captures the lesson as a skill edit and opens a PR here. |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). The short version: a skill belongs here if a second engineer on a different client would use it unchanged.
