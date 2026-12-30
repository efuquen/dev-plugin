---
name: dev-spec
description: >-
  Author and review behavioral requirements (REQ-*), Given/When/Then acceptance
  examples, Design-by-Contract YAML specifications (PRE/POST/INV/ERR),
  lifecycle transitions, and traceability annotations (@implements, @verifies).
  Use whenever defining product outcomes, drafting or approving specifications,
  updating contracts, or running contract/traceability validators.
---

# Behavioral Specifications & Contract Traceability

Define observable user outcomes and verifiable contracts before writing code.
This skill works in lightweight repositories (using standalone requirement and
contract files) as well as repositories with an automated contract validator
and `TRACEABILITY.md`.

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

If the repository includes a contract validator (e.g., `tools/contracts`):
1. Run `pnpm --dir tools/contracts check`, `pnpm --dir tools/contracts test`,
   and `pnpm --dir tools/contracts --silent report | diff - TRACEABILITY.md`
   (or `pnpm --dir tools/contracts verify`).
2. If the diff is stale and reflects intended changes, regenerate with
   `pnpm --dir tools/contracts --silent report > TRACEABILITY.md`, review the
   diff, and re-run verification.
3. Remember: a passing registry check proves **link integrity**, not that tests
   ran or assertions are sufficient—run application tests separately via
   `dev-verify`.
