# `dev-plugin` — Product Requirements Document (PRD)

## 1. Purpose & Problem Statement

Through real-world AI-assisted software development, a rigorous, repeatable engineering workflow has emerged across `AGENTS.md`, `CONTRIBUTING.md`, engineering standards, tracking guides, specification registries, and local verification scripts. That workflow enforces high standards—colocated JJ + Git hygiene, structured PR & review loops, Design by Contract + TDD, contract-oriented documentation, behavioral traceability, and quota-efficient execution—but in a typical single-repo setup it ends up:

1. **Tightly coupled** to one repository's paths, domain rules, and custom scripts.
2. **Monolithic in context**, loading large always-on instruction files even when only one procedure (e.g., PR review or doc checks) is needed.
3. **Hard to adopt** in new or existing repositories without copying and manually trimming markdown files.

**Goal:** Package the portable parts of this workflow into a standalone, versioned agent plugin (`dev-plugin`) that can be installed once globally or referenced per repository, works across coding agents that support `AGENTS.md` + `skills/<name>/SKILL.md`, and makes instituting the workflow in any repo fast and consistent.

### 1.1 Product scope

Developers and maintainers often start with a problem whose solution is
unclear. They need to compare possibilities before creating delivery records.
A team with an approved design should be able to start further along.

The workflow connects discovery, product definition and technical decisions with
the existing engineering workflow. A user can stop with ideas in chat, save
a product document or request a design and implementation together. Mandatory
stage gates, a separate project database and a new rendering service are
outside scope.

## 2. Design Principles

1. **Thin always-on rules, rich on-demand skills.** Keep `rules/AGENTS.md` concise (~40–60 lines) so it protects context budget. Move multi-step procedures, checklists, and templates into `skills/<name>/SKILL.md` (progressive disclosure).
2. **Zero-dependency core, tool-aware adaptation.** Every skill must work out of the box in a brand-new repo using standard CLIs (`jj`, `git`, `gh`, `cargo`, `pnpm`, etc.), while automatically detecting and delegating to repo-local automation (e.g., `tools/project/cli.mjs`, `tools/contracts`, `tools/docs/check.sh`, `justfile`) when present.
3. **Domain-agnostic.** Never hardcode project-specific domain constraints (such as product-specific privacy rules or a particular database stack). Those stay in each project's own slim `AGENTS.md`.
4. **Agent-host neutrality.** Shared instructions, templates, references and evaluation scenarios use skill names and capabilities. Keep host-specific syntax, tools, configuration and setup in adapters or integration guides. Back compatibility claims with the [host matrix](hosts/compatibility.md).
5. **Preserve strict engineering guarantees.** Do not dilute TDD, Design by Contract, explicit approval before semantic changes, or the distinction between *implemented*, *verified*, *committed*, *pushed*, and *released*.
6. **Visual by design.** Preserve useful diagrams in canonical documents. Maintain them as behavior changes and keep a prose explanation for readers without rendering support.

---

## 3. Workflow and outcomes

The [README](../README.md) shows the full delivery path. The router chooses
an entry point based on the question. This example follows a new idea
through discovery and illustrates where to stop.

```mermaid
flowchart TD
    A[User request] --> B{Desired outcome?}
    B -->|Explore an idea| C[dev-explore]
    B -->|Define a product| D[dev-prd]
    B -->|Choose a technical approach| E[dev-design]
    B -->|Existing delivery task| F[Matching delivery skill]
    C -->|Ideas only| G[Answer in chat]
    C -->|PRD also requested| D
    D -->|Product scope only| H[Return or save PRD]
    D -->|Design also requested| E
    E --> I[Recommendation, design, RFC or ADR]
```

### 3.1 Entry and discovery

- **dev** identifies intent, reads relevant context and loads the fewest necessary skills. Carry forward source links, accepted decisions, assumptions and unresolved questions. Respect direct specialist requests.
- **dev-explore** frames the affected user and problem, generates distinct alternatives and proposes a low-cost test. Preserve open options unless convergence is requested.
- **dev-prd** defines goals, exclusions, journeys, measurable outcomes, constraints and rollout. Separate evidence from proposals. Link formal requirements instead of copying them.
- **dev-design** traces existing paths, compares alternatives against common constraints and records failure handling, rollout and verification. A recommendation remains proposed until accepted.

### 3.2 Visual acceptance criteria

