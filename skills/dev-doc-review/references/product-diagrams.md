# Proposed journey · recovering an interrupted upload

The user can keep earlier progress if a checkpoint exists.

```mermaid
flowchart TD
    A[Reopen upload] --> B{Checkpoint available?}
    B -->|Yes| C[Resume transfer]
    B -->|No| D[Choose file again]
    D --> E[Restart transfer]
```

For discovery, branch from a desired outcome to unmet needs and then candidate
solutions. Label hypotheses so readers can distinguish them from observations.
