# Roadmap & Board Contract Reference

## Four-Column `ROADMAP.md` Delivery Table

Place one four-column delivery table under a `## Delivery order` heading:

| Milestone | Outcome | Stage | Tracker |
| :--- | :--- | :--- | :--- |
| [1.0](https://github.com/owner/repo/milestone/1) | Core foundation | Complete | [#1](https://github.com/owner/repo/issues/1) |
| [1.1](https://github.com/owner/repo/milestone/2) | First user workflow | Current | [#12](https://github.com/owner/repo/issues/12) |
| [1.2](https://github.com/owner/repo/milestone/3) | Follow-up hardening | Planned | [#24](https://github.com/owner/repo/issues/24) |

### Invariants
- Milestone numbers, milestone URLs, and tracker issue links are unique and in
  numeric order (comparing dotted integer components, including optional patch
  milestones such as `1.1.1`).
- **Exactly one** row is `Current`, preceded only by `Complete` rows and
  followed only by `Planned` rows.
- Never guess GitHub milestone or issue numbers—create them first and paste the
  actual numeric URLs.

### Title Conventions
- GitHub milestone title: `<number> — <short title>` (e.g., `1.1 — First user workflow`).
- Milestone tracker issue title: `[<number>] <short title>` (e.g., `[1.1] First user workflow`).
- Decision issue title: `Decision — <question>` (kept in the milestone of the
  work it unblocks).
- Engineering issue title: `Engineering — <topic>`.

## Handoff Evidence Checklist

Record in the issue or milestone tracker (once, linked elsewhere):
- Local revision / commit ID (and pushed branch/PR link if pushed).
- Executed commands and pass/fail outcomes (red and green evidence for behavior
  changes).
- Changed-code coverage measurements and any unmeasured gaps.
- Explicit status distinction: *implemented*, *verified*, *committed*,
  *pushed*, *released*.
