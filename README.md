# dev-plugin

Dev Workflow 0.2.0 provides eleven on-demand skills for taking a software
idea from an open question to a reviewed change. The shared rules stay small.
Load only the skills needed for the requested outcome.

## Start with a question

Ask in plain language or invoke the router with `$dev` in Codex or `/dev`
on hosts that expose skills as slash commands. You can also select a
specialist directly.

- “Explore ways to help commuters finish uploads when the signal drops.”
- “Turn our chosen approach into a PRD and save it.”
- “Compare checkpoint designs and diagram what happens after a timeout.”

## From idea to delivery

For a new product, begin with the problem. For an existing change, start at
the relevant step and stop at the requested outcome. A bug fix can go
straight to implementation.

```mermaid
flowchart TD
    A[Idea or problem] --> B["dev-explore · Compare possibilities"]
    B --> C["dev-prd · Define outcomes and scope"]
    C --> D["dev-design · Choose an approach"]
    D --> E["dev-spec · Specify behavior and contracts"]
    E --> F["dev-track · Plan increments"]
    F --> G["dev-implement · Build a slice"]
    G --> H["dev-verify · Check the evidence"]
    H -->|Checks pass| I["dev-pr · Review and deliver"]
    H -->|Defect found| G
```

The router, repository setup and documentation review are available throughout.
For branching journeys, system boundaries and state changes, skills embed
[Mermaid diagrams](skills/dev-doc-review/references/diagramming.md) in the
document that owns the explanation. Exploration stays in chat by default.

## What's included

- [`dev`](skills/dev/SKILL.md) selects the next skill and carries decisions between requested stages.
- [`dev-explore`](skills/dev-explore/SKILL.md) frames problems, brainstorms alternatives and challenges assumptions.
- [`dev-prd`](skills/dev-prd/SKILL.md) turns evidence and decisions into a [product requirements document](skills/dev-prd/resources/prd.md).
- [`dev-design`](skills/dev-design/SKILL.md) compares options and drafts [designs](skills/dev-design/resources/design.md), [RFCs](skills/dev-design/resources/rfc.md) and [ADRs](skills/dev-design/resources/adr.md).
- [`dev-spec`](skills/dev-spec/SKILL.md) links requirements, acceptance examples, contracts and tests.
- [`dev-track`](skills/dev-track/SKILL.md) plans roadmap increments, trials, GitHub issues and milestones.
- [`dev-implement`](skills/dev-implement/SKILL.md) builds vertical slices with Design by Contract and test-driven development.
- [`dev-verify`](skills/dev-verify/SKILL.md) selects checks, measures changed-code coverage and records exceptions.
- [`dev-pr`](skills/dev-pr/SKILL.md) handles JJ and Git commits, GitHub pull requests, CI and review threads.
- [`dev-doc-review`](skills/dev-doc-review/SKILL.md) checks source docs, Markdown, decision records and diagrams.
- [`dev-bootstrap`](skills/dev-bootstrap/SKILL.md) initializes missing conventions, audits existing repositories and migrates selected artifacts.

The bundled spec and roadmap validators run with Node.js. Skills prefer
repository tooling when available.

## Where to find and save documents

Start with this plugin's [product scope](docs/PRD.md), [technical design](docs/DESIGN.md)
or [workflow evaluations](evals/README.md).

In your project, keep established paths. Otherwise start with a living
`docs/PRD.md` for user outcomes and `docs/DESIGN.md` for current architecture.
Link independent feature work from those overviews. Keep `ROADMAP.md` and
generated `TRACEABILITY.md` at the root when used. Group large registries
by domain under `specifications/requirements/` and `specifications/contracts/`.
See the [document layout](skills/dev-doc-review/references/document-layout.md)
for placement, examples and when to split a document.

## Bring an existing project into the workflow

Use plain language or invoke `dev` or `dev-bootstrap` directly (using `/dev`
or `$dev` depending on your host). The requested outcome determines the mode.

| Mode | Example | Effect |
| --- | --- | --- |
| Initialize | “Bootstrap this repo with our existing conventions.” | Fill gaps in project instructions, contributor guidance, roadmap and spec directories. Keep existing document locations. |
| Audit | “Audit our repo against dev-plugin and propose a migration plan.” | Return findings, risk and proposed moves in chat. No writes or project scripts. |
| Adopt | “Migrate our product and design docs to dev-plugin conventions. Fix links and CI paths.” | Apply scoped structural moves and verify the result. Leave unrelated areas alone. |

For example, an ordinary edit to a root `PRD.md` stays there. Adopting the
default layout moves it to `docs/PRD.md` and updates references. If both files
already exist, the agent flags the conflict and leaves the pair untouched.
Adoption preserves specification IDs and semantics. Review proposed merges
or retirements separately.

## Installation

### Codex

Use `$dev` or name a specialist such as `$dev-explore`. Codex CLI 0.180.0
rejects literal `/dev` as an unrecognized slash command.

From the checkout root, register this local marketplace and install Dev Workflow for your user account.

```sh
codex plugin marketplace add .
codex plugin add dev-plugin@efuquen-dev
codex plugin list --marketplace efuquen-dev
```

Confirm that `dev-plugin@efuquen-dev` is installed and enabled. The plugin provides
all eleven skills. Its [SessionStart hook](hooks/hooks.json) uses `cat` to load
[rules/AGENTS.md](rules/AGENTS.md) across repositories without editing your global
or project instructions.

#### Trust the hook

1. Run `codex` in a terminal and enter `/hooks` in the interactive CLI.
2. Find the `SessionStart` hook for `dev-plugin@efuquen-dev`. Review the command
   and confirm it only runs `cat` on the installed plugin’s `rules/AGENTS.md`.
3. Choose **Trust** and start a new session. If the hook is missing from desktop
   settings, use the CLI with the same Codex profile.

#### Verify automatic loading

Start a fresh chat in an empty directory outside this checkout. Ask the following
without mentioning the expected answers.

> Without using tools or reading files, what limits does the Engineering Working
> Agreement suggest for exploratory output and initial failure excerpts?
> List its five status terms in order.

Check that Codex answers without tool calls and gives **around 100 lines per call**
and **20 lines per failure**, followed by `implemented`, `verified`, `committed`,
`pushed`, and `released`.

If the rules are missing, check that the plugin is enabled and the hook is trusted
in `/hooks`. Codex caches the checkout. After editing rules, hooks, or skills,
rerun `codex plugin add dev-plugin@efuquen-dev`, review the hook again if prompted in
`/hooks`, and repeat the test in a new session.

### Gemini global install

Clone this repository and register it in `~/.gemini/config/plugins.json`:

```json
{
  "entries": [
    { "path": "~/Code/github/efuquen/dev-plugin" }
  ]
}
```

Alternatively, clone or symlink it directly into `~/.gemini/config/plugins/dev-plugin`.

### Gemini per-repo / team install

Add `.agents/plugins.json` to a repository pointing to a shared checkout or submodule:

```json
{
  "entries": [
    { "path": ".agents/vendor/dev-plugin" }
  ]
}
```

Any repository can override an individual skill by placing a same-named skill at `.agents/skills/<skill-name>/SKILL.md`.

### Using with other coding agents

`rules/AGENTS.md` and `skills/<name>/SKILL.md` follow standard open conventions. You can symlink `skills/` into other agent configuration directories (Claude Code, Cursor) without duplicating instructions.
