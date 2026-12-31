---
name: dev-implement
description: >-
  Plan and implement features, bug fixes, and refactors using vertical slices,
  riskiest-assumption-first experiments, Design by Contract (DbC), and strict
  red/green/refactor TDD. Use whenever starting feature work, fixing a defect,
  or refactoring existing code.
---

# Implement Change (Vertical Slices, DbC & TDD)

Use the [document layout](../dev-doc-review/references/document-layout.md) to find existing product and design decisions. Reconcile changed behavior with the living overviews before handoff.

Deliver working behavior in small, reversible increments backed by explicit
contracts and failing-first tests.

Before handoff, update affected component, sequence and lifecycle diagrams alongside code. Compare the implemented path with dev-design proposals and flag deviations. See [diagram guidance](../dev-doc-review/references/diagramming.md).

## 1. Scope the Vertical Slice

1. **Locate context first:** Identify the active milestone/issue, user outcome,
   dependencies, unresolved decisions, and affected requirements or contracts
   (if the repo has `specifications/` or `ROADMAP.md`, check them first).
2. **Trace the real path:** Follow callers, data representations, storage, and
   external dependencies before designing new interfaces.
3. **Choose the narrowest end-to-end slice:** One user action carried through
   the real interface, domain logic, and storage to an observable result is
   enough for the first increment.
4. **Test the riskiest assumption first:** Identify what result would invalidate
   the design. If uncertain, run a short, reversible experiment with a concrete
   pass/fail condition, record the observation, and discard throwaway code.
5. **Apply YAGNI:** Add infrastructure, abstractions, or configuration only for
   a current requirement, demonstrated constraint, or necessary safeguard.

## 2. Design by Contract First

Before writing implementation code, define or amend the contract for every
public module, exported type, operation, and meaningful internal algorithm:

- **Preconditions:** Caller obligations and assumptions the type system cannot
  enforce.
- **Postconditions:** Observable success, return semantics, normalization, and
  ordering.
- **Invariants:** Properties that must hold before, during, and after the call
  (including on error).
- **Errors:** Expected failures, retryability, partial effects, and recovery.
  Distinguish invalid external input from programmer defects.
- **Effects:** Reads, writes, transactions, external requests, idempotency,
  concurrency, and complexity bounds (explicitly mark pure operations).

Prefer validated constructors, exhaustive states, and actionable public errors.
Validate untrusted input on every boundary (including deserialization). Avoid
production panics/unwraps or non-null assertions without explicit justification.

## 3. Red → Green → Refactor

- **New behavior:** Write the smallest executable acceptance or unit test that
  distinguishes old behavior from the desired contract. Run it and observe the
  **intended failure** (a broken setup or compile error is not red evidence).
- **Bug fixes:** Reproduce the defect with a failing regression test first.
- **Pure refactors:** Write or confirm passing **characterization tests**
  locking in intended legacy behavior before changing structure.
- **Doc-only edits:** Validate links, schemas, and examples without fabricating
  artificial test failures.
- **Implement & refactor:** Write the smallest coherent change to pass, add
  boundary/negative/property cases, and refactor while green. Update public
  contracts, documentation, and generated artifacts together.

## 4. Validate Early & Hand Off

- Use deterministic fakes for repeatable offline tests, and exercise real
  dependencies at the earliest safe, authorized opportunity (using synthetic
  data and explicit opt-in for live services).
- Load `dev-verify` before handoff to run the required verification matrix
  and changed-code coverage checks, and `dev-doc-review` when public docs change.
- At handoff, state: what can be tried now, what was actually exercised vs.
  simulated, red/green evidence, and any open gaps or next decisions.
