# Inline PR Review & Thread Resolution Reference

## Guardrails

- **Confirm before posting** unless the user explicitly asked to post the
  review directly (reviews notify watchers and cannot be undone).
- **Self-authored PRs:** GitHub rejects `APPROVE` and `REQUEST_CHANGES` on your
  own PR; use `"event": "COMMENT"`.
- **Diff hunk rule:** Inline comments can only attach to lines present in the
  PR diff. Move cross-cutting findings to the short top-level `body`.

## 1. Inspect PR Metadata and Diff

```bash
gh pr view <number> -R <owner>/<repo> \
  --json title,body,author,headRefOid,files,statusCheckRollup
gh pr diff <number> -R <owner>/<repo>
```

## 2. Post an Atomic Inline Review

Map each finding to:
- `path`: repo-relative file path from the diff.
- `line`: 1-indexed line number inside a diff hunk (`RIGHT` for added/context
  lines, `LEFT` for removed lines).
- Optional `start_line` and `start_side` (`start_line < line`, same hunk) for
  multi-line comments.

```bash
gh api -X POST repos/<owner>/<repo>/pulls/<number>/reviews --input - <<'EOF'
{
  "commit_id": "<headRefOid>",
  "event": "COMMENT",
  "body": "Brief 1-3 sentence overall assessment.",
  "comments": [
    {
      "path": "src/example.rs",
      "line": 42,
      "side": "RIGHT",
      "body": "**Finding title**\n\nConcise explanation and suggested fix."
    }
  ]
}
EOF
```

Print the returned `html_url`. If GitHub returns HTTP 422 (line outside diff
hunk), adjust to the nearest line in the hunk or move that finding into `body`
and retry once.

## 3. Re-Verify Delta and List All Review Threads

Compare commits since the previous review:

```bash
gh api repos/<owner>/<repo>/compare/<oldOid>...<newOid> \
  --jq '.files[] | "=== \(.filename) ===\n\(.patch)"'
```

Inspect all `reviewThreads` (including outdated lines) before assessing merge
readiness:

```bash
gh api graphql -F owner=<owner> -F name=<repo> -F number=<number> -f query='
  query($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        reviewThreads(first: 50) {
          nodes {
            id isResolved isOutdated path line
            comments(first: 10) { nodes { databaseId author { login } body } }
          }
        }
      }
    }
  }'
```

Never claim a PR is ready to merge while unrelated `isResolved: false` threads
remain open; report them separately.

## 4. Resolve Only Your Own Verified Threads

Filter strictly to thread IDs you opened and have verified against the current
head:

```bash
gh api graphql -f query='
  mutation {
    t1: resolveReviewThread(input: {threadId: "<threadId>"}) {
      thread { id isResolved }
    }
  }'
```

Re-query `reviewThreads` (or confirm the mutation output) and report which
threads were resolved and which remain open.
