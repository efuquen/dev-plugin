# `dev-plugin` Working Agreement

This repository uses `dev-plugin` for shared engineering workflows (exploration, PRDs, design, PRs,
tracking, DbC + TDD implementation, verification, doc review, and specs).
This file records only **project-specific** context, commands, and constraints.

## Project Context

- **Purpose:** Standalone, versioned agent workflow plugin (`dev-plugin`) providing shared rules, eleven on-demand skills, and bundled Node.js validators for specifications and roadmaps.
- **Stack:** Markdown + YAML templates, Node.js 22+ (ESM scripts and `node:test`), Python 3 (CI manifest/link checks), npm + esbuild (`skills/dev-spec/scripts/`).
- **Key pointers:** [README.md](README.md), [ROADMAP.md](ROADMAP.md), [CONTRIBUTING.md](CONTRIBUTING.md), [docs/PRD.md](docs/PRD.md), [docs/DESIGN.md](docs/DESIGN.md)
- **Product and system overviews:** Maintain outcomes in [docs/PRD.md](docs/PRD.md) and architecture in [docs/DESIGN.md](docs/DESIGN.md). Host-specific guides live in [docs/hosts/](docs/hosts/setup.md).
- **Diagrams:** Keep workflow and architecture views beside the relevant docs. Prefer Mermaid where supported.
- **Specifications:** Write requirements in `specifications/requirements/`
  and behavioral contracts in `specifications/contracts/`.

## Required Local Checks

Run these from the repository root before pushing or marking a PR ready for review:

```sh
node --test --experimental-test-coverage \
  --test-coverage-include=scripts/portability.mjs \
  --test-coverage-lines=95 --test-coverage-branches=90 \
  scripts/portability.test.mjs
npm --prefix skills/dev-spec/scripts run verify
node --test --experimental-test-coverage \
  --test-coverage-include=skills/dev-track/scripts/validate-roadmap.mjs \
  --test-coverage-lines=95 --test-coverage-branches=90 \
  skills/dev-track/scripts/validate-roadmap.test.mjs
git diff --check
```

## Project-Specific Constraints

- **Host neutrality:** Keep `README.md`, `plugin.json`, `rules/`, `skills/`, `evals/`, and `docs/` (outside `docs/hosts/`) free of host-specific names, config paths, tools, and invocation syntax; enforced by [scripts/portability.mjs](scripts/portability.mjs).
- **Manifest & skill integrity:** Keep `plugin.json` and `.codex-plugin/plugin.json` versions synchronized, preserve SVG logo `viewBox="0 0 128 128"`, and keep `rules/AGENTS.md`, `skills/dev/SKILL.md`, relative Markdown links, and `diagramming.md` references aligned with [.github/workflows/ci.yml](.github/workflows/ci.yml).
- **Reproducible validator bundle:** Regenerate `skills/dev-spec/scripts/dist/cli.cjs` via `npm --prefix skills/dev-spec/scripts run build` whenever `skills/dev-spec/scripts/` source changes; never hand-edit the bundle.
- **Repo-local tooling:** Portability check in `scripts/portability.mjs`; bundled validators in `skills/dev-spec/scripts/` and `skills/dev-track/scripts/`.
