# Adopt an existing repository

1. Perform the [read-only inventory](./repository-audit.md). Establish the
   [validation baseline](./migration-validation.md) before writes. Derive an
   ordered move plan from the requested scope. Explicit standardization targets
   the [default layout](../../dev-doc-review/references/document-layout.md)
   even where files already have a home. Respect specific path overrides.
2. Preflight every destination, including untracked and case-only collisions.
   Never overwrite a competing document or choose between contradictory
   requirements. Defer the affected group and its dependent references,
   explain the decision needed, and continue independent safe work.
3. Execute requested structural changes in small reversible groups. Keep each
   move and its consumers together. Do not run the initialization checklist
   during a scoped adoption. When asked for full onboarding, fill missing
   essentials using the initialization templates after reconciling existing files.

| Area | Structural work | Preserve or defer |
| --- | --- | --- |
| Instructions | Update paths and remove confirmed duplication of shared rules | Local setup, stronger safeguards, package overrides and intent |
| Documents | Move product and system overviews, separate clearly identifiable sections, repair inbound and outbound links, diagrams and indexes | Historical decisions, unresolved conflicts and approval status |
| Specifications | Move records into the appropriate root, retaining domain folders. Use [dev-spec](../../dev-spec/SKILL.md) and group crowded registries by domain | One file per ID. Propose semantic consolidation separately. Never renumber, retire, change versions or rewrite obligations as housekeeping |
| Tracking | Align the delivery table with [dev-track](../../dev-track/SKILL.md) where existing evidence determines the mapping | Milestone order, tracker URLs, stages and trial evidence. Flag missing information |
| Tooling | Update path consumers in scripts, CI filters, config, checks and report generation | Existing validation strength and unrelated implementation |

4. Run the [migration checks](./migration-validation.md). Report completed
   mappings, unchanged exceptions, before/after evidence and outstanding
   decisions. A second pass over an aligned repository should make no edits.
