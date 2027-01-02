# Dev Workflow technical design

The [product requirements](PRD.md) define the outcomes. This guide describes
how the plugin delivers them.

## Host integration contract

Each integration must make three capabilities available. See the
[setup guide](hosts/setup.md) for host-specific instructions and the
[compatibility matrix](hosts/compatibility.md) for evidence.

1. **Discover skills.** Expose skill metadata and the entire installed tree,
   including sibling references, templates and bundled scripts.
2. **Load rules.** Supply `rules/AGENTS.md` at session start or explicitly
   include it as context. Report manual setup separately from automatic loading.
3. **Invoke a skill.** Translate the host’s invocation mechanism into a skill
   name and request. Support explicit selection even when automatic routing
   is unavailable. The router and specialists use the same procedures either way.

```mermaid
flowchart TD
    A[User request] --> B{Entry point}
    B -->|Explicit dev or ambiguous request| C[dev router]
    B -->|Direct skill or clear intent| D[Matching specialist]
    C --> D
    D -->|As needed| E[Bundled references and templates]
    D -->|Validate records| F[Local tools or bundled validators]
    D -->|Requested output| G[Chat or repository artifact]
```

Only load the procedures needed for the requested work. Use the
[document layout](../skills/dev-doc-review/references/document-layout.md)
to find existing artifacts before choosing a destination.

---

## 1. Repository & Plugin Architecture

Run `node --test scripts/portability.test.mjs` from the repository root.
CI checks the README, shared manifest, rules, skills, docs and evaluations
for known host names, configuration paths, invocation syntax and tool calls.
Keep integration examples in `docs/hosts/`. Manifests for individual hosts,
hooks and test fixtures live outside the shared paths. Add a failing example
and a nearby legitimate use when extending the guard. Review new integrations
for semantic assumptions that a text scan cannot detect.

`dev-plugin` is a colocated JJ + Git repository structured directly as a valid plugin bundle:

```text
dev-plugin/
├── plugin.json                        # Plugin manifest (name, description, version, repository)
├── docs/
│   ├── PRD.md                         # Product outcomes
│   ├── DESIGN.md                      # System architecture
│   └── hosts/                         # Integration guides and evidence
├── hooks/                             # Optional session integration
├── README.md                          # Human-facing installation & usage guide
├── rules/
│   └── AGENTS.md                      # Shared engineering rules & skill router
└── skills/
    ├── dev/
    │   └── SKILL.md                   # Intent routing and handoffs
    ├── dev-explore/
    │   └── SKILL.md                   # Opportunity framing and validation
    ├── dev-prd/
    │   ├── SKILL.md                   # Product scope and outcomes
    │   └── resources/                 # Product requirements template
    ├── dev-design/
    │   ├── SKILL.md                   # Technical decisions
    │   └── resources/                 # Design, RFC and ADR templates
    ├── dev-pr/
    │   ├── SKILL.md                   # JJ bookmarks, PR lifecycle, CI, implementer & reviewer flows
    │   └── references/
    │       └── review-checklist.md    # Detailed inline-review & thread-resolution reference
    ├── dev-track/
    │   ├── SKILL.md                   # Roadmap, milestones, issues, board stages, increment trials
    │   └── references/
    │       └── roadmap-contract.md    # 4-column delivery table contract & board conventions
    ├── dev-implement/
    │   └── SKILL.md                   # Vertical slices, riskiest-assumption-first, DbC + TDD loop
    ├── dev-verify/
    │   ├── SKILL.md                   # Verification strategy, changed-code coverage, exceptions
    │   └── references/
    │       └── verification-matrix.md # Verification methods by guarantee type & coverage defaults
    ├── dev-doc-review/
    │   ├── SKILL.md                   # Inline source docs & repo Markdown/ADR review procedure
    │   └── references/
    │       ├── document-layout.md        # Artifact destinations and ownership
    │       ├── diagramming.md            # Shared visual guidance and linked examples
    │       ├── source-doc-templates.md    # Rustdoc/TSDoc/docstring examples with contract headings
    │       └── markdown-doc-checklist.md  # Guides, README, architecture & ADR review checklist
    ├── dev-spec/
    │   ├── SKILL.md                   # Requirement + contract authoring, lifecycle, traceability
    │   └── resources/
    │       ├── requirement.md         # Starter REQ-DOMAIN-NNN template
    │       └── contract.yaml          # Starter DOMAIN-TOPIC-NNN template
    └── dev-bootstrap/
        ├── SKILL.md                   # Initialize, audit or adopt
        ├── references/                # Inventory, migration and validation
        └── resources/
            ├── AGENTS.md.tmpl         # Thin project-specific AGENTS.md template
            ├── CONTRIBUTING.md.tmpl   # Starter contributor & verification guide
            ├── ROADMAP.md.tmpl        # 4-column milestone delivery table template
            └── issue-templates/       # feature.md, defect.md, decision.md
```

