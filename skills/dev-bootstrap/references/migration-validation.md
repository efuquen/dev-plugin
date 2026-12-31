# Check a migration

Apply checks to affected areas only. For initialize, verify new artifacts and
preservation of pre-existing content. A standalone audit uses static inspection
only and never executes this workflow.

## Before editing

- Capture existing changes and identify relevant repository checks. Run safe
  local checks to distinguish pre-existing failures from regressions. Avoid
  writes to unrelated files and any live or external effects.
- For registry moves, compare the filesystem inventory with the local
  validator's discovery. The bundled validator can emit JSON via
  `node <dev-spec>/scripts/dist/cli.cjs --root . --records`. If old paths are
  invisible, inventory them directly and compare original file contents after
  moving. A passing check over a subset is insufficient.
- Record the baseline for scoped artifacts, including roadmap rows, links,
  document ownership and existing generated reports. Keep temporary evidence
  outside the working tree.

## After each group

1. Inspect the diff and untracked files. Compare against the baseline. Follow
   README and contributor pointers, relative links in moved files, images,
   anchors and diagram references. Search for obsolete paths in CI, scripts
   and docs. Distinguish legitimate historical mentions.
2. For specs run the [placement and registry checks](../../dev-spec/SKILL.md).
   Compare exact ID sets and per-ID versions, statuses, obligations, examples,
   clauses, traces and implementation/test targets. Account for path changes
   only. Check the contents of moved records, including those formerly missed.
   For an empty registry verify both directories survive checkout and skip
   record validation. Regenerate tracked reports with the owning generator
   and check freshness. Do not hand-edit reports.
3. For tracking changes run the local roadmap check or
   `node <dev-track>/scripts/validate-roadmap.mjs ROADMAP.md`. Compare stages,
   milestone and tracker identities. Run affected local checks again and
   `git diff --check` where applicable. Inspect new files separately.
4. Fix introduced regressions within scope. If blocked, stop dependent moves
   and report the precise discrepancy and remaining checks. Preserve user
   edits. Never discard unrelated changes to obtain a clean diff.
