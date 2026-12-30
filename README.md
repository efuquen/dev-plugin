# dev-plugin

A portable, zero-dependency AI coding agent plugin that packages a disciplined software engineering workflow into thin always-on rules and seven on-demand skills.

## What's Included

- **Always-on rules** (`rules/AGENTS.md`): Core safety boundaries, honest status vocabulary, quota-efficient execution, and a skill router.
- **Skills** (`skills/`):
  - `dev-pr` — Colocated JJ + Git (with plain-Git fallback) commits, bookmarks, PR lifecycle, CI monitoring, inline reviews, and thread resolution.
  - `dev-track` — `ROADMAP.md` delivery table contract (with bundled zero-dep validator `scripts/validate-roadmap.mjs`), increment planning & trials, GitHub issues/milestones, and project board hygiene.
  - `dev-implement` — Vertical slices, riskiest-assumption-first experiments, Design by Contract, and red/green/refactor TDD.
  - `dev-verify` — Verification strategy matrix, changed-code coverage gates, and exception governance.
  - `dev-doc-review` — Contract-oriented inline source documentation (Rust, TypeScript, Python, Go, etc.) and repository Markdown/ADR review.
  - `dev-spec` — Requirements (`REQ-*`), Given/When/Then acceptance examples, behavioral contracts (`PRE`/`POST`/`INV`/`ERR`), lifecycle rules, and traceability (with bundled zero-install validator `scripts/dist/cli.cjs`).
  - `dev-bootstrap` — Scaffolds a new or existing repository with a slim `AGENTS.md`, `CONTRIBUTING.md`, `ROADMAP.md`, and issue templates.

Every skill works out of the box with standard CLIs (`jj`, `git`, `gh`, `node`, `cargo`, `pnpm`, etc.) — including the bundled spec and roadmap validators — and automatically delegates to repo-local tooling (`tools/project`, `tools/contracts`, `tools/docs`, `justfile`) when present.

## Installation

### Codex

From the checkout root, register this local marketplace and install Dev Workflow for your user account.

```sh
codex plugin marketplace add .
codex plugin add dev-plugin@efuquen-dev
codex plugin list --marketplace efuquen-dev
```

Confirm that `dev-plugin@efuquen-dev` is installed and enabled. The plugin provides
all seven skills. Its [SessionStart hook](hooks/hooks.json) uses `cat` to load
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
rerun `codex plugin add dev-plugin@efuquen-dev`, review any changed hook in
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
