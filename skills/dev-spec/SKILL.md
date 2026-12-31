---
name: dev-spec
description: >-
  Author and review behavioral requirements (REQ-*), Given/When/Then acceptance
  examples, Design-by-Contract YAML specifications (PRE/POST/INV/ERR),
  lifecycle transitions, and traceability annotations (@implements, @verifies).
  Use for formalizing outcomes, drafting or approving behavioral specifications,
  updating contracts, or running contract/traceability validators.
---

# Behavioral Specifications & Contract Traceability

Use the [document layout](../dev-doc-review/references/document-layout.md) to find owning product and design documents. Keep formal records in the two registry roots below.

Define observable user outcomes and verifiable contracts before writing code.
This skill works in lightweight repositories (using standalone requirement and
contract files) as well as repositories with an automated contract validator
and `TRACEABILITY.md`.

Start from accepted outcomes and design constraints. Link the PRD and relevant decisions. For branching lifecycles, embed a state diagram in compatible Markdown and map guards to acceptance examples. Keep validated contract YAML unchanged in structure. See [diagram guidance](../dev-doc-review/references/diagramming.md).

## Required repository layout

Create and review records under these repository-relative roots. The filename
must match the record ID. Optional domain subdirectories stay under the same root.

| Record | Destination | Example |
| --- | --- | --- |
| User outcome and acceptance examples | `specifications/requirements/` | `REQ-AUTH-001.md` |
| Behavioral clauses and traces | `specifications/contracts/` | `AUTH-TOKEN-001.yaml` |

Never put either kind directly in `specifications/` or mix them in one directory.
Keep generated schemas and templates outside both record trees. Use the
resource files below as authoring templates only.

When migrating, inventory existing records and check destinations for collisions.
Preserve IDs, versions, lifecycle status and traces. Update links, tooling and
generated reports. Flag conflicting records for resolution without overwriting either.

## Control record growth

Before allocating an ID, search by user outcome, domain and affected interface.
Inspect existing obligations, traces and lifecycle status. Use the generated
report or `--records` for a large registry. A ticket, test case, helper or
diagram alone does not require a new formal record.

- Extend a requirement with obligations and examples when the same user
  outcome is approved and retired together. Split independently changeable
  outcomes. For example, valid and expired resume tokens are cases of
  resuming an upload. Cancelling the upload is a separate outcome.
- Group clauses for one coherent behavioral boundary with a shared lifecycle
  and verification policy. A contract can trace multiple requirements and an
  outcome can span multiple contracts. Reuse applicable clauses. Avoid an
  automatic requirement/contract pair per feature or per function.
- Keep one record per ID and file. Preserve semantic approval and version
  rules below. Never concatenate YAML documents or collapse existing IDs
  to reduce counts. For genuine replacements, preserve history and migrate
  references through the lifecycle.
- For crowded registries, mirror stable domain folders such as
  `specifications/requirements/auth/REQ-AUTH-001.md` and
  `specifications/contracts/auth/AUTH-TOKEN-001.yaml`. Avoid hidden or
  build-output folders. Keep indexes outside record trees. Before and after
  a move compare the discovered ID sets, validate links and regenerate any
  tracked report. Folder moves alone do not change IDs or versions.

## 1. Authoring Requirements (`REQ-DOMAIN-NNN.md`)

Start from [resources/requirement.md](./resources/requirement.md).

- **One independent outcome per requirement:** Explain who benefits and why,
  separating user outcome from internal mechanism.
- **Numbered obligations (`B-01`, `B-02`, ...):** Keep local IDs stable; never
  recycle an ID.
- **Concrete Given/When/Then examples:** Every obligation must be covered by
  at least one example with specific inputs, event order, and observable final
  state (including boundary and failure cases). Confirm a test could
  distinguish the intended outcome from a plausible incorrect implementation.
- **Define ambiguous terms:** Spell out exact ordering, actor, or ownership
  rules for terms like *latest*, *saved*, or *current*. For async behavior,
  specify ordering events, cancellation state, and late success/failure. For
  resource limits, include units and boundary equality.
