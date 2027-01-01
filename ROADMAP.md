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
on [agent-orchestrator](https://github.com/efuquen/agent-orchestrator/tree/9cee73c648d05d919d73342b8668ea0ef86d2f02/specifications).
The baseline contains 15 requirements and 15 contracts. Equal counts alone
do not establish duplication.

1. Give a reviewer the pinned checkout and `CLAIM-LIVE-001`. Ask what happens
   when a run stops after claiming an issue, what prevents duplicate work,
   and when a human must intervene. Have them find the product basis, owning
   component, rationale for the single-host limit, `REQ-CLAIM-001`, its
   snapshot dependency and any implementation or test evidence. Record gaps.
2. On a trial branch, reconnect the claim and snapshot records to their
   sources. Review overlaps and justify splits before proposing consolidation.
   Preserve history and compare discovered IDs and traces before and after.
   Preview the capability overview and a change summary with open questions.
3. Repeat with a fresh reviewer under the same conditions. Record revisions,
   timing, answer accuracy, missing evidence and maintainer feedback separately
   from validator results. Use the five-minute trial to decide what to revise
   before expanding cleanup to the remaining capabilities.

**0.5 · Make the checks repeatable.** Use the trial findings to build a small
portable fixture covering shared contracts, missing rationale, stale links
and unsupported agent assumptions. Check generated navigation and review
summaries against expected evidence. Retain a human comprehension trial.