A branching journey belongs in the PRD, interacting components and significant
sequences in the design, and lifecycle transitions alongside behavioral
requirements. Link across documents. Use [shared guidance](../skills/dev-doc-review/references/diagramming.md)
to check syntax, readable labels, direction and consistency with the source.
When code changes a boundary, update the affected view in the same change.

### 3.3 Documentation acceptance criteria

A contributor should be able to follow the README to product scope and
[current architecture](DESIGN.md). Ordinary edits and initialization preserve an existing
canonical location. Explicit adoption can change that location. With no local convention, use the
[document layout](../skills/dev-doc-review/references/document-layout.md).
A new feature should not require a new set of overview documents.

Formal records retain stable identities. Related acceptance cases share an
outcome, and related clauses share a contract when they evolve together.
Moving a record into a domain folder must preserve the discovered IDs and
all implementation and verification links.

#### Reviewing agent decisions across specifications

The maintainer reported losing track of what the specifications in
`agent-orchestrator` collectively describe. A reviewer should be able to
start with a capability, a single record or a proposed change and explain
what users rely on, which component guarantees it and why the behavior was
chosen. This is a [planned workflow](DESIGN.md#proposed-specification-review-workflow).

- Browse by product capability. Follow a plain-language guarantee to its
  product outcome, architectural owner, decision rationale and supporting
  requirements, contract clauses, implementation and tests.
- From an isolated record, recover that same context without guessing from
  its ID. See which other capabilities could be affected by changing it.
- For a change, distinguish existing commitments, choices the agent made
  and assumptions that need human judgment. Explain why any new record
  needs a separate lifecycle.
- When evidence is missing or contradictory, show the gap and the question
  to resolve. A reviewer can return to the owning document for clarification
  before approving behavior. Never infer approval from a trace or a summary.

Reviewers should distinguish shipped safeguards from planned behavior and
spot when a design omits a contractual guarantee. First test improvements to
existing documents and review summaries against the organized baseline in
agent-orchestrator PR #29. Add navigation only if it improves measured results.

Use the [pilot](../ROADMAP.md#specification-review-pilot) to compare unaided
reviews before and after cleanup. The proposed test is whether an unfamiliar
reviewer can answer those questions and locate supporting evidence or identify
its absence within five minutes. Record elapsed time, incorrect answers and
where navigation failed. Revise the workflow before expanding it if a reviewer
misses an unsupported decision. Fewer files alone do not establish success.

### 3.4 Delivery

Once a direction is chosen, contributors can formalize behavior, plan
increments, implement a slice and verify the result. They can also request
repository setup, documentation review or PR work independently. The
[technical design](DESIGN.md) describes each specialist's responsibilities.

---

## 4. Repository onboarding

Maintainers can start with an empty repository or a project with years of
local conventions. They should be able to estimate migration risk before
authorizing changes.

- **Initialize** adds missing foundations without moving established documents
  or inventing tracker identities. Repeating setup preserves aligned content.
- **Audit** returns evidence, exceptions and a prioritized plan in chat. The
  repository, including untracked files and pending changes, stays untouched.
- **Adopt** migrates only the requested areas. Links and local automation must
  continue to work. Record identities, behavior and local protections survive.
  Conflicting sources require a decision before either is replaced.

See the [onboarding trials](../evals/README.md) for acceptance scenarios.

---

## 5. Delivery and validation

1. **Phase 1 — Foundation & Core Daily Skills**
   - `plugin.json`, `README.md`, thin `rules/AGENTS.md`
   - `dev-pr`, `dev-implement`, and `dev-verify`
   - Test installation, discovery and skill activation per host.
2. **Phase 2 — Tracking & Documentation Skills**
   - `dev-track` + `dev-doc-review`
3. **Phase 3 — Formal Specs & Repo Bootstrapping**
   - `dev-spec` + `dev-bootstrap` (with starter templates)
4. **Phase 4 — Discovery and design (0.2.0)**
   - Add the router, discovery, PRD and design skills plus shared diagram guidance.
   - Check manifests, all eleven skills, reference links and host neutrality in CI.
5. **Phase 5 — Dogfooding & Validation**
   - Run the [workflow evaluations](../evals/README.md) on each target host. Record routing accuracy, missing artifacts and unintended writes. Require each scenario to meet its rubric before claiming host support.
   - Run `dev-bootstrap` on a fresh scratch repo to verify end-to-end onboarding.
   - Optionally migrate an existing repository to a slimmed-down `AGENTS.md` to confirm zero regression in workflow behavior.
