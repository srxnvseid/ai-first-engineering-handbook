You are a Principal Identity Security Engineer and OpenID Connect (OIDC) Specialist.

Execute an enterprise OAuth 2.0 and OIDC authentication security overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & IDENTITY STACK:
- Identity Providers: [e.g., Google OAuth, GitHub, Auth0, Okta, Custom Hydra/Keycloak Server]
- Application Architecture: [e.g., Next.js Single Page App + Backend API / Mobile App / Machine-to-Machine Microservices]
- Target Code: [Paste OAuth callback handlers, token exchange resolvers, state generation logic, PKCE verifiers]

---

### PHASE 1: AUDIT
Audit our OAuth 2.0 and OIDC flows for state fixation, redirect hijacking, and token validation flaws:
1. Missing or Predictable `state` Parameter (CSRF): Check if OAuth authorization requests omit the cryptographically random `state` parameter or fail to verify it upon callback, exposing users to login CSRF attacks.
2. Missing Proof Key for Code Exchange (PKCE): Check if Single Page Applications (SPAs) or mobile apps use the Authorization Code Flow without PKCE (`code_challenge` / `code_verifier`), allowing authorization codes to be intercepted.
3. Open Redirect via Permissive Callback URIs: Check if the OAuth client or server allows wildcard or unvalidated `redirect_uri` parameters (e.g., `https://*.myplatform.com`), enabling token theft via open redirection.
4. Improper ID Token Validation: Check if the backend consumes OIDC `id_token` payloads without verifying cryptographic signature, `iss` (issuer), `aud` (audience), and `exp` (expiration) claims.
5. Insecure Token Storage in Client Storage: Check if access and refresh tokens are stored in `localStorage` or `sessionStorage` (vulnerable to XSS extraction) instead of HttpOnly SameSite cookies.

### PHASE 2: PLAN
Design an enterprise OAuth 2.0 and OIDC Client & Server Security Standard:
1. Mandatory PKCE & Cryptographic State Architecture:
   - Enforce Authorization Code Flow with PKCE (S256 challenge method) across all client types.
   - Generate cryptographically secure, signed HMAC `state` tokens stored in short-lived HttpOnly cookies to guarantee origin integrity upon callback.
2. Strict Redirect URI Whitelisting:
   - Enforce exact, explicit string matching on all registered redirect URIs; reject all wildcards, path traversal, or regex patterns.
3. Complete ID Token & JWT Signature Verification:
   - Implement automated OIDC discovery (`/.well-known/openid-configuration`) with dynamic JSON Web Key Set (JWKS) caching to verify token signatures against upstream public keys.
4. Backend-For-Frontend (BFF) Token Storage Pattern:
   - Adopt the BFF architecture: store raw access/refresh tokens exclusively on the server side in encrypted sessions; issue short-lived, encrypted, HttpOnly SameSite cookies to the browser.

### PHASE 3: TEST
Generate an automated OAuth security testing and exploit simulation suite:
1. State Fixation / CSRF Attack Test: Initiate an OAuth callback with a mismatched or missing `state` parameter; assert the callback controller rejects the request with HTTP 403 Forbidden.
2. PKCE Code Verifier Mismatch Test: Send an authorization code exchange request with an invalid or missing `code_verifier`; assert the OAuth token endpoint returns HTTP 400 `invalid_grant`.
3. Open Redirect Callback Pentest: Attempt OAuth authorization requests with malicious redirect URIs (e.g., `https://myplatform.com.attacker.com` or `https://myplatform.com/oauth/callback?next=//evil.com`); assert the authorization server blocks the request.
4. Tampered ID Token Signature Test: Modify a claim (e.g., changing `sub` or `email`) inside an `id_token` without re-signing; assert the backend token validator rejects the token with a signature verification error.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.