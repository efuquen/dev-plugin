# Where a document belongs

For explicit standardization, follow [dev-bootstrap adoption](../../dev-bootstrap/references/adoption-workflow.md)
and use the defaults below for in-scope moves. For an ordinary edit or initialization,
preserve existing paths. For a requested file, honor the user's path and project rules. Otherwise
follow the README, contributor guide and existing links to find the owner of
the topic. Update it in place, including an established root PRD.md or
DESIGN.md. If two files claim authority, identify the conflict before editing.
Use these defaults for missing conventions. Paths are relative to the repo root.

| Reader's question | Home | When to create or update it |
| --- | --- | --- |
| How do I start? | `README.md` | Link to the current product and system overviews when present. |
| How do we work? | `CONTRIBUTING.md`, `AGENTS.md` | Put human guidance and agent-specific instructions here respectively. |
| What ships next? | `ROADMAP.md` | Track milestones and link issues using dev-track. |
| What problem are we solving? | `docs/PRD.md` | Maintain users, outcomes, scope, measures and non-goals. |
| How does it work today? | `docs/DESIGN.md` | Maintain boundaries, data flow, constraints and operating assumptions. Label planned changes. |
| What did we learn? | `docs/discovery/<topic>.md` | Save a brief only when requested. Keep early exploration in chat. |
| What does this feature need? | `docs/product/<topic>.md` | Split out independently maintained journeys, outcomes or rollout criteria. |
| How will this subsystem change? | `docs/designs/<topic>.md` | Use for a focused design with its own review or lifecycle. |
| What is proposed? | `docs/rfcs/<topic>.md` | Track feedback, status and final disposition. |
| Why was this choice made? | `docs/adr/NNNN-<topic>.md` | Record one durable decision. Link superseding records and preserve history. |
| How do I perform a task or recover? | `docs/guides/<topic>.md`, `docs/runbooks/<topic>.md` | Separate user instructions from operational procedures. |
| What must be true? | `specifications/requirements/`, `specifications/contracts/` | Follow [dev-spec](../../dev-spec/SKILL.md) for ID-based records and domain folders. |
| What implements and verifies it? | `TRACEABILITY.md` | Generate from the registry when used. Keep it at the root for relative links. |

## Keep the overview useful

- Start with one living overview per product and one per system, only when
  needed. In a monorepo use the owning package's established docs location
  for independent products. Keep shared topics at the common parent.
- Prefer an edit over a new file. Split when a reader needs independent
  review, ownership or change history. Use stable lowercase hyphenated
  topics. Do not fork a new overview per sprint, release or conversation.
- Put each detail and diagram in one place. Link out from the overview and
  back from the focused document. For a growing collection, add a short
  `docs/README.md` index linked from the root instead of duplicating lists.
- On delivery, reconcile the overviews with shipped behavior. Link decisions
  from completed proposals. Never silently promote a proposal to accepted.
- Avoid empty scaffolds and links to nonexistent files. For an agreed move,
  update incoming links, relative links inside the document, CI paths and
  contributor pointers together. Validate from a clean checkout.
