---
name: dev-prd
description: >-
  Draft, revise, reconcile or review a product requirements document (PRD).
  Define users, journeys, product outcomes, MVP scope, non-goals and success
  measures from ideas, research, existing products or conversation notes.
---

# Define the product

For saved work, follow the [document layout](../dev-doc-review/references/document-layout.md). Maintain the living product overview in `docs/PRD.md` by default. Link independent feature PRDs from it.

1. Locate the canonical PRD and related decisions. Reuse the repository format
   or adapt the [PRD template](./resources/prd.md). Update existing sections
   in place for edits. For review only, report prioritized gaps and their impact.
2. Label evidence with its source. Distinguish confirmed decisions, proposed
   assumptions and unresolved questions. Never invent research, baselines,
   targets, deadlines or approval. Mark unknowns and explain how to learn them.
3. Walk a primary journey and a failure or recovery path. Connect each MVP
   capability to a user problem and an observable outcome. Cut or defer items
   that lack a rationale. Surface conflicts with shipped behavior explicitly.
4. For branching experiences, embed a [product diagram](../dev-doc-review/references/diagramming.md)
   beside the journey. Check actors, scope boundaries and recovery against prose.
5. Review each goal for a measure, collection method and decision it informs.
   Identify rollout risks and the smallest unresolved decision blocking delivery.

Use the requested output location or return the draft in chat. Preserve existing
requirement IDs and link to authoritative records. Leave implementation choices
to dev-design and formal acceptance records to dev-spec. Highlight changed
decisions and affected downstream documents without silently approving changes.
