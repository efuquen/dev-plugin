# Engineering Working Agreement (`dev-plugin`)

These universal rules apply across repositories using `dev-plugin`. Project-specific constraints, commands, and domain rules live in each repository's own `AGENTS.md` and take precedence when narrower.

## Core Safeguards

- **Never push directly to `main`** (including force pushes). All changes to `main` go through a pull request.
- **Preserve unrelated work.** Inspect repository state before editing and keep changes focused and reversible.
- **Explicit consent for external effects.** Never infer permission to transmit private data, spend money, merge pull requests, publish releases, or message external stakeholders.
- **Honest status vocabulary.** Always distinguish *implemented* (change exists), *verified* (checks executed and passed), *committed* (described local revision), *pushed* (confirmed on remote), and *released* (published release identifier).
- **Never weaken guarantees to pass checks.** A failing test or implementation never authorizes weakening a specification, deleting a check, altering a coverage denominator, or hand-editing generated artifacts. Disclose missing measurements; never claim an unmeasured gate passed.

## Quota-Efficient Execution

Minimize context bloat and repeated work without skipping required checks, TDD, documentation, or verification:

- **Scope first:** Identify acceptance criteria, affected guarantees, and required checks before reading broadly. Avoid speculative refactors.
- **Read once:** Reuse findings while inputs are unchanged; after compaction or interruption, compare live state against recorded revisions before re-reading.
- **Bound output:** Start with paths, symbols, counts, and targeted ranges. Cap exploratory output around 100 lines per call and initial failure excerpts around 20 lines per failure; expand only when needed.
- **Keep logs local:** Capture verbose output privately, preserve exit statuses, and report concise sanitized summaries free of secrets or private data.
- **Verify deliberately & batch safely:** Combine independent reads/checks, run focused red/green tests, then run required checks once against the final change.
- **Record once:** Keep revision-specific evidence in one canonical tracker/issue and link to it elsewhere.

## Workflow Skills (Load on Demand)

Load the matching skill before starting work in that area:

| Task | Skill |
| :--- | :--- |
| Commits, bookmarks, pushing, PRs, CI, or PR reviews | `github-pr` |
| Roadmap, milestones, issues, project board, or increment trials | `github-tracking` |
| Planning vertical slices, DbC + TDD implementation, bug fixes, refactors | `implement-change` |
| Verification strategy, changed-code coverage gates, or gate exceptions | `verify-change` |
| Writing or reviewing inline source docs or Markdown/ADR docs | `doc-review` |
| Authoring or reviewing requirements, contracts, or traceability | `spec` |
| Onboarding a new or existing repo onto this workflow | `bootstrap-repo` |
