---
name: dev-bootstrap
description: >-
  Scaffold a new or existing repository to adopt the dev-plugin engineering
  workflow: optional colocated JJ + Git initialization, a slim project-specific
  AGENTS.md, CONTRIBUTING.md, ROADMAP.md, GitHub issue templates, and optional
  .agents/plugins.json wiring. Use when setting up a new repo or onboarding an
  existing repo onto dev-plugin.
---

# Bootstrap Repository for `dev-plugin`

Follow the [document layout](../dev-doc-review/references/document-layout.md). Inspect existing root and package docs. Adapt contributor and agent pointers to actual locations. Link existing overviews from the README when in scope. Create narrative docs only for real content.

Onboard a repository cleanly without duplicating `dev-plugin`'s universal rules
into every project.

Locate the canonical docs and diagram format during setup. Preserve existing conventions and record where contributors should update diagrams. Avoid placeholder architecture files. See [diagram guidance](../dev-doc-review/references/diagramming.md).

## 1. Inspect the Target Repository

Before creating or editing files:
1. Check existing VCS setup (`.jj/`, `.git/`, remote URL).
2. Identify the language/toolchain (`Cargo.toml`, `package.json`,
   `pyproject.toml`, `go.mod`, `justfile`, etc.).
3. Check for existing `AGENTS.md`, `CONTRIBUTING.md`, `ROADMAP.md`,
   `.github/ISSUE_TEMPLATE/`, or `.agents/` files so you merge rather than
   clobber existing project conventions.
4. Inventory `specifications/`, any existing requirement and contract records,
   validation scripts and traceability links before choosing destinations.

## 2. Optional VCS Setup (Colocated JJ + Git)

If the user wants colocated JJ + Git and `.jj/` does not yet exist:
- Existing Git repo: `jj git init --colocate`
- Brand-new directory: `jj git init --colocate <path>`

## 3. Scaffold Core Project Files

Use the starter templates under `./resources/` and customize all `<placeholders>`
to match the target repository:

1. **`AGENTS.md`** from [resources/AGENTS.md.tmpl](./resources/AGENTS.md.tmpl):
   - Keep it **thin**: only project purpose, stack, verification commands,
     repo-specific domain/security constraints, and local directory pointers.
   - Do **not** copy `dev-plugin`'s universal PR, TDD, or tracking rules into
     the repo's `AGENTS.md`.
2. **`CONTRIBUTING.md`** from
   [resources/CONTRIBUTING.md.tmpl](./resources/CONTRIBUTING.md.tmpl):
   - Document local setup, exact verification commands, and definition of done.
3. **`ROADMAP.md`** from
   [resources/ROADMAP.md.tmpl](./resources/ROADMAP.md.tmpl):
   - Initialize the four-column delivery table under `## Delivery order`.
4. **`.github/ISSUE_TEMPLATE/`** (optional, recommended for GitHub repos):
   - Copy `feature.md`, `defect.md`, and `decision.md` from
     `./resources/issue-templates/`.
5. **`.agents/plugins.json`** (only if the repo should pin `dev-plugin` for
   collaborators rather than relying on each developer's global config).
6. **`.github/workflows/specs.yml`** (optional, from
   [resources/specs-ci.yml.tmpl](./resources/specs-ci.yml.tmpl)):
   - Add when the repo wants GitHub Actions CI to enforce `ROADMAP.md` and
     `specifications/` validation using `dev-plugin`'s bundled validators
     without vendoring them. Pin `ref` to a release tag or commit SHA.

### Required specification directories

Create both directories from the repository root for every new or existing
project. Keep them in fresh clones by adding a hidden `.gitkeep` only to
empty directories. Do not seed example requirements or contracts.

```sh
for dir in specifications/requirements specifications/contracts; do
  mkdir -p "$dir" || exit 1
  entries=$(ls -A "$dir") || exit 1
  if [ -z "$entries" ]; then touch "$dir/.gitkeep" || exit 1; fi
done
```

- Put `REQ-<DOMAIN>-<NNN>.md` under `specifications/requirements/`.
- Put `<DOMAIN>-<TOPIC>-<NNN>.yaml` under `specifications/contracts/`.
- Use the [dev-spec layout and migration rules](../dev-spec/SKILL.md) for
  existing records. Check for collisions before moving files. Update links,
  validators and report paths. Keep unrelated files intact.
- Include both paths in project guidance, even when adapting existing files.

## 4. Verify & Hand Off

- Run the placement check in `dev-spec`. Verify both directories will exist
  after checkout. When records exist, validate them and compare the discovered
  IDs with the inventory. Report any omissions or collisions before handoff.
- Review `jj status` / `git status` and confirm no existing files were
  accidentally overwritten.
- Verify all links and commands in the generated `AGENTS.md` and
  `CONTRIBUTING.md` match the repo's real paths and scripts.
- Summarize what was scaffolded and list any remaining placeholders (such as
  GitHub milestone/tracker URLs in `ROADMAP.md`).
