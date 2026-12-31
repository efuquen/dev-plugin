---
name: dev-verify
description: >-
  Select verification methods by guarantee type, run pre-handoff verification
  suites, check changed-code coverage gates, and govern verification
  exceptions. Use before pushing or handing off changes, when designing a test
  strategy, or when a coverage or verification gate fails.
---

# Verify Change (Strategy, Coverage & Exceptions)

Ensure every behavioral claim is backed by executed checks appropriate to its
risk, with honest reporting of coverage and gaps.

Trace relevant diagram branches to checks, including failure and recovery. Illustrate complex test topology when it clarifies simulated boundaries. A diagram alone provides no execution evidence. See [diagram guidance](../dev-doc-review/references/diagramming.md).

## 1. Select Verification Methods by Risk

Derive positive, boundary, and failure cases from each applicable contract
clause (including preserved state on failure, retries, duplicates, and races).
Keep time, randomness, storage, and network dependencies controllable, and use
small rights-cleared synthetic fixtures.

Consult [verification-matrix.md](./references/verification-matrix.md) for the
recommended method per guarantee type (unit/property tests, mutation testing,
disposable DB/HTTP conformance, browser/UI checks, and formal verification
pilots).

## 2. Run Repository Verification Gates

Detect and run the repository's own verification entrypoints first:

1. Check for a `justfile` (`just verify`), `Makefile`, `package.json` scripts,
   or `CONTRIBUTING.md` verification commands.
2. Run affected language/component test suites (e.g., `cargo test`, `pnpm test`,
   `pytest`, `go test`) and linters/typecheckers.
3. If the repo has specialized gates, run them when affected files changed:
   - Specifications / contracts: run the repo's contract validator if present, or
     `dev-spec`'s bundled validator (`dist/cli.cjs --root .` and `--check-report < TRACEABILITY.md`).
   - Roadmap: run `dev-track`'s bundled `validate-roadmap.mjs` when `ROADMAP.md` changed.
   - Source docs: run `bash tools/docs/check.sh` if present, or native doc checks (`dev-doc-review`).
   - API clients / schemas: regenerate and verify a second generation is
     byte-for-byte identical.
   - Migrations: test against both a fresh and an upgraded disposable database.
   - Formatting / whitespace: `git diff --check`.

Count a suite's subcheck once when its command, inputs, and passing run are
confirmed; re-run only after code/input changes or uncertain results.

## 3. Enforce Changed-Code Coverage

Measure line and branch coverage on **new and changed executable code** against
the base revision (see [verification-matrix.md](./references/verification-matrix.md)
for default thresholds if the repo does not define its own):

- Generated bindings, vendored dependencies, and non-executable docs are
  excluded from the denominator.
- **Never alter a denominator, skip tests, or weaken assertions to pass a
  gate.**
- A zero denominator is inapplicable; missing instrumentation means *unknown*
  (disclose it explicitly—never claim an unmeasured gate passed).
- Existing code must not regress. Line execution alone does not prove
  correctness.

## 4. Handle Exceptions Honestly

Only the maintainer can authorize a deviation from a required check or coverage
gate. If an exception is needed:

- Record the affected guarantee/gate, exact scope, rationale, risk, mitigation,
  remediation owner, review trigger/deadline, and approval reference (in the
  repo's exception register if one exists, such as
  `verification/policies/exceptions.json`, or in the PR/issue).
- Never self-approve exceptions or silently disable checks. Remove resolved
  exception entries promptly.

## 5. Pre-Handoff Verification Summary

Report concisely:
- Exact commands executed and their pass/fail status.
- Changed-code coverage measurements (or explicit disclosure of unmeasured
  areas).
- Any remaining risks, simulated dependencies, or open verification gaps.
