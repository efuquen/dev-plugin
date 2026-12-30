# Inline Source Documentation Templates

Use each language's native doc format while preserving all contract sections:
parameters, return value, **Preconditions**, **Postconditions**, **Invariants**,
**Errors**, and **Effects**.

---

## Rust (Rustdoc)

Use level-1 (`#`) headings in Rustdoc. Keep `@implements` markers outside the
prose summary.

```rust
// @implements AUTH-TOKEN-001
/// Issues a bounded session token for an authenticated principal.
///
/// # Arguments
/// * `principal_id` - Stable identifier of the already-authenticated caller.
/// * `ttl_seconds` - Requested lifetime in seconds; must be within `1..=3600`.
///
/// # Returns
/// Returns the signed token string and its UTC expiration timestamp.
///
/// # Preconditions
/// * `principal_id` is non-empty and belongs to an active account.
/// * `ttl_seconds` is between `1` and `3600` inclusive.
///
/// # Postconditions
/// * The returned token verifies under the active signing key until `expires_at`.
///
/// # Invariants
/// * Existing active tokens for the same principal remain valid and unchanged.
///
/// # Errors
/// * Returns `TokenError::InvalidTtl` if `ttl_seconds` is outside `1..=3600` (non-retryable).
/// * Returns `TokenError::SigningUnavailable` if the key store cannot be read (retryable).
///
/// # Effects
/// Reads the active signing key and system clock; performs no writes.
pub fn issue_token(principal_id: &str, ttl_seconds: u64) -> Result<IssuedToken, TokenError> {
    todo!()
}
```

---

## TypeScript / JavaScript (TSDoc)

Use `@param` / `@returns` tags and level-3 (`###`) headings for contract
sections.

```ts
// @implements AUTH-TOKEN-001
/**
 * Issues a bounded session token for an authenticated principal.
 *
 * @param principalId - Stable identifier of the authenticated caller.
 * @param ttlSeconds - Requested lifetime in seconds (`1` to `3600` inclusive).
 * @returns Resolves to the signed token and its UTC expiration timestamp.
 *
 * ### Preconditions
 * - `principalId` is non-empty and belongs to an active account.
 * - `ttlSeconds` is an integer in `[1, 3600]`.
 *
 * ### Postconditions
 * - The returned token verifies under the active signing key until `expiresAt`.
 *
 * ### Invariants
 * - Existing active tokens for the same principal remain valid and unchanged.
 *
 * ### Errors
 * - Throws `InvalidTtlError` when `ttlSeconds` is out of range (non-retryable).
 * - Throws `SigningUnavailableError` when the key store is unreachable (retryable).
 *
 * ### Effects
 * Reads the active signing key and system clock; performs no writes.
 */
export async function issueToken(
  principalId: string,
  ttlSeconds: number,
): Promise<IssuedToken> {
  throw new Error("not implemented");
}
```

---

## Python (Google-Style Docstring)

```python
# @implements AUTH-TOKEN-001
def issue_token(principal_id: str, ttl_seconds: int) -> IssuedToken:
    """Issues a bounded session token for an authenticated principal.

    Args:
        principal_id: Stable identifier of the authenticated caller.
        ttl_seconds: Requested lifetime in seconds (1 to 3600 inclusive).

    Returns:
        An ``IssuedToken`` containing the signed token and UTC expiration.

    Preconditions:
        - ``principal_id`` is non-empty and belongs to an active account.
        - ``ttl_seconds`` is an integer in ``[1, 3600]``.

    Postconditions:
        - Returned token verifies under the active signing key until ``expires_at``.

    Invariants:
        - Existing active tokens for the same principal remain valid.

    Errors:
        ValueError: ``ttl_seconds`` is outside ``1..=3600`` (non-retryable).
        SigningUnavailableError: Key store cannot be read (retryable).

    Effects:
        Reads the active signing key and system clock; performs no writes.
    """
    raise NotImplementedError
```

---

## Go (Go Doc Comment)

```go
// @implements AUTH-TOKEN-001

// IssueToken issues a bounded session token for an authenticated principal.
//
// Parameters:
//   - principalID: stable identifier of the authenticated caller.
//   - ttlSeconds: requested lifetime in seconds (1 to 3600 inclusive).
//
// Returns the signed token and its UTC expiration timestamp.
//
// Preconditions:
//   - principalID is non-empty and belongs to an active account.
//   - ttlSeconds is in [1, 3600].
//
// Postconditions:
//   - Returned token verifies under the active signing key until ExpiresAt.
//
// Invariants:
//   - Existing active tokens for the same principal remain valid.
//
// Errors:
//   - ErrInvalidTTL if ttlSeconds is out of range (non-retryable).
//   - ErrSigningUnavailable if the key store cannot be read (retryable).
//
// Effects:
//   Reads the active signing key and system clock; performs no writes.
func IssueToken(principalID string, ttlSeconds int64) (IssuedToken, error) {
    panic("not implemented")
}
```
