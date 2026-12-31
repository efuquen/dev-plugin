# <Technical design> · Draft

## Outcome and constraints
Link the PRD, requirements, existing decisions and measurable quality goals.

## Current system
Trace a real call through code and storage. Identify the limiting constraint.

## Alternatives and recommendation
Compare trade-offs, including retaining the current approach. What evidence
would change the choice?

## Proposed architecture
Embed a component diagram showing ownership and trust boundaries. Describe
interfaces, data model and compatibility. Add a sequence diagram for important
cross-service interactions, including timeout or partial failure.

## Failure and recovery
Describe invariants, retries, concurrency, security and resource limits.
Link state diagrams and contracts where applicable.

## Delivery and verification
Identify the first slice, experiments, checks, migration order, observability,
rollback limits and unresolved decisions.
