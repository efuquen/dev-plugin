# dev-plugin

A portable, zero-dependency AI coding agent plugin that packages a disciplined software engineering workflow into thin always-on rules and seven on-demand skills.

## What's Included

- **Always-on rules** (`rules/AGENTS.md`): Core safety boundaries, honest status vocabulary, quota-efficient execution, and a skill router.
- **Skills** (`skills/`):
  - `github-pr` — Colocated JJ + Git (with plain-Git fallback) commits, bookmarks, PR lifecycle, CI monitoring, inline reviews, and thread resolution.
  - `github-tracking` — `ROADMAP.md` delivery table contract, increment planning & trials, GitHub issues/milestones, and project board hygiene.
  - `implement-change` — Vertical slices, riskiest-assumption-first experiments, Design by Contract, and red/green/refactor TDD.
  - `verify-change` — Verification strategy matrix, changed-code coverage gates, and exception governance.
  - `doc-review` — Contract-oriented inline source documentation (Rust, TypeScript, Python, Go, etc.) and repository Markdown/ADR review.
  - `spec` — Requirements (`REQ-*`), Given/When/Then acceptance examples, behavioral contracts (`PRE`/`POST`/`INV`/`ERR`), lifecycle rules, and traceability.
  - `bootstrap-repo` — Scaffolds a new or existing repository with a slim `AGENTS.md`, `CONTRIBUTING.md`, `ROADMAP.md`, and issue templates.

Every skill works out of the box with standard CLIs (`jj`, `git`, `gh`, `cargo`, `pnpm`, etc.) and automatically delegates to repo-local tooling (`tools/project`, `tools/contracts`, `tools/docs`, `justfile`) when present.

## Installation

### Global install (recommended for your own machine)

Clone this repository and register it in `~/.gemini/config/plugins.json`:

```json
{
  "entries": [
    { "path": "~/Code/github/efuquen/dev-plugin" }
  ]
}
```

Alternatively, clone or symlink it directly into `~/.gemini/config/plugins/dev-plugin`.

### Per-repo / team install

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

`rules/AGENTS.md` and `skills/<name>/SKILL.md` follow standard open conventions. You can symlink `skills/` into other agent configuration directories (Claude Code, Codex, Cursor, Gemini CLI) without duplicating instructions.
