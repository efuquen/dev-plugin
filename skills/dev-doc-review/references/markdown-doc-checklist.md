# Markdown, Guide & ADR Review Checklist

Use this checklist when authoring or reviewing `README.md`, `CONTRIBUTING.md`,
architecture guides, runbooks, and Architecture Decision Records (ADRs).

## Accuracy & Completeness
- [ ] **Current vs. planned:** Clearly distinguishes behavior implemented today
      from future proposals or unfinished integrations.
- [ ] **Commands & paths verified:** Every shell command, flag, environment
      variable, and file path matches the current working tree.
- [ ] **Failure & recovery covered:** Operational guides explain visible error
      states, safe recovery steps, and rollback/backup implications where
      relevant.
- [ ] **Terminology defined:** Domain-specific or ambiguous terms (e.g.,
      "latest", "active", "current") are defined on first use with concrete
      ordering or ownership rules.

## Structure & Navigation
- [ ] **Ownership:** Check the [document layout](./document-layout.md) and
      local conventions. Can a contributor reach the canonical overview from
      the README and follow it to the relevant feature, decision or record?
      Flag duplicates, abandoned proposals and broken links after moves.
- [ ] **Caller-first order:** Starts with purpose/outcome, prerequisites, and
      the happy-path workflow before edge cases and deep internals.
- [ ] **Links resolve:** All relative links, anchors, and referenced files
      exist in the repository (no dead paths or stale line ranges).
- [ ] **Diagrams match code:** Sequence or architecture diagrams accurately
      reflect current module ownership, cancellation, and error boundaries.
- [ ] **No private or sensitive leakage:** Examples use synthetic fixtures and
      contain no credentials, personal paths, or private user data.

## Decision Records (ADRs)
- [ ] States the **context/problem**, **decision**, **alternatives considered**,
      and **consequences/tradeoffs**.
- [ ] Links to the triggering issue or requirement and records its status
      (`proposed`, `accepted`, `superseded`, `deprecated`).
- [ ] If superseding an older decision, updates the older ADR's status and
      cross-links both directions.

## Visual coverage

- [ ] Would a missing diagram clarify a decision, boundary or failure path?
- [ ] Does each view answer one question and distinguish current from proposed?
- [ ] Do names, arrow directions, guards and recovery paths match the source?
- [ ] Are labels readable at document width, with a prose takeaway?
- [ ] Have changed relationships been updated in the canonical document?
- [ ] Record any missing syntax or rendering checks per [diagramming guidance](./diagramming.md).
