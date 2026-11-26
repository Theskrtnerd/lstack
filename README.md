# lstack

Agent skills for Lyra forward-deployed engineers.

lstack is one small set of skills for the whole job: understand a client's codebase, build and fix things with evidence, clear the design bar, show the work, and keep the client informed. It stands alone. You do not need any other skill pack installed.

The design borrows from [pstack](https://github.com/cursor/plugins/tree/main/pstack): one entry-point skill that routes to playbooks, proof on the real app instead of "it compiles", and review that keeps only findings a run can prove. lstack keeps those ideas, drops what depends on one editor or on several model vendors, and adds what a client engagement needs.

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

## Skills

Seven skills. Four ship today and three are planned.

| skill | status | use it when |
|---|---|---|
| `lyra-mode` | planned | starting any non-trivial task. Reads the request, picks a playbook, and runs the other skills as the steps need them. |
| `verify` | planned | a repo has no scripted way to prove behavior. Builds a project-local skill that launches the app, drives it like a user, and captures evidence, with a map of the app's features. Later runs use and maintain it. |
| `review` | planned | a diff is ready and nobody else has read it. Tries to break the change, starting where mistakes are expensive (schema, migrations, auth, money, data deletion), and reports only findings a run proves. |
| [`product-design-taste`](./skills/product-design-taste/SKILL.md) | shipped | you build or review UI. Follows the product's design system and removes generated filler before a client sees it. |
| [`test-record-loom`](./skills/test-record-loom/SKILL.md) | shipped | a feature is built and the client should see it working. Tests it in the running app, records the verified flow, and uploads to Loom. |
| [`updates-for-today`](./skills/updates-for-today/SKILL.md) | shipped | you type `updates for TODAY`. Drafts your daily client update in your own Slack style from GitHub, Linear, Loom and Granola, and posts only after you approve. |
| [`clear-responses`](./skills/clear-responses/SKILL.md) | shipped | you want short, scannable agent replies. A personal preference, not a default. |

## How `lyra-mode` keeps the list short

Playbooks and principles are files inside `lyra-mode`, not separate skills. The agent opens only the playbook the task needs, so adding a playbook does not add a skill to anyone's menu.

### Playbooks

| playbook | for |
|---|---|
| onboard | day one in a client codebase. Get it running, map the architecture and conventions, list what is confusing, propose first wins. |
| investigate | a read-only question. How does this work, why was it built this way, where should this live. |
| bug fix | reproduce it on the real app, find the root cause, fix it, and show the same repro passing. |
| feature | name the data shape first, build in small verified steps, prove it on the real app. |
| UI change | two or three options before code, build the chosen one with `product-design-taste`, click through it as the user, record it. |
| refactor | change structure without changing behavior, with a check that proves behavior held. |
| open a PR | small or stacked, with a body a reviewer can act on in five minutes and a screenshot or recording for every visible change. |
| handoff | an engagement or a piece of work changes hands. Current state, open decisions, how to run and verify. |

### Principles

One line each, indexed in `lyra-mode`.

| principle | rule |
|---|---|
| smallest change | Solve the problem with the least code. Delete before you add. |
| shape first | Decide the data structure and the function boundary before writing logic. |
| root cause | Fix the first place it went wrong. A guard is a fix only when the state it handles is legitimate. |
| prove it works | Check the real artifact: run the feature, read the value. A green build is not proof. |
| verifiable units | Split work into small steps that each end in a check. Size PRs for a reviewer with five minutes. |
| test behavior | Assert what a user of the code can observe, not how it is built. |
| their house, their rules | The client's conventions, tools and AI policy win over your preferences. |
| no slop to client | Nothing reaches a client that a good designer or engineer would not ship. The model's first answer is a draft. |
| show the work | Every visible change comes with a screenshot or a recording. |
| status from the source | Say merged, deployed or tested only when the tool shows it at the time of writing. |
| client boundary | Nothing crosses between clients: no code, context, data or names. Internal Lyra matters stay internal. |

### Client profile

Each engagement gets a profile at `~/.config/lstack/<client>.md`: repos, channels, point of contact, their conventions, their rules on AI tools, and what must never be mentioned outside. `lyra-mode` creates it on first use and every skill reads it. Profiles stay on your machine and never enter this repo or a client repo. `updates-for-today` already works this way.

## Not planned

Ideas that came up and were left out to keep the set small. Each needs a second engineer asking for it before it gets built.

- Intro Loom script and first-call research.
- Weekly priority check-in and other client messages beyond the daily update.
- Watching production after a deploy, and security advisory sweeps.
- Several models reviewing the same change, and per-role model settings.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). The short version: a skill belongs here if a second engineer on a different client would use it unchanged, and a new workflow is usually a playbook inside `lyra-mode`, not a new skill.
