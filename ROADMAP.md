# Roadmap

This table owns milestone delivery order. Exactly one milestone is `Current`,
preceded only by `Complete` rows and followed only by `Planned` rows.

## Delivery order

| Milestone | Outcome | Stage | Tracker |
| :--- | :--- | :--- | :--- |
| [0.3](https://github.com/efuquen/dev-plugin/milestone/1) | Multi-host verification & packaging polish | Current | [#7](https://github.com/efuquen/dev-plugin/issues/7) |
| [0.4](https://github.com/efuquen/dev-plugin/milestone/2) | Specification review pilot, dogfooding & release hygiene | Planned | [#8](https://github.com/efuquen/dev-plugin/issues/8) |
| [0.5](https://github.com/efuquen/dev-plugin/milestone/3) | Repeatable eval fixtures & harness for workflows including specification review | Planned | [#9](https://github.com/efuquen/dev-plugin/issues/9) |

## Specification review pilot

**0.4 · Start with a real cleanup.** Test the [review goals](docs/PRD.md#reviewing-agent-decisions-across-specifications)
and [cross-skill design](docs/DESIGN.md#proposed-specification-review-workflow)
on agent-orchestrator [PR #29](https://github.com/efuquen/agent-orchestrator/pull/29) at [87b3fa6](https://github.com/efuquen/agent-orchestrator/tree/87b3fa6cd15223a118fdd595cf71f5724a9e3723).
This organized baseline includes the product and design split, a decision
record and generated traces. Keep [9cee73c](https://github.com/efuquen/agent-orchestrator/tree/9cee73c648d05d919d73342b8668ea0ef86d2f02)
for historical comparison. Record subsequent fixes separately.

1. Start at `CLAIM-LIVE-001`. Ask an unfamiliar reviewer how a claim survives
   a crash before branch creation, what prevents duplicates and when to escalate.
   Locate the single-host rationale or flag its absence. Distinguish existing
   journal safeguards from proposed snapshot and claim recovery.
2. On a trial branch, connect those records to their owners and decisions.
   Compare the scheduling loop with recovery and reviewed-head guarantees.
   Explain discrepancies in a review summary. Preserve IDs, approvals and traces.
3. Repeat with a fresh reviewer. Compare time, accuracy and gaps against
   the five-minute goal for answering the questions and locating evidence
   or identifying its absence. If a reviewer misses an unsupported decision,
   revise the workflow before expanding it. Record revisions and feedback
   separately from automated checks.
   Only try an overview if navigation still causes failures. Measure its
   added value separately before expanding cleanup.

**0.5 · Make the checks repeatable.** Model an organized repository with valid
links but missing rationale, shared contracts and conflicting design claims.
Test summaries against evidence, including stale approvals and interrupted
claims. Test freshness for any generated view. Retain a human review trial.
