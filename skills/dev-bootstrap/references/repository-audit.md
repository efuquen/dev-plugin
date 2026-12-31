# Repository audit

Use read-only inspection for a standalone audit and for the first pass of
adoption. Scope the inventory to the requested repository, packages and topics.
Respect nested instructions. Do not print credentials, environment values or
private remote URLs.

1. Identify the project root, package boundaries, VCS and outstanding work.
   Use `git --no-optional-locks status --short` or `jj --ignore-working-copy status`.
   Include relevant untracked files. Avoid commands that snapshot or generate.
2. Read contributor and agent instructions, README links and local build
   conventions. Identify project-specific safeguards and which document owns
   each topic. Check both root and package paths against the
   [document layout](../../dev-doc-review/references/document-layout.md).
   Record duplicate or conflicting sources, broken links and orphaned diagrams.
   An established alternate path alone is a convention, not a defect.
3. Search beyond the two registry roots for legacy records. Inventory paths,
   IDs, status, version, obligations, clauses, traces, annotations and report
   locations. Distinguish examples and templates from real records. Check for
   duplicate IDs and destination collisions before suggesting moves.
4. Inspect local roadmap stages, issue conventions, validation commands,
   scripts, CI paths and report generation. Read configuration without running
   project code during audit. Flag evidence unavailable without remote access.

## Return in chat

State scope and observed local conventions. For each material finding give
the path and evidence, impact, recommended change and risk. Separate safe
structural work from semantic decisions or intentional exceptions. Include
an ordered migration plan with source → destination mappings and checks.
Distinguish missing evidence from failed checks. If aligned, say so briefly.
For audit mode, stop here even if the fixes seem trivial.
