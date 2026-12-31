# Proposed upload service

The API owns checkpoint updates. Clients never access the store directly.

```mermaid
flowchart LR
    C[Client] -->|Send chunk| A[Upload API]
    A -->|Write chunk| B[(Blob store)]
    A -->|Record progress| D[(Checkpoint store)]
```

## When can progress advance?

A failed write leaves the checkpoint unchanged.

```mermaid
sequenceDiagram
    Client->>API: Send chunk
    API->>Blob: Write chunk
    alt Stored
        Blob-->>API: Confirm write
        API->>Checkpoint: Record progress
        Checkpoint-->>API: Confirm update
        API-->>Client: Acknowledge chunk
    else Write failed
        Blob-->>API: Failure
        API-->>Client: Retry chunk
    end
```

Keep component views focused on responsibilities. Use the sequence to
challenge assumptions, such as what happens if recording progress fails.
