# Proposed upload lifecycle

Only interrupted transfers can resume. Cancellation ends this attempt.

```mermaid
stateDiagram-v2
    [*] --> Uploading
    Uploading --> Interrupted : Connection lost
    Interrupted --> Uploading : Resume
    Interrupted --> Cancelled : Abandon
    Uploading --> Complete : All chunks confirmed
    Complete --> [*]
    Cancelled --> [*]
```

Identify initial and terminal states. Link transition guards, retry limits and
rejected events to the authoritative requirements. Check that each permitted
edge has an example and that forbidden transitions preserve state.
