---
name: dev-doc-review
description: >-
  Write and review contract-oriented inline source documentation (Rustdoc,
  TSDoc, Python docstrings, Go doc comments) and repository Markdown/ADR
  documentation, and run documentation build and link checks. Use whenever
  documenting existing systems with diagrams or reviewing READMEs, guides or
  decision records.
---

# Documentation Writing & Review

Use the [document layout](./references/document-layout.md) to locate the authoritative source and review navigation before adding files.

Write and review documentation for a contributor who knows the language but is
new to the feature. Read rendered documentation in the order a caller
encounters it.

When explaining an existing system, trace real boundaries before drawing. Check for missing views as well as stale diagrams. Use dev-design for decisions that change the architecture. See [diagram guidance](./references/diagramming.md).

## 1. Shared Review Discipline

Apply these checks to **both** inline source docs and repository Markdown docs:

1. **Explain purpose first:** Open modules, guides, and types with the user
   outcome, owned responsibilities, and caller obligations. Define unfamiliar
   domain terms on first use.
2. **Verify against reality:** Trace at least one success path and one failure
   path through the implementation and tests. Confirm the docs describe
   *actual* current behavior and clearly separate it from planned integrations.
3. **Review meaning separately from structure:** Automated linters catch syntax
   and broken links, not inaccurate semantics or missing failure outcomes.
4. **Use synthetic examples for surprises:** Add a concise, rights-cleared
   synthetic example whenever a rule or edge case could surprise a caller.

## 2. Inline Source Documentation

See [source-doc-templates.md](./references/source-doc-templates.md) for
idiomatic templates in Rust, TypeScript, Python, and Go.

- **Modules:** Explain the user outcome, how parts fit together, state
  ownership/lifetimes, and what callers must uphold.
- **Types:** Explain why the type exists and what its values represent.
- **Functions & methods:** Name the action and its object, then document:
  - **Every parameter** by signature name (source, units, bounds, defaults,
    ownership; for callbacks, when they run, inputs, and expected result).
  - **Return value** (meaningful variants, absent/empty results, borrowed vs.
    owned values, async resolution; for void/unit, observable post-call state).
  - **Contract sections:** `Preconditions`, `Postconditions`, `Invariants`,
    `Errors` (recovery and retryability), and `Effects` (I/O, state mutation,
    idempotency, concurrency, or explicitly *pure*).
- **Traceability markers:** Keep ordinary comment markers such as
  `// @implements CONTRACT-ID` or `# @verifies CONTRACT-ID/POST-01 unit`
  separate from doc prose so the documentation stands on its own.

## 3. Repository Markdown, Guides & ADRs

See [markdown-doc-checklist.md](./references/markdown-doc-checklist.md) for the
full checklist covering `README.md`, `CONTRIBUTING.md`, architecture docs, and
decision records (ADRs).

- Verify commands, file paths, flags, and config snippets against the working
  tree.
- Confirm internal relative links resolve and diagrams match current module
  boundaries.
- For doc-only edits, validate links, schemas, and examples without fabricating
  artificial test failures.

## 4. Run Automated Documentation Checks

1. If the repository provides `tools/docs/check.sh`, run `bash tools/docs/check.sh`.
2. Otherwise run the project's native documentation checks with warnings
   treated as errors where supported:
   - **Rust:** `RUSTDOCFLAGS="-D warnings" cargo doc --no-deps`
   - **TypeScript:** `pnpm typedoc` / `npx typedoc --treatWarningsAsErrors`
   - **Python:** `ruff`/`pydocstyle` or `sphinx-build -W` / `mkdocs build --strict`
   - **Go:** `go vet ./...` and inspect `go doc` output for exported symbols.
