# `dev-plugin` — Product Requirements Document (PRD)

## 1. Purpose & Problem Statement

Through real-world AI-assisted software development, a rigorous, repeatable engineering workflow has emerged across `AGENTS.md`, `CONTRIBUTING.md`, engineering standards, tracking guides, specification registries, and local verification scripts. That workflow enforces high standards—colocated JJ + Git hygiene, structured PR & review loops, Design by Contract + TDD, contract-oriented documentation, behavioral traceability, and quota-efficient execution—but in a typical single-repo setup it ends up:

1. **Tightly coupled** to one repository's paths, domain rules, and custom scripts.
2. **Monolithic in context**, loading large always-on instruction files even when only one procedure (e.g., PR review or doc checks) is needed.
3. **Hard to adopt** in new or existing repositories without copying and manually trimming markdown files.

**Goal:** Package the portable parts of this workflow into a standalone, versioned agent plugin (`dev-plugin`) that can be installed once globally or referenced per repository, works across coding agents that support `AGENTS.md` + `skills/<name>/SKILL.md`, and makes instituting the workflow in any repo fast and consistent.

---

## 2. Design Principles

1. **Thin always-on rules, rich on-demand skills.** Keep `rules/AGENTS.md` concise (~40–60 lines) so it protects context budget. Move multi-step procedures, checklists, and templates into `skills/<name>/SKILL.md` (progressive disclosure).
2. **Zero-dependency core, tool-aware adaptation.** Every skill must work out of the box in a brand-new repo using standard CLIs (`jj`, `git`, `gh`, `cargo`, `pnpm`, etc.), while automatically detecting and delegating to repo-local automation (e.g., `tools/project/cli.mjs`, `tools/contracts`, `tools/docs/check.sh`, `justfile`) when present.
3. **Domain-agnostic.** Never hardcode project-specific domain constraints (such as product-specific privacy rules or a particular database stack). Those stay in each project's own slim `AGENTS.md`.
4. **Cross-agent portable.** Follow the standard `skills/<name>/SKILL.md` (YAML frontmatter + Markdown) and `AGENTS.md` conventions so the same repository works natively in Antigravity and can be symlinked or imported into Claude Code, Codex, Cursor, and Gemini CLI.
5. **Preserve strict engineering guarantees.** Do not dilute TDD, Design by Contract, explicit approval before semantic changes, or the distinction between *implemented*, *verified*, *committed*, *pushed*, and *released*.

---

## 3. Repository & Plugin Architecture

`dev-plugin` is a colocated JJ + Git repository structured directly as a valid plugin bundle:

```text
dev-plugin/
├── plugin.json                        # Plugin manifest (name, description, version, repository)
├── PRD.md                             # This plan
├── README.md                          # Human-facing installation & usage guide
├── rules/
│   └── AGENTS.md                      # Thin, universal always-on rules & skill router
└── skills/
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
    │       ├── source-doc-templates.md    # Rustdoc/TSDoc/docstring examples with contract headings
    │       └── markdown-doc-checklist.md  # Guides, README, architecture & ADR review checklist
    ├── dev-spec/
    │   ├── SKILL.md                   # Requirement + contract authoring, lifecycle, traceability
    │   └── resources/
    │       ├── requirement.md         # Starter REQ-DOMAIN-NNN template
    │       └── contract.yaml          # Starter DOMAIN-TOPIC-NNN template
    └── dev-bootstrap/
        ├── SKILL.md                   # Scaffolds a new/existing repo to adopt dev-plugin
        └── resources/
            ├── AGENTS.md.tmpl         # Thin project-specific AGENTS.md template
            ├── CONTRIBUTING.md.tmpl   # Starter contributor & verification guide
            ├── ROADMAP.md.tmpl        # 4-column milestone delivery table template
            └── issue-templates/       # feature.md, defect.md, decision.md
```

---

## 4. Always-On Rules (`rules/AGENTS.md`)

Only invariants that apply to *every* turn belong in `rules/AGENTS.md`:

- **Safety & VCS boundary:** Never push directly to `main` (including force pushes). Preserve unrelated work. Never infer consent to transmit private data, spend money, or publish releases.
- **Honest status vocabulary:** Always distinguish *implemented*, *verified*, *committed*, *pushed*, and *released*. Never weaken specs, delete checks, or game coverage denominators to make a test pass.
- **Quota-efficient execution:** Scope first, read once, bound exploratory output (~100 lines) and initial failure excerpts (~20 lines), keep verbose logs local, verify deliberately, batch safely, and record once.
- **Skill routing table:** Concise pointer telling the agent which `dev-plugin` skill to load for PRs/reviews, GitHub tracking, implementing changes, verifying changes, documentation reviews, specs/contracts, and repo bootstrapping.