- **Record open questions explicitly** under `open_decisions` while in `draft`.

## 2. Authoring Contracts (`DOMAIN-TOPIC-NNN.yaml`)

Start from [resources/contract.yaml](./resources/contract.yaml).

- Number local clauses `PRE-01`, `POST-01`, `INV-01`, `ERR-01` and keep IDs
  stable. Increment `version` when semantics change; use a new ID for
  incompatible replacements.
- Map requirement obligations to contract clauses in `traces` (e.g.,
  `REQ-AUTH-001/B-01: [POST-01, ERR-01]`).
- List required verification methods (`unit`, `property`, `integration`,
  `browser`, `mutation`, `proof`, `schema`, `model`). Require `mutation`
  testing on critical domain contracts.

## 3. Lifecycle & Approval Rules

| Status | Meaning |
| :--- | :--- |
| `draft` | Proposed and open to revision; may contain `open_decisions` |
| `approved` | Maintainer-agreed intent; no `open_decisions`; work may still be in progress |
| `active` | Authoritative obligation with complete implementation and verification links |
| `deprecated` | Supported while migrating to a replacement ID (or documented rationale) |
| `retired` | Historical record retained for traceability |

- **Explicit maintainer agreement** is required before approving or changing
  semantics. Passing tests or permission to work on a milestone does not imply
  requirement approval.
- **Never demote** a requirement or contract to evade a failing check.
- **Never edit generated `TRACEABILITY.md` by hand.**

## 4. Traceability Annotations & Validation

Place one annotation per standalone comment line adjacent to the responsible
implementation and tests:

```text
// @implements AUTH-TOKEN-001
// @verifies AUTH-TOKEN-001/POST-01 unit
```

### Check placement before validation

Run this check from the project root before handoff, even if a registry check
passes. A registry that scans only the two roots can miss misplaced records.
Any listed path fails the layout check. Fix it and rerun both checks.

```sh
(
  set -e
  test -d specifications/requirements
  test -d specifications/contracts
  misplaced=$(find specifications -type f \( \
    \( -name 'REQ-*.md' ! -path 'specifications/requirements/*' \) -o \
    \( -name '*-*-[0-9][0-9][0-9].yaml' ! -path 'specifications/contracts/*' \) -o \
    \( -path 'specifications/requirements/*' ! -name 'REQ-*.md' ! -name '.*' \) -o \
    \( -path 'specifications/contracts/*' ! -name '*.yaml' ! -name '.*' \) \
  \))
  if [ -n "$misplaced" ]; then
    printf '%s\n' "$misplaced" >&2
    exit 1
  fi
)
```

### Running the bundled validator

This skill ships with a zero-install, self-contained Node validator at
[scripts/dist/cli.cjs](./scripts/dist/cli.cjs) (source and schemas in
`./scripts/`). Run it from any repository root containing `specifications/`:

```sh
# Validate schemas, IDs, lifecycle rules, and @implements/@verifies links
node <path-to-dev-spec>/scripts/dist/cli.cjs --root .

# Generate or refresh TRACEABILITY.md (never hand-edit TRACEABILITY.md)
node <path-to-dev-spec>/scripts/dist/cli.cjs --root . --report > TRACEABILITY.md

# Check TRACEABILITY.md freshness without modifying files
node <path-to-dev-spec>/scripts/dist/cli.cjs --root . --check-report < TRACEABILITY.md

# Emit validated records as JSON
node <path-to-dev-spec>/scripts/dist/cli.cjs --root . --records
```

1. If the target repository provides its own contract validator (such as
   `tools/contracts`), prefer the repository's configured command; otherwise
   run the bundled `scripts/dist/cli.cjs` directly.
2. If `--check-report` fails because `TRACEABILITY.md` is stale, regenerate it
   with `--report`, review the diff, and re-run `--check-report`.
3. Remember: a passing registry check proves **link integrity**, not that tests
   ran or assertions are sufficient—run application tests separately via
   `dev-verify`.
