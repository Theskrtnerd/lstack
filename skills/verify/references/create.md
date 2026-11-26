# Create the project skill

Read the quickstart, build targets, package scripts, routes or command registration, seed routines and end-to-end tests. Identify the app's everyday user interface, its local start command, how it gets isolated data and what an existing harness can drive. Try the repo's documented setup. If a required service or credential is missing, name the blocked step and what would unblock it.

## Choose a home

Inspect tracked files with `git ls-files` to find committed project skills. Follow their directory layout and naming conventions. If there are none, use `.agents/skills/verify-<app>/` with a short lowercase app slug. Before writing, append a root-anchored rule for just this directory to the file located by `git rev-parse --git-path info/exclude`. Preserve existing rules. Confirm with `git check-ignore` and check that no generated files are staged or tracked. Keep evidence outside version control in either layout.

Tell the engineer where the local skill lives and how to invoke it by path. They can offer it to the client in a PR. Leave the decision to commit or share it with them.

## Write for the next checkout session

Give SKILL.md matching name frontmatter and a description naming the app, surface and reason to use it. Include the target and data boundaries from verify so the local skill works on its own. Use exact repo-relative commands with working directories, prerequisites and expected results. Explain how to obtain credentials without recording their values.

- **Launch.** Show how to prepare clean data, run migrations or seeds, allocate a free port or private profile, start the project and wait for a usable screen or prompt. For a one-shot command, prepare the executable and give each invocation the same run-owned data location.
- **Doctor.** Give a repeatable read-only check for app identity, readiness and isolation. Show how to recognize a wrong checkout, occupied resource or unsuitable dataset before a drive. Use a stable identity signal. Matching an entire help listing makes a new command look like a broken installation.
- **Drive.** Use the repo's existing harness or a scriptable interface appropriate to the product. Check available local tools before adding a dependency. If a download is needed, keep its package and browser caches within the permitted workspace. Supply runnable steps with stable controls, public commands and expected results. Document the invocation of each included helper and make directly invoked scripts executable.
- **Evidence.** Choose a distinct durable local output directory per attempt, separate from disposable state. Specify what proves the action, result and effects for this app, including on failure. Persist selected app observations and sanitized failure reasons. Browser and harness diagnostics can include account identifiers even when the app uses synthetic data.
- **Cleanup.** Show how to release the handles and delete the exact scratch paths allocated by launch, even after partial startup. Verify surviving artifacts.

## Map the app

Under the generated skill, create `features/README.md` with shared prerequisites and links to one file per feature. Index distinct user goals separately even when one script exercises several of them. Start with the few main workflows visible in navigation, help or docs. Each file gives the user's goal, entry points, starting state, actions, expected observations, side effects and known obstacles. Mark source-derived journeys pending until exercised. See [the example](feature-map-example/README.md) for the level of detail.

## Execute what you wrote

Starting from the documented prerequisites, follow the generated instructions literally through launch, doctor, a mapped user journey, evidence and cleanup. Resolve recipe errors and repeat from clean state until the written path itself works. Preserve earlier failure evidence. List which seeded paths still need a run. If execution cannot finish, label the skill a draft and identify the blocker.
