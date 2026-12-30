# Verification Matrix & Default Coverage Targets

Use repository-defined thresholds and policies when present; otherwise apply
these defaults for new and changed executable code.

## Verification Strategy by Guarantee Type

| Guarantee / Area | Recommended Verification Approach |
| :--- | :--- |
| Pure domain rules | Unit examples + property-based tests where inputs have meaningful variation |
| Critical domain logic | Mutation testing with explicit review of surviving mutants |
| Persistence & public APIs | Real disposable database, fresh + upgrade migration checks, HTTP/schema conformance |
| Rendering & UI interaction | Component and browser/E2E tests, keyboard navigation, contrast, visual regression where relevant |
| Critical bounded algorithms | Formal proof harnesses (e.g., Kani) with negative-control fault checks |
| Complex stateful / concurrent workflows | Model checking (e.g., TLA+) with documented bounds and action mapping |

### Notes on Formal Verification & Models
- Isolate verification toolchains from production builds.
- Record verifier versions, revision, bounds, duration, harness counts, and
  counterexamples.
- Inconclusive checks, timeouts, skipped harnesses, or missing negative-control
  diagnostics never satisfy a gate.
- Model checking a design does not prove the deployed code follows the model;
  retain ordinary integration and unit tests.

## Default Changed-Code Coverage Minimums

| Area | Lines | Branches |
| :--- | ---: | ---: |
| Domain logic | 95% | 90% |
| Ingestion and parsing | 90% | 85% |
| Persistence | 90% | 80% |
| HTTP / API layer | 90% | 80% |
| Frontend business logic | 90% | 85% |
| UI components | 80% | 75% |
| Verification / registry tooling | 95% | 90% |

Critical guarantees require 100% traceability to passing checks for every
required verification method.
