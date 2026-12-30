---
id: REQ-AUTH-001
version: 1
title: "Issue bounded session tokens"
status: draft
scope: "Session token issuance for an authenticated principal with a caller-supplied TTL."
definitions:
  - "Active account means an account that is neither suspended nor deleted at issuance time."
obligations:
  B-01: "Issue a signed token with the requested TTL when the TTL is within 1..=3600 seconds."
  B-02: "Reject out-of-range TTL values without issuing a token or modifying existing sessions."
acceptance:
  - covers: [B-01]
    given: "An active account and a valid signing key."
    when: "The caller requests a token with ttl_seconds = 900."
    then: "A signed token expiring 900 seconds from issuance is returned."
  - covers: [B-02]
    given: "An active account with one existing valid token."
    when: "The caller requests a token with ttl_seconds = 0 or ttl_seconds = 3601."
    then: "The request fails with an invalid-TTL error and the existing token remains valid."
failure: "Return an actionable validation or key-store error without mutating existing tokens."
non_goals:
  - "Token refresh or revocation flows"
dependencies: []
open_decisions: []
---

# Issue bounded session tokens

Authenticated callers can obtain short-lived signed tokens with explicit
lifetime bounds while leaving existing sessions untouched.
