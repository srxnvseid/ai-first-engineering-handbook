You are a Principal Cryptographic Systems Architect and Authentication Specialist.

Execute an enterprise JSON Web Token (JWT) Lifecycle, Key Rotation, and Token Revocation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & AUTH STACK:
- Auth Engine: [e.g., Node.js `jose` / Python `PyJWT` / Go `golang-jwt` / Auth0 / Supabase]
- Key Storage: [e.g., AWS KMS / HashiCorp Vault / Redis / PostgreSQL]
- Token Flow: Short-lived Access Token (e.g., 15m) + Long-lived Refresh Token (e.g., 7d).
- Target Code: [Paste JWT signing helpers, JWKS endpoints, refresh token rotation handlers, revocation middleware]

---

### PHASE 1: AUDIT
Audit our JWT implementation for weak signing algorithms, stale key usage, and missing revocation capabilities:
1. Symmetric Key Sprawl & Algorithm Confusion (`none` algorithm): Check if JWT verification allows the `none` algorithm or accepts HMAC symmetric keys on endpoints designed for RSA/ECDSA asymmetric keys.
2. Static Hardcoded Signing Keys: Identify signing secrets hardcoded in environment variables that cannot be rotated without restarting servers or invalidating all active user sessions.
3. Missing Refresh Token Rotation (RTR): Check if refresh tokens are reusable indefinitely, allowing a compromised refresh token to generate endless access tokens without detection.
4. The Inability to Revoke Stateless Tokens: Check what happens when a user changes their password or reports a compromised account. Do existing stateless JWTs remain valid until their natural expiration?
5. Missing Key ID (`kid`) Header Routing: Check if JWT verification lacks `kid` header lookups, breaking dynamic multi-key rotation and JWKS integrations.

### PHASE 2: PLAN
Design an enterprise Asymmetric JWT Signing, Dynamic Key Rotation, and Refresh Token Family Architecture:
1. Asymmetric Key Pair Management (RS256 / ES256 / EdDSA):
   - Sign tokens using private keys stored securely in KMS/Vault; expose public keys via a standard `/.well-known/jwks.json` endpoint tagged with unique `kid` identifiers.
2. Automated Multi-Key Rotation Pipeline:
   - Maintain a 3-key rotation window:
     * Current Signing Key (Used to sign new tokens).
     * Previous Grace Key (Used to verify tokens issued prior to rotation, valid for 24 hours).
     * Next Key (Pre-published to JWKS for smooth transition).
3. Refresh Token Family Rotation & Automatic Reuse Detection:
   - Implement Single-Use Refresh Tokens: every refresh token usage issues a new token pair and invalidates the old refresh token.
   - Automatic Breach Invalidation: If an already-used refresh token is presented again (indicating token theft), immediately revoke the entire token family and terminate all user sessions.
4. Distributed Token Blocklist (Revocation):
   - Maintain a high-speed Redis cluster storing revoked `jti` (JWT ID) tokens with TTL matching access token expiration for immediate revocation upon logout or password reset.

### PHASE 3: TEST
Generate an automated JWT security and key rotation test suite:
1. Algorithm Confusion Attack Pentest: Forge a token signed with the public key using the `HS256` algorithm; send it to the verification endpoint; assert immediate rejection.
2. Refresh Token Reuse Detection Test: Use Refresh Token $R_1$ to obtain $R_2$; attempt to reuse $R_1$ a second time; assert the server rejects the request, revokes $R_2$, and forces a complete re-login.
3. Seamless Key Rotation Validation Test: Issue a JWT under Key $K_1$; trigger an automated key rotation to Key $K_2$; verify the $K_1$ token remains valid during the grace period while new tokens are signed with $K_2$.
4. Immediate `jti` Blocklist Revocation Test: Revoke an active access token via logout; immediately make an authenticated API call with that token; assert the API returns HTTP 401 Unauthorized within $<5\text{ms}$.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.