---

## 5. Planned Skills

### 5.1 `dev-pr`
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

### 5.2 `dev-track`
- **When to activate:** Planning a milestone or increment, creating/updating GitHub issues or project board cards, recording maintainer trial observations, or reconciling roadmap/milestone state at handoff.
- **Core workflow:**
  - Follow the `ROADMAP.md` four-column delivery table contract (unique ordered milestones, `Complete` → exactly one `Current` → `Planned`).
  - Plan and review increments: identify the first maintainer demonstration, test the riskiest assumption first, justify each issue 1:1 with a deliverable slice, record manual trial observations separately from automated test results, and adapt the plan after trials.
  - Board hygiene: search existing issues before creating new ones; use `P0`/`P1`/`P2` priorities and `Decision` / `Engineering` title prefixes; move cards through `Backlog → Ready → In Progress → Verification → Done`; close issues with committed revision-specific evidence.
  - **Tool adaptation:** If the repo provides a project CLI (e.g., `tools/project/cli.mjs`), run `--check` / `--dry-run` / `--apply`. Otherwise use `gh issue`, `gh api`, and `gh project` with dry-run previews and post-write verification.

### 5.3 `dev-implement`
- **When to activate:** Starting feature implementation, fixing a bug, or refactoring existing code.
- **Core workflow:**
  - **Vertical slices & YAGNI:** Build the narrowest end-to-end path through real callers and storage; test the riskiest assumption with a short reversible experiment before expanding architecture.
  - **Mandatory DbC + TDD loop:** Define or amend contracts first; write a failing acceptance/unit example and record red evidence before implementing; implement the smallest coherent passing change, then refactor while green.
  - **Refactors & doc-only edits:** Start pure refactors with passing characterization tests; validate links, schemas, and examples for doc-only changes without fabricating failures.

### 5.4 `dev-verify`
- **When to activate:** Selecting verification methods, running final pre-handoff checks, checking changed-code coverage gates, or handling test/gate exceptions.
- **Core workflow:**
  - **Verification matrix:** Match test methods to guarantee types (unit + property tests for pure domain rules, mutation testing for critical logic, disposable DB/HTTP conformance for persistence/APIs, browser/UI checks for rendering, optional formal proofs for bounded critical algorithms).
  - **Coverage & honesty:** Enforce changed-code coverage minimums (defaulting to repo-defined targets or sensible defaults in `references/verification-matrix.md`), never alter denominators to pass, and disclose any unmeasured gates explicitly.
  - **Exceptions:** Require explicit maintainer approval for any deviation, recorded with scope, rationale, mitigation, and review trigger.

