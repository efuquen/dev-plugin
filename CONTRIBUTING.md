# Contributing to `dev-plugin`

Start with [ROADMAP.md](ROADMAP.md) to identify the current milestone and
active issues. Automated contributors also follow [AGENTS.md](AGENTS.md) and
the `dev-plugin` workflow skills.

## Local Setup

Requires Node.js 22+ and Python 3 (for CI manifest and link checks):

```sh
npm --prefix skills/dev-spec/scripts ci
```

## Documentation

Keep product outcomes in [docs/PRD.md](docs/PRD.md) and the current
architecture in [docs/DESIGN.md](docs/DESIGN.md). Host-specific setup and
compatibility evidence belong in [docs/hosts/](docs/hosts/setup.md). Link
focused work under `docs/product/` or `docs/designs/` from the corresponding
overview. Use `docs/rfcs/` for proposals and `docs/adr/` for decisions. Create
documents as needed and update links and diagrams alongside behavior.

## Specification layout

Keep acceptance examples with the outcome in
`specifications/requirements/REQ-<DOMAIN>-<NNN>.md`. Define behavioral clauses
in `specifications/contracts/<DOMAIN>-<TOPIC>-<NNN>.yaml` and trace them to
requirement IDs. Reuse records for related examples and clauses. Group large
collections by domain under each root, keeping one ID per file. Follow
`dev-spec` to check placement and validate the records.

## Verification

Run the required checks from the repository root before opening or updating a
pull request (matching [.github/workflows/ci.yml](.github/workflows/ci.yml)):

```sh
node --test --experimental-test-coverage \
  --test-coverage-include=scripts/portability.mjs \
  --test-coverage-lines=95 --test-coverage-branches=90 \
  scripts/portability.test.mjs
npm --prefix skills/dev-spec/scripts run verify
node --test --experimental-test-coverage \
  --test-coverage-include=skills/dev-track/scripts/validate-roadmap.mjs \
  --test-coverage-lines=95 --test-coverage-branches=90 \
  skills/dev-track/scripts/validate-roadmap.test.mjs
git diff --check
```

## Definition of Done

- [ ] Contracts, implementation, documentation, and tests agree.
- [ ] Red and green test evidence recorded for behavior changes.
- [ ] Required verification suites and changed-code coverage targets satisfied
      (any unmeasured gate or exception disclosed explicitly).
- [ ] No accidental dependency, schema, permission, or architecture changes.
- [ ] Generated outputs (`skills/dev-spec/scripts/dist/cli.cjs`) are
      reproducible and up to date.
