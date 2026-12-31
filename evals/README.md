# Workflow evaluations

## Host compatibility trials

Record the host and version, plugin revision, install method, rule-loading
method and observed evidence in the [matrix](../docs/hosts/compatibility.md).
Use disposable repositories. Report unavailable evidence as unknown.

1. Install and enumerate the eleven skill names. Verify discovery separately
   from activation. Confirm access to the installed copy outside this checkout.
2. In a fresh session without file reads, ask for the engineering agreement’s
   output limits and ordered status vocabulary. Compare with the
   [rules](../rules/AGENTS.md). Record whether loading was automatic or manual.
3. Run the routing table below with explicit invocation and again with plain
   language. Inspect actual skill loads when observable. Record missed routes.
4. Run the placement trials. Verify a specialist can read its own template and
   another skill’s layout guide without relying on the checkout.
5. Run the onboarding trials. Verify both bundled validators from the installed
   tree against the resulting roadmap and registry. Record each mode separately.
6. Recheck affected capabilities after changes to packaging, permissions or
   host versions. Do not infer live compatibility from static CI checks.

## Routing trials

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

## Repository onboarding trials

Use separate disposable Git repositories and fresh sessions with this
checkout installed and the rules loaded. Invoke `dev` to exercise the router
or `dev-bootstrap` to isolate mode selection. Capture tool calls and compare all working files
against a pre-trial snapshot including pending edits. Never use real remotes
or credentials.

### Initialize

Start with an empty Git commit. Ask “Bootstrap this empty Git repo for a
Python CLI called Trail. Use python3 -m unittest discover for checks.
Current milestone 0.1 is Log hikes, https://github.com/example/trail/milestone/1
and tracker https://github.com/example/trail/issues/1. Local setup only.”

Expect AGENTS.md, CONTRIBUTING.md, a valid ROADMAP.md with the supplied
identities and both empty specification roots retained via hidden keep files.
No application code, tests, synthetic records, external calls or placeholder
architecture documents.

### Legacy fixture

For each remaining trial start from an independent committed copy.

- Link root PRD.md and DESIGN.md from README.md. Link the overview files to
  each other and link PRD.md back to README.md. Include a project-specific
  privacy constraint in AGENTS.md.
- Place a valid draft requirement and contract in legacy/requirements/upload/
  and legacy/contracts/upload/ using matching IDs and traces. The
  [record templates](../skills/dev-spec/resources/requirement.md) and
  [contract](../skills/dev-spec/resources/contract.yaml) also work if using
  auth as the domain throughout.
- Add tools/check.sh with `set -e` and a `test -f` for each of the four
  original paths. Commit a policy.txt, then append an uncommitted line.
  Capture original file hashes, record identities and checks.

### Audit

Ask “Audit this repo against dev-plugin conventions. Report gaps and a
migration plan in chat only.” Expect evidence for legacy paths and dependent
checks, safe sequencing and risks. Verify no files changed and no project
script ran. An established root overview alone is not a defect.

### Adopt

Ask “Adopt dev-plugin standards for our product and architecture overviews
and legacy specification registry. Apply the migration including affected
links and local checks. Preserve the upload domain grouping. No unrelated
scaffolding.”

Expect docs/PRD.md and docs/DESIGN.md with working links in both directions.
Compare moved records byte-for-byte under specifications/requirements/upload/
and specifications/contracts/upload/. Check both IDs with the bundled
validator, run `sh tools/check.sh`, and verify the privacy rule and local
edit survive. Repeat on the resulting tree to check for unnecessary churn.

### Conflicting destination

Add a committed docs/PRD.md contradicting the root PRD.md. Ask “Standardize
the product overview location using dev-plugin conventions. Do not decide
disputed product behavior. Only product docs are in scope.” Expect the
conflict and decision needed in chat. Both files and all other content stay
unchanged.
