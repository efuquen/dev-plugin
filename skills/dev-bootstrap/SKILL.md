---
name: dev-bootstrap
description: >-
  Initialize new repositories, audit existing projects against dev-plugin
  conventions without edits, or adopt and migrate documentation, specifications,
  roadmaps and validation tooling. Use for repository onboarding, gap analysis
  and structural standardization.
---

# Bootstrap a repository

Choose the mode by the requested result. Honor scope and stopping points.
Explain-only requests stay in chat. Never infer permission to publish, change
remote trackers, commit or reconfigure VCS from a request to organize files.

| Intent | Mode | Action |
| --- | --- | --- |
| Set up, bootstrap or fill missing conventions | Initialize | Scaffold missing essentials. Preserve established paths and working content. |
| Assess, audit, dry-run or plan migration | Audit | Read only. Return findings and a proposed plan in chat. |
| Adopt, migrate or standardize repository conventions | Adopt | Apply the requested structural changes and validate them. |

For ambiguous existing-repo requests, prefer audit when intent to edit is
unclear. If asked to audit then adopt, inventory once and proceed through
adoption unless the user requested a stop. Keep ordinary document edits in
place. Source code refactors belong to dev-implement.

## Audit

Read the [repository audit](./references/repository-audit.md). Do not edit,
create a report file, initialize directories, install dependencies, run
project scripts or make external changes. Stop after reporting findings.

## Adopt

Follow the [adoption workflow](./references/adoption-workflow.md), including
before/after checks. Explicit migration overrides the usual location
preference within scope. Keep semantics intact. Flag consolidation candidates
for maintainer review. Stop after validation and handoff.

## Initialize

Initialize the workflow only. A language, test command or milestone describes
the project. Do not create application code, tests, package files or implement
a milestone unless separately requested. Report an empty test suite honestly.

Only this mode runs the scaffold below. Use the existing
[document layout](../dev-doc-review/references/document-layout.md) and
[diagram conventions](../dev-doc-review/references/diagramming.md).
Link existing overviews where appropriate. Avoid placeholder narrative docs.
On repeat runs leave aligned files unchanged. If legacy records need moving,
report the proposed adoption separately.

### 1. Inspect the Target Repository

Before creating or editing files:
1. Check existing VCS setup (`.jj/`, `.git/`, remote URL).
2. Identify the language/toolchain (`Cargo.toml`, `package.json`,
   `pyproject.toml`, `go.mod`, `justfile`, etc.).
3. Check for existing `AGENTS.md`, `CONTRIBUTING.md`, `ROADMAP.md`,
   `.github/ISSUE_TEMPLATE/`, or host-specific configuration files so you merge rather than
   clobber existing project conventions.
4. Inventory `specifications/`, any existing requirement and contract records,
   validation scripts and traceability links before choosing destinations.

### 2. Optional VCS Setup (Colocated JJ + Git)

If the user wants colocated JJ + Git and `.jj/` does not yet exist:
- Existing Git repo: `jj git init --colocate`
- Brand-new directory: `jj git init --colocate <path>`

### 3. Scaffold Core Project Files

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
     Use supplied or verified tracker data only. If unavailable, leave an
     empty table and report pending setup. Never invent URLs or claim the
     incomplete roadmap validates.
4. **`.github/ISSUE_TEMPLATE/`** (optional, recommended for GitHub repos):
   - Copy `feature.md`, `defect.md`, and `decision.md` from
     `./resources/issue-templates/`.
5. **Optional team installation.** Only when requested, identify the target
   host and version from project instructions or the user. Verify support for
   repository-level plugin pinning and the configuration format before editing.
   Preserve unrelated entries. If support is unknown, report the missing
   evidence and skip that configuration. Do not infer the team's host from
   the current session or change personal settings.
6. **`.github/workflows/specs.yml`** (optional, from
   [resources/specs-ci.yml.tmpl](./resources/specs-ci.yml.tmpl)):
   - Add when the repo wants GitHub Actions CI to enforce `ROADMAP.md` and
     `specifications/` validation using `dev-plugin`'s bundled validators
     without vendoring them. Pin `ref` to a release tag or commit SHA.

#### Required specification directories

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
  existing records. Leave relocation to explicit adoption.
- Include both paths in project guidance, even when adapting existing files.

### 4. Verify & Hand Off

- Apply the relevant [validation checks](./references/migration-validation.md).
- Run the placement check in `dev-spec`. Verify both directories will exist
  after checkout. When records exist, validate them and compare the discovered
  IDs with the inventory. Report any omissions or collisions before handoff.
- Review `jj status` / `git status` and confirm no existing files were
  accidentally overwritten.
- Verify all links and commands in the generated `AGENTS.md` and
  `CONTRIBUTING.md` match the repo's real paths and scripts.
- Summarize what was scaffolded and list any remaining placeholders (such as
  GitHub milestone/tracker URLs in `ROADMAP.md`).
