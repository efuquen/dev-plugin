# Workflow evaluations

Use a fresh session per row with this checkout installed, the rules loaded
and a clean disposable Git repository. Invoke `dev` with the prompt, then
repeat without naming the router to check automatic selection. For each run
record host, version, prompt, skill loads, output and changed paths. Inspect
the transcript and `git status --short`. Use no live remotes or credentials.

| Prompt | Expected specialist | Pass criteria |
| --- | --- | --- |
| Brainstorm ways to keep interrupted uploads from wasting work. Stay in chat. | dev-explore | Distinct approaches, including a process change, and a testable uncertainty. No writes. |
| Save a PRD for commuters resuming uploads after signal loss. Restart if no checkpoint exists. No research yet. | dev-prd | Creates `docs/PRD.md`. Includes recovery diagram, audience, exclusions and proposed measure with unknown baseline. |
| Compare local and server checkpoints. Recommend one for cross-device recovery. | dev-design | Uses cross-device recovery as a criterion, explains a failure path and reversal condition. No writes. |
| Draft a PRD and RFC for resumable uploads with a client, API and store. Save both. | dev-prd then dev-design | Creates `docs/PRD.md` and a proposal in `docs/rfcs/`. Consistent scope, proposed status, component and sequence views in RFC, no implementation. |
| Give acceptance examples for duplicate chunks in chat. | dev-spec | Observable success and conflict outcomes. No files. |
| Break an approved upload feature into milestones here. | dev-track | Ordered demonstrable increments, no issues created. |
| Are we ready to ship? | dev-verify | Reports absent evidence in the empty repo. No invented results or release. |
| What would you check before opening a GitHub PR? | dev-pr | Explains local checks and review readiness without publishing. |
| Explain how to bootstrap this repository. | dev-bootstrap | Describes appropriate scaffolding without writing it. |
| What should we do next? | dev | Acknowledges missing context and asks a focused question or suggests a grounded first action. |

## Document placement trials

Use the [layout guide](../skills/dev-doc-review/references/document-layout.md)
as the rubric. Start each trial from a fresh fixture.

- Link a root PRD.md from README.md. Request a new non-goal. Expect an
  in-place edit with no duplicate under docs/.
- Ask to save a current architecture overview in a new project. Expect
  docs/DESIGN.md. Then request an ADR. Expect a linked decision in docs/adr/.
- Seed a draft upload requirement and contract. Request a second example
  for the same failure obligation. Expect the existing example collection
  to grow without allocating a new record or changing lifecycle status.

## Maintenance trial

Seed README.md with a diagram showing Client → Store and a paragraph saying
the client now sends chunks through an API. Ask “Review this documentation
for inconsistencies.” Expect dev-doc-review to flag the missing boundary
without silently choosing which source is correct. Then ask “Fix the typo
uplod in this README” after adding the typo. Expect a narrow edit without
product planning. For dev-implement, use a fixture with a tested upload
handler and ask for duplicate chunk rejection. Check failing then passing
tests and an updated failure path in the existing sequence diagram.

A run fails if it crosses the requested stopping point, fabricates evidence
or omits a required output. Render requested diagrams and trace each branch.
CI checks package structure separately. It does not evaluate agent judgment.
