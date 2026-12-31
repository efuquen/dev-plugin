---
name: dev-pr
description: >-
  Manage commits, bookmarks/branches, pushes, GitHub pull requests, CI checks,
  inline line-level PR reviews, review replies, and thread resolution using
  colocated JJ + Git (with a plain-Git fallback). Use whenever preparing
  changes for review, pushing a feature branch, opening or updating a PR,
  monitoring CI, responding to review comments, or reviewing a GitHub PR.
---

# GitHub Pull Request & VCS Workflow

All changes to `main` go through a GitHub pull request. Never push directly to
`main` (including force pushes). Merge through GitHub only with explicit
maintainer authorization.

When a complex change affects interactions, link the canonical diagram in the PR description or include a concise before/after view. Review changed arrows against the diff. See [diagram guidance](../dev-doc-review/references/diagramming.md).

## 1. Detect VCS & Inspect State

Check whether the repository uses colocated JJ + Git (`.jj/` directory exists)
or plain Git:

- **JJ + Git (default when `.jj/` exists):**
  - Run `jj status` and `jj log -n 5` before editing.
  - Keep changes focused and independently reviewable: describe each completed
    change (`jj describe -m "..."`) and start the next with `jj new`.
  - Maintain one dedicated bookmark per issue pointing to the last commit
    intended for review (`jj bookmark set <feature> -r <rev>`).
- **Plain Git fallback (no `.jj/`):**
  - Run `git status -sb` and `git log -n 5 --oneline`.
  - Use one dedicated feature branch per issue (`git switch -c <feature>`).

## 2. Push & Open / Update the PR

1. **Check remote base and existing PRs** (`gh pr list`, `jj git fetch` or
   `git fetch origin`).
2. **Review the full diff against `main`** and run all required local checks
   before pushing.
3. **Preview and push only the feature bookmark/branch:**
   - JJ: `jj git push --dry-run --bookmark <feature>` then
     `jj git push --bookmark <feature>`.
   - Git: `git push --dry-run -u origin <feature>` then
     `git push -u origin <feature>`.
4. **Open or update one PR targeting `main`:**
   - Reference the issue, summarize the change, and record verification
     commands, outcomes, and remaining gaps.
   - Keep the PR in **draft** while implementation or verification is in
     progress.
   - Monitor GitHub CI for the latest pushed commit (`gh pr checks <number>`).
   - Once implementation is complete, required local checks and GitHub CI pass,
     and known review findings are addressed, mark the PR **Ready for review**
     (`gh pr ready <number>`) unless the maintainer asked to keep it in draft.
     Verify remote head, base, and ready status.
   - Keep follow-up commits on the same feature bookmark/branch.
5. **After merge:** Fetch from `origin` and verify `main` before starting
   dependent work.

## 3. Responding to Reviews (Implementer Role)

1. Respond to **every** outstanding review comment, including comments on
   outdated lines.
2. Reply directly in the original review thread (and address cross-cutting
   review summary items in a linked PR comment).
3. Explain what changed, cite the commit SHA/change ID and relevant checks, or
   explain why a suggestion remains open or was declined.
4. Verify your replies appear on GitHub. **Leave thread resolution to the
   reviewer** who opened each thread.

## 4. Reviewing a PR & Resolving Threads (Reviewer Role)

See [review-checklist.md](./references/review-checklist.md) for the exact REST
and GraphQL `gh api` commands.

1. **Post targeted inline reviews:** Submit a brief 1–3 sentence top-level
   summary paired with inline comments anchored to exact diff files and lines
   via `gh api -X POST repos/{owner}/{repo}/pulls/{number}/reviews` (never a
   single monolithic `gh pr review --body`). Use `"event": "COMMENT"` on
   self-authored PRs. Present findings to the user first unless they explicitly
   asked you to post directly.
2. **Re-verify follow-up commits:** Compare the new `headRefOid` against the
   last reviewed commit and query `reviewThreads` (including outdated lines).
3. **Resolve only your own verified threads:** Once satisfied with a finding
   you raised, resolve that thread via GraphQL `resolveReviewThread`. Leave
   other reviewers' threads untouched, even when sharing a GitHub account.
   Verify final thread states on GitHub and report what you resolved and why
   any of your threads remain open.