---

## 2. Always-On Rules (`rules/AGENTS.md`)

Only invariants that apply to *every* turn belong in `rules/AGENTS.md`:

- **Safety & VCS boundary:** Never push directly to `main` (including force pushes). Preserve unrelated work. Never infer consent to transmit private data, spend money, or publish releases.
- **Honest status vocabulary:** Always distinguish *implemented*, *verified*, *committed*, *pushed*, and *released*. Never weaken specs, delete checks, or game coverage denominators to make a test pass.
- **Quota-efficient execution:** Scope first, read once, bound exploratory output (~100 lines) and initial failure excerpts (~20 lines), keep verbose logs local, verify deliberately, batch safely, and record once.
- **Skill routing and diagrams.** Select specialists by intent and maintain useful visual explanations in the documents they describe.

---

## 3. Specialist workflows

### 3.1 `dev-pr`
- **When to activate:** Creating/updating commits and bookmarks, pushing feature branches, opening/updating GitHub PRs, monitoring CI, responding to PR review comments, or performing a PR review.
- **Core workflow:**
  - Inspect `jj status` and `jj log -n 5` before changes; describe completed changes and use `jj new` for the next.
  - Use one dedicated JJ bookmark per issue pointing to the last commit intended for review.
  - Preview pushes with `jj git push --dry-run --bookmark <feature>` and push only that bookmark.
  - Open/update a single PR targeting `main`; keep in draft while work/verification is in progress; monitor GitHub CI; mark **Ready for review** automatically once checks pass and known findings are addressed (unless the maintainer asks to keep it in draft).
  - **Implementer role:** Reply to *every* outstanding review comment (including outdated lines) in its original thread citing commit + checks; leave thread resolution to the reviewer.
  - **Reviewer role:** Post a brief top-level summary + targeted inline comments via `gh api -X POST repos/{owner}/{repo}/pulls/{number}/reviews` (use `COMMENT` on self-authored PRs); on re-review, verify against current head and automatically resolve only *your own* satisfied threads.
  - Merge through GitHub only with explicit authorization; fetch and verify `main` before starting dependent work.
- **Fallback:** If the repo uses plain Git (no `.jj/` directory), apply the same single-branch, dry-run push, PR, and review rules using `git`.

### 3.2 `dev-track`
- **When to activate:** Planning a milestone or increment, creating/updating GitHub issues or project board cards, recording maintainer trial observations, or reconciling roadmap/milestone state at handoff.
- **Core workflow:**
  - Follow the `ROADMAP.md` four-column delivery table contract (unique ordered milestones, `Complete` → exactly one `Current` → `Planned`).
  - Plan and review increments: identify the first maintainer demonstration, test the riskiest assumption first, justify each issue 1:1 with a deliverable slice, record manual trial observations separately from automated test results, and adapt the plan after trials.
  - Board hygiene: search existing issues before creating new ones; use `P0`/`P1`/`P2` priorities and `Decision` / `Engineering` title prefixes; move cards through `Backlog → Ready → In Progress → Verification → Done`; close issues with committed revision-specific evidence.
  - **Tool adaptation:** If the repo provides a project CLI (e.g., `tools/project/cli.mjs`), run `--check` / `--dry-run` / `--apply`. Otherwise use `gh issue`, `gh api`, and `gh project` with dry-run previews and post-write verification.

### 3.3 `dev-implement`
- **When to activate:** Starting feature implementation, fixing a bug, or refactoring existing code.
- **Core workflow:**
  - **Vertical slices & YAGNI:** Build the narrowest end-to-end path through real callers and storage; test the riskiest assumption with a short reversible experiment before expanding architecture.
  - **Mandatory DbC + TDD loop:** Define or amend contracts first; write a failing acceptance/unit example and record red evidence before implementing; implement the smallest coherent passing change, then refactor while green.
  - **Refactors & doc-only edits:** Start pure refactors with passing characterization tests; validate links, schemas, and examples for doc-only changes without fabricating failures.

