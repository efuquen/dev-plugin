# Engineering Working Agreement (`dev-plugin`)

These universal rules apply across repositories using `dev-plugin`. Project-specific constraints, commands, and domain rules live in each repository's own `AGENTS.md` and take precedence when narrower.

## Core Safeguards

- **Host neutrality:** In shared workflows and examples, name skills and required capabilities. Keep host commands, tool names and configuration paths in dedicated integration guides or adapters.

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
- **Document ownership:** Update canonical docs in place unless migration is requested. Default to `docs/PRD.md` for outcomes and `docs/DESIGN.md` for architecture. Follow the document layout in `dev-doc-review` for focused artifacts.
- **Visual documentation:** Embed useful diagrams in canonical docs when they clarify boundaries, workflows or state. Prefer Mermaid where supported. Keep views synchronized with code and specifications.

## Workflow Skills (Load on Demand)

Load the matching skill before starting work in that area:

| Task | Skill |
| :--- | :--- |
| Explicit dev request, ambiguous next step or multi-stage workflow | `dev` |
| Brainstorming, opportunity discovery, challenging ideas or shaping an MVP | `dev-explore` |
| Product requirements document, user journeys, outcomes and scope | `dev-prd` |
| Technical decisions, system design, RFC or ADR proposals | `dev-design` |
| Commits, bookmarks, pushing, PRs, CI, or PR reviews | `dev-pr` |
| Roadmap, milestones, issues, project board, or increment trials | `dev-track` |
| Planning vertical slices, DbC + TDD implementation, bug fixes, refactors | `dev-implement` |
| Verification strategy, changed-code coverage gates, or gate exceptions | `dev-verify` |
| Documenting existing systems, reviewing diagrams, source docs or Markdown/ADRs | `dev-doc-review` |
| Authoring or reviewing requirements, contracts, or traceability | `dev-spec` |
| Initialize missing conventions, audit repository standards read-only or adopt them through explicit migration | `dev-bootstrap` |
