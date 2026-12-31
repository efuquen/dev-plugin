---
name: dev
description: >-
  Route explicit dev requests, ambiguous development questions and multi-stage
  work to the smallest appropriate set of Dev Workflow skills. Use for help
  choosing a starting point or deciding what to do next.
---

# Choose the next action

When a request spans documents, locate the current product and system overviews using the [document layout](../dev-doc-review/references/document-layout.md). Pass their paths to the relevant specialists.

Identify the requested outcome and where to stop. Respect explicit skill choices.
For a clear request, go directly to the matching skill. Read its SKILL.md before
doing the work. Resolve siblings relative to this skill or by installed name.
Do not route back through dev or load the entire catalog.

| User wants to… | Start with |
| --- | --- |
| Explore a problem, challenge an idea or choose an opportunity | [dev-explore](../dev-explore/SKILL.md) |
| Define users, scope, outcomes or a PRD | [dev-prd](../dev-prd/SKILL.md) |
| Decide how a system should work, compare technologies or draft an RFC | [dev-design](../dev-design/SKILL.md) |
| Specify testable behavior, acceptance examples or contracts | [dev-spec](../dev-spec/SKILL.md) |
| Plan milestones, prioritize issues or record a trial | [dev-track](../dev-track/SKILL.md) |
| Plan a code slice, fix, implement or refactor | [dev-implement](../dev-implement/SKILL.md) |
| Assess readiness, tests or coverage | [dev-verify](../dev-verify/SKILL.md) |
| Commit, publish a branch, manage CI or review a PR | [dev-pr](../dev-pr/SKILL.md) |
| Explain existing architecture visually or check documentation | [dev-doc-review](../dev-doc-review/SKILL.md) |
| Initialize, audit or adopt repository conventions | [dev-bootstrap](../dev-bootstrap/SKILL.md) |

Route by intent before subject. A repository standards audit is read-only.
Bootstrap fills gaps in place. Explicit adoption can move documents and specs
within scope. Route these to dev-bootstrap even if several artifact types are
named. Ordinary PRD edits, code refactors and test-readiness checks stay with
their respective specialists.

For “what next?”, check relevant local work, current milestone, decisions and
verification evidence. Cite the most consequential gap and recommend one
action. Say what is unknown. Ask a focused question if the answer would
materially change the work, especially when “plan” could mean several things.

For compound requests, carry forward source links, accepted decisions,
assumptions and open questions. Load each specialist as needed. For example,
“draft a PRD and compare storage options” uses dev-prd then dev-design.
Preserve useful [diagrams](../dev-doc-review/references/diagramming.md) in
requested documents. Leave discussion in chat unless a durable output is
requested. Planning alone authorizes no implementation or publication.