### 3.4 `dev-verify`
- **When to activate:** Selecting verification methods, running final pre-handoff checks, checking changed-code coverage gates, or handling test/gate exceptions.
- **Core workflow:**
  - **Verification matrix:** Match test methods to guarantee types (unit + property tests for pure domain rules, mutation testing for critical logic, disposable DB/HTTP conformance for persistence/APIs, browser/UI checks for rendering, optional formal proofs for bounded critical algorithms).
  - **Coverage & honesty:** Enforce changed-code coverage minimums (defaulting to repo-defined targets or sensible defaults in `references/verification-matrix.md`), never alter denominators to pass, and disclose any unmeasured gates explicitly.
  - **Exceptions:** Require explicit maintainer approval for any deviation, recorded with scope, rationale, mitigation, and review trigger.

### 3.5 `dev-doc-review`
- **When to activate:** Writing or reviewing inline source documentation (Rustdoc, TSDoc, docstrings) or repository Markdown documentation (`README.md`, guides, architecture docs, ADRs), or running doc build/link checks.
- **Core workflow:**
  - **Shared review discipline:** Read as a new contributor; define domain terms on first use; distinguish current behavior from planned behavior; verify claims against the actual implementation and failure paths; review **meaning and completeness** separately from automated structure/link checks.
  - **Inline source docs:** Module-level narrative explaining user outcome, ownership, and caller responsibilities; function-level parameter & return docs (using the language's native format — e.g., Rustdoc `# Arguments` / `# Returns`, TSDoc `@param` / `@returns`, Python docstrings, Go doc comments) plus contract sections (`Preconditions`, `Postconditions`, `Invariants`, `Errors`, `Effects`); synthetic examples for surprising behavior; keep traceability markers (`// @implements ...`, `// @verifies ...`) separate from prose.
  - **Repository Markdown & ADRs:** Check that guides, examples, commands, and diagrams match the working tree; verify internal links and decision-record accuracy without fabricating test failures on doc-only edits.
  - **Tool adaptation:** Run `bash tools/docs/check.sh` if present; otherwise run the repo's native doc build (`cargo doc --no-deps`, `typedoc`, `pdoc`/`sphinx`, `go doc`, etc.) with warnings treated as errors where supported.

### 3.6 `dev-spec`
- **When to activate:** Authoring or reviewing formal requirements (`REQ-*`), behavioral contracts (`PRE`/`POST`/`INV`/`ERR`), traceability annotations (`@implements`, `@verifies`), or lifecycle transitions (`draft → approved → active → deprecated/retired`).
- **Core workflow:**
  - Trace each requirement (`REQ-DOMAIN-NNN.md` with numbered `B-01` obligations and concrete Given/When/Then examples) to applicable contracts (`DOMAIN-TOPIC-NNN.yaml` with local clause IDs and traces).
  - Explicit maintainer agreement required before approval or semantic changes; open decisions forbidden in `approved`/`active` records; never demote records to evade failing checks.
  - **Tool adaptation:** If `tools/contracts` exists in the repo, run its `check`, `test`, and `report | diff - TRACEABILITY.md` gates. In repos without the validator, still apply the templates and review discipline cleanly.

#### Proposed specification review workflow

The [review outcome](PRD.md#reviewing-agent-decisions-across-specifications)
requires navigation in both directions. Today the validator follows obligations
to clauses and code annotations. Those links alone cannot explain a decision.

```mermaid
flowchart TD
    P[Product outcome] --> R[Requirement and examples]
    D[Component and design decision] --> C[Contract and clauses]
    R -->|obligation traces| C
    C --> T[Implementation and tests]
    R --> V[Optional capability overview]
    C --> V
    T --> V
```

| Workflow | Planned responsibility |
| --- | --- |
| `dev-prd` | Name the capability and link its user outcome to the relevant design section. |
| `dev-design` | Identify the responsible boundary, alternatives, accepted rationale and unresolved choices. |
| `dev-spec` | Link records to those sources and explain any split. Extend an example or clause when the lifecycle is shared. |
| `dev-implement` | Trace code and tests to existing guarantees. Surface new assumptions before changing approved behavior. Keep helper details in code and tests. |
| `dev-doc-review` | Walk from a single record back to its sources. Flag conflicting rationale, overlapping guarantees and missing owners for human review. |
| `dev-pr` | Summarize changed behavior, affected components and records, agent choices and reasons, pending decisions and verification gaps. |

**First slice.** Use links and a short explanation in the requirement body.
Point contract readers through the existing requirement references and use
YAML comments for direct design pointers during the pilot. Try a review
summary on one change before extending the validator. If shared contracts
have multiple owners, show each relationship and flag ambiguous ownership.

**Pilot.** Start from the [organized baseline](../ROADMAP.md#specification-review-pilot).
Walk the scheduling loop against contract clauses. For a crash after a claim,
show where journal protection ends and proposed restart reconciliation begins.
For a changed revision, check that approval and merge refer to the reviewed
head. Report discrepancies with both sources and a question for the owner.
Test section links and a change summary before adding tooling.

**Conditional navigation.** If the roadmap and trace report still leave
reviewers unable to find evidence, prototype a deterministic `specifications/README.md` outside
both record trees. Group guarantees by capability and component, link to
source sections and record IDs, and reuse the validator's trace data for
implementation and test links. Keep `TRACEABILITY.md` for detailed coverage.
Reuse the roadmap’s capability mapping. A hand-maintained index would duplicate relationships on every edit.
Generation costs tooling work but allows a stale view to be detected by
regeneration and comparison.

Decide after the pilot whether contract context can be derived reliably
through requirements or needs optional structured references. Do not depend
on comments for generation. Render unresolved links and missing traces as
gaps, retain legacy records and preserve existing validation gates. Check
broken references and stale output mechanically. Leave judgments about
duplication and decision quality to reviewers. Trial generation in a preview
before tracking output. Discard the preview if misleading without changing
IDs, versions, approvals or trace history.

### 3.7 `dev-bootstrap`

The [bootstrap skill](../skills/dev-bootstrap/SKILL.md) dispatches by intent.
Initialization scaffolds workflow files only. An explanation stays in chat. An ambiguous request to reorganize an existing
repository starts with read-only assessment if permission to edit is unclear.

```mermaid
flowchart TD
    A{Requested outcome} -->|Initialize| B[Fill missing essentials in place]
    A -->|Audit| C[Inspect files and report in chat]
    A -->|Adopt| D[Inventory and capture baseline]
    D --> E{Safe destination?}
    E -->|Yes| F[Move artifact and update consumers]
    E -->|No| G[Preserve conflicting files and report]
    B --> H[Verify affected areas]
    F --> H
```

Audit uses the [inventory checklist](../skills/dev-bootstrap/references/repository-audit.md)
without running project code. Adoption reuses that inventory, groups changes
by dependency and checks each destination before writing. The
[migration workflow](../skills/dev-bootstrap/references/adoption-workflow.md)
separates file moves from semantic decisions. The
[validation guide](../skills/dev-bootstrap/references/migration-validation.md)
compares discovered records with the filesystem inventory so a validator
that ignored legacy files cannot silently drop them.

---

## 4. Companion Tooling Strategy

Projects adopting this workflow may also use executable Node/shell tooling (`tools/contracts`, `tools/docs`, `tools/project`, `tools/coverage`). The plugin ships Markdown, manifests, templates and bundled Node.js validators. Adoption requires no package installation for the validators.

- **Now:** Skills detect and invoke those tools automatically when present in a repo, and fall back gracefully to `gh`, `jj`, `cargo`, `pnpm`, etc., when absent.
- **Later (optional):** If you want `tools/contracts` or `tools/project` in multiple repos, they can be extracted into their own installable CLI package(s) or a template repo, and `dev-plugin` skills will detect them on `$PATH` as well as in `tools/`.

---

## 5. Adoption

Follow the [installation guide](../README.md) for host-specific setup. Keep local safeguards and document project-specific exceptions in AGENTS.md. Explicit adoption can replace in-scope path conventions.

---

## 6. Resolved Decisions

1. **Scope of `dev-plugin`:** Keep `dev-spec` inside `dev-plugin` (not a separate plugin).
2. **VCS assumptions in `dev-pr`:** Default to colocated JJ + Git, with a plain-Git fallback when `.jj/` is absent.
3. **PR review skill overlap:** `dev-pr` replaces the standalone global `github-pr-review` skill (absorbing its inline review, re-verification, and thread-resolution mechanics).
4. **Language scope in `dev-doc-review`:** Generalize inline source doc conventions and templates across languages (Rustdoc, TSDoc, Python, Go, etc.).
5. **Repo remote:** Publish to GitHub at `https://github.com/efuquen/dev-plugin` and pre-fill `repository` and `author` metadata in `plugin.json`.
6. **Skill naming.** Reserve `dev` for routing. Prefix specialists with `dev-` and retain `dev-pr` for the GitHub delivery lifecycle, including review and CI.
