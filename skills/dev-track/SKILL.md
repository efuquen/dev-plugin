---
name: dev-track
description: >-
  Manage roadmap milestones, GitHub issues, project board stages, increment
  planning, maintainer trial records, and handoff reconciliation. Use whenever
  planning a milestone or issue, updating issue checklists or project cards,
  recording revision-specific evidence, or closing completed work.
---

# GitHub Delivery & Roadmap Tracking

Keep `ROADMAP.md`, GitHub milestones, issues, and project boards synchronized
as lightweight, truthful records of delivery. A planned milestone or closed
issue never substitutes for requirement approval or executed verification.

Derive increments from agreed outcomes, design dependencies and requirement IDs. For parallel work, show prerequisite arrows in linked planning notes outside the validated roadmap table. See [diagram guidance](../dev-doc-review/references/diagramming.md).

## 1. Plan & Review Increments

1. **Plan the first demonstration:** For each feature milestone, define the
   earliest action the maintainer can try, the expected result, minimum
   prerequisites, and the riskiest assumption (with its pass/fail test).
2. **Justify each issue (1:1 with one deliverable slice):** Before moving an
   issue to `Ready`, state the user capability, uncertainty resolved, or risk
   reduced. Link the parent milestone tracker, dependencies, and applicable
   requirement/contract IDs. Split multi-stage or follow-up hardening into
   dedicated issues linked to the same tracker.
3. **Record maintainer trials separately:** Provide brief reproduction steps
   and record revision, actual observations, real vs. simulated dependencies,
   and feedback separately from automated test results. Keep private data out.
4. **Adapt after trials:** Record what to keep, change, defer, or discard, and
   reconcile affected issues and dependencies with the roadmap.

## 2. Issue & Project Board Hygiene

See [roadmap-contract.md](./references/roadmap-contract.md) for the four-column
`ROADMAP.md` table contract and saved-view conventions.

- **Search first:** Search open and closed issues before opening a new one.
- **Templates & prefixes:** Use the repo's feature, defect, or decision
  template when present. Prioritize safety/data-loss/blockers as `P0`, next
  acceptance work as `P1`, and follow-ups as `P2`. Prefix titles awaiting a
  maintainer with `Decision —` and architecture/testing/tooling work with
  `Engineering —`.
- **Stage transitions:**
  - `Backlog → Ready`: scope, examples, and dependencies are clear.
  - `Ready → In Progress`: work starts.
  - `In Progress → Verification`: implementation is ready for acceptance checks
    (return to `In Progress` if checks fail).
  - `Verification → Done` (and close issue): acceptance criteria have recorded
    revision-specific evidence (red/green checks, commands, coverage, gaps) and
    the change is committed locally.
- **Keep unfinished work open.** Issue closure does not replace the pull
  request workflow (`dev-pr`).

## 3. Programmatic Updates & Verification

1. **Validate `ROADMAP.md` offline:** Run the bundled zero-dependency roadmap
   validator at [scripts/validate-roadmap.mjs](./scripts/validate-roadmap.mjs):
   ```sh
   node <path-to-dev-track>/scripts/validate-roadmap.mjs ROADMAP.md
   ```
   (Pass `--repo owner/repo` to pin the expected GitHub repository slug.)
2. **Prefer repo-local automation first:** If the repository provides a project
   CLI (such as `tools/project/cli.mjs`), run its read-only check (`--check`),
   preview mutations (`--dry-run`), apply only reviewed changes (`--apply`),
   and verify convergence afterward.
3. **Fallback to `gh` CLI:** When no repo-local CLI exists, use `gh issue`,
   `gh api`, and `gh project` (previewing writes and verifying live state after
   each mutation). Request CLI authentication if missing rather than falling
   back to manual browser administration.
4. **Offline / restricted fallback:** If GitHub access is unavailable or
   restricted, record the pending tracker updates locally and disclose them at
   handoff.

## 4. Milestone Boundaries

At milestone close: review all open items, carry unresolved work forward
explicitly, close the milestone tracker and GitHub milestone (only when no
other open issues remain), advance `ROADMAP.md` so exactly one milestone is
`Current`, and update any saved Current-milestone board filter to match the
exact milestone title.
