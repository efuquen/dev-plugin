---
name: dev-design
description: >-
  Investigate technical feasibility, compare architecture or technology choices,
  design interfaces and migrations, or draft and review technical designs,
  RFCs and architecture decision records (ADRs).
---

# Decide how the system should work

Use the [document layout](../dev-doc-review/references/document-layout.md) for saved work. Default to `docs/DESIGN.md` for the current system overview. Keep focused proposals separate and link them from the overview.

1. Find the user outcome, relevant PRD, requirements and existing decisions.
   Trace the current path from callers through data ownership to external
   systems. Cite paths or records. For greenfield work, identify assumptions.
2. State the decision, constraints and measurable quality goals. Compare viable
   options including keeping the current system against the same criteria.
   Explain the trade-off driving the recommendation and what would reverse it.
3. Trace success and failure through the proposed boundaries. Address relevant
   compatibility, concurrency, retry, privacy, capacity and operational risks.
   For uncertainty that could change the choice, define a reversible experiment
   with a pass condition. Distinguish predictions from observed results.
4. Embed [architecture diagrams](../dev-doc-review/references/diagramming.md)
   where components interact. Trace significant cross-service calls in sequence
   and label current and proposed views. Check arrow directions against prose.
5. Describe rollout, observable failure signals, rollback limits and the first
   testable delivery slice. Link behavior to dev-spec and increments to dev-track
   as needed. Do not implement when asked only for design.

Answer small decisions in chat. For requested artifacts follow local conventions
or choose a [design](./resources/design.md) for a solution, an
[RFC](./resources/rfc.md) for consultation or an [ADR](./resources/adr.md)
for one durable decision. Keep proposals pending until explicitly accepted.
For review, rank concrete risks and missing evidence before suggesting edits.