### 5.5 `dev-doc-review`
- **When to activate:** Writing or reviewing inline source documentation (Rustdoc, TSDoc, docstrings) or repository Markdown documentation (`README.md`, guides, architecture docs, ADRs), or running doc build/link checks.
- **Core workflow:**
  - **Shared review discipline:** Read as a new contributor; define domain terms on first use; distinguish current behavior from planned behavior; verify claims against the actual implementation and failure paths; review **meaning and completeness** separately from automated structure/link checks.
  - **Inline source docs:** Module-level narrative explaining user outcome, ownership, and caller responsibilities; function-level parameter & return docs (using the language's native format — e.g., Rustdoc `# Arguments` / `# Returns`, TSDoc `@param` / `@returns`, Python docstrings, Go doc comments) plus contract sections (`Preconditions`, `Postconditions`, `Invariants`, `Errors`, `Effects`); synthetic examples for surprising behavior; keep traceability markers (`// @implements ...`, `// @verifies ...`) separate from prose.
  - **Repository Markdown & ADRs:** Check that guides, examples, commands, and diagrams match the working tree; verify internal links and decision-record accuracy without fabricating test failures on doc-only edits.
  - **Tool adaptation:** Run `bash tools/docs/check.sh` if present; otherwise run the repo's native doc build (`cargo doc --no-deps`, `typedoc`, `pdoc`/`sphinx`, `go doc`, etc.) with warnings treated as errors where supported.

### 5.6 `dev-spec`
- **When to activate:** Authoring or reviewing formal requirements (`REQ-*`), behavioral contracts (`PRE`/`POST`/`INV`/`ERR`), traceability annotations (`@implements`, `@verifies`), or lifecycle transitions (`draft → approved → active → deprecated/retired`).
- **Core workflow:**
  - Paired requirement (`REQ-DOMAIN-NNN.md` with numbered `B-01` obligations and concrete Given/When/Then examples) and contract (`DOMAIN-TOPIC-NNN.yaml` with local clause IDs and traces).
  - Explicit maintainer agreement required before approval or semantic changes; open decisions forbidden in `approved`/`active` records; never demote records to evade failing checks.
  - **Tool adaptation:** If `tools/contracts` exists in the repo, run its `check`, `test`, and `report | diff - TRACEABILITY.md` gates. In repos without the validator, still apply the templates and review discipline cleanly.

### 5.7 `dev-bootstrap`
- **When to activate:** Setting up a new repository or onboarding an existing repository onto `dev-plugin`.
- **Core workflow:**
  - Inspect the target repo (VCS, language/stack, existing docs, GitHub remote).
  - Optionally initialize colocated JJ + Git (`jj git init --colocate`).
  - Generate a thin, project-specific `AGENTS.md` (stack, commands, domain constraints, local pointers) without duplicating `dev-plugin` rules.
  - Optionally scaffold `CONTRIBUTING.md`, `ROADMAP.md`, `.github/ISSUE_TEMPLATE/` (feature, defect, decision), `specifications/` templates, and `.agents/plugins.json` (if team-pinned).

---

## 6. Companion Tooling Strategy

Projects adopting this workflow may also use executable Node/shell tooling (`tools/contracts`, `tools/docs`, `tools/project`, `tools/coverage`). Keeping `dev-plugin` **purely declarative (Markdown + JSON + small templates)** keeps installation instant and dependency-free.

- **Now:** Skills detect and invoke those tools automatically when present in a repo, and fall back gracefully to `gh`, `jj`, `cargo`, `pnpm`, etc., when absent.
- **Later (optional):** If you want `tools/contracts` or `tools/project` in multiple repos, they can be extracted into their own installable CLI package(s) or a template repo, and `dev-plugin` skills will detect them on `$PATH` as well as in `tools/`.

---

## 7. Installation & Adoption Patterns

1. **Global install for your machine (recommended default):**
   - Reference your local checkout in `~/.gemini/config/plugins.json` (or symlink into `~/.gemini/config/plugins/dev-plugin`):
     ```json
     {
       "entries": [{ "path": "~/Code/github/efuquen/dev-plugin" }]
     }
     ```
   - Every repo gets `dev-plugin` automatically; edits to `dev-plugin` propagate everywhere immediately.
2. **Per-repo pinning (teams / CI):**
   - Add `.agents/plugins.json` (or a submodule/vendored copy) in repos where collaborators should share the exact same setup.
   - Any repo can override a single skill by adding `.agents/skills/<skill-name>/SKILL.md`.
3. **Migrating existing repositories:**
   - Once `dev-plugin` is validated, existing repositories can trim their root `AGENTS.md` down to project-specific rules (domain constraints, local tool paths, and project priorities) while relying on `dev-plugin` for the shared workflow.

---

## 8. Delivery Phases

1. **Phase 1 — Foundation & Core Daily Skills**
   - `plugin.json`, `README.md`, thin `rules/AGENTS.md`
   - `dev-pr`, `dev-implement`, and `dev-verify`
   - Local install test in Antigravity (verify plugin discovery and skill activation)
2. **Phase 2 — Tracking & Documentation Skills**
   - `dev-track` + `dev-doc-review`
3. **Phase 3 — Formal Specs & Repo Bootstrapping**
   - `dev-spec` + `dev-bootstrap` (with starter templates)
4. **Phase 4 — Dogfooding & Validation**
   - Run `dev-bootstrap` on a fresh scratch repo to verify end-to-end onboarding.
   - Optionally migrate an existing repository to a slimmed-down `AGENTS.md` to confirm zero regression in workflow behavior.

---

## 9. Resolved Decisions

1. **Scope of `dev-plugin`:** Keep `dev-spec` inside `dev-plugin` (not a separate plugin).
2. **VCS assumptions in `dev-pr`:** Default to colocated JJ + Git, with a plain-Git fallback when `.jj/` is absent.
3. **PR review skill overlap:** `dev-pr` replaces the standalone global `github-pr-review` skill (absorbing its inline review, re-verification, and thread-resolution mechanics).
4. **Language scope in `dev-doc-review`:** Generalize inline source doc conventions and templates across languages (Rustdoc, TSDoc, Python, Go, etc.).
5. **Repo remote:** Publish to GitHub at `https://github.com/efuquen/dev-plugin` and pre-fill `repository` and `author` metadata in `plugin.json`.
6. **Skill naming:** Prefix all skills with `dev-` using short action names (`dev-pr`, `dev-track`, `dev-implement`, `dev-verify`, `dev-doc-review`, `dev-spec`, `dev-bootstrap`) to avoid cross-plugin collisions and group them cleanly under `/dev-`.
