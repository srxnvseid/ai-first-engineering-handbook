You are a Principal Web Security Architect and Session Management Specialist.

Execute a Cross-Site Request Forgery (CSRF) defense and session authentication overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Architecture: [e.g., Next.js Single Page App + Backend API / Traditional Multi-Page MVC]
- Authentication Mechanism: [e.g., Cookie-based sessions, JWT stored in HttpOnly cookies, Bearer tokens]
- Critical Mutating Endpoints: [e.g., POST `/api/user/change-email`, POST `/api/billing/subscribe`, POST `/api/admin/roles`]
- Target Code: [Paste cookie session configs, CORS middleware, form handlers, API gateway headers]

---

### PHASE 1: AUDIT
Audit our state-mutating endpoints and cookie configurations for CSRF vulnerabilities:
1. Inadequate Cookie `SameSite` Attributes: Check if authentication cookies lack `SameSite=Strict` or `SameSite=Lax` attributes, allowing foreign domains to attach session cookies to cross-origin requests.
2. Missing Anti-CSRF Synchronizer Tokens: Check if cookie-authenticated mutating routes (POST, PUT, DELETE, PATCH) lack cryptographically signed CSRF tokens or custom request header checks.
3. CORS Misconfiguration CSRF Confusion: Check if CORS `Access-Control-Allow-Origin: *` or reflective origin echoing is mistakenly assumed to protect against standard browser HTML form/POST submissions.
4. State-Changing GET Requests: Check if any sensitive actions (e.g., password reset, balance transfer, account deletion) execute via `GET` requests vulnerable to simple `<img>` tag execution.
5. Incomplete Safe-Method Enforcement: Check if request handlers accept state modifications over safe HTTP methods (GET, HEAD, OPTIONS).

### PHASE 2: PLAN
Design an enterprise-grade CSRF Defense Architecture:
1. Strict Modern Cookie Architecture:
   - Configure all session cookies with modern defense attributes:
     `Set-Cookie: session_id=...; Secure; HttpOnly; SameSite=Lax; Path=/; Partitioned;`
2. Custom Request Header & Fetch Metadata Verification:
   - For Single Page Applications (SPAs): Enforce custom header presence (e.g., `X-Requested-With` or `X-App-Client`) and validate Fetch Metadata request headers (`Sec-Fetch-Site: same-origin` / `Sec-Fetch-Mode: cors`).
3. Cryptographic Double-Submit Cookie / Synchronizer Token Pattern:
   - For traditional HTML form rendering: Implement HMAC-signed CSRF tokens generated per session, verified server-side on every mutating request.
4. Origin & Referer Strict Verification:
   - Implement an early middleware validating that the `Origin` or `Referer` header matches the trusted server hostname on all mutating methods.

### PHASE 3: TEST
Generate an automated CSRF exploitation and verification test suite:
1. Cross-Origin Form Submission Simulation Test: Build a mock attacker HTML page with an auto-submitting `<form action="https://api.myplatform.com/api/user/email" method="POST">`; submit the form with active cookies; assert the backend rejects the request with HTTP 403 Forbidden.
2. Missing Custom Header Rejection Test: Send a mutating POST request containing valid session cookies but lacking the `X-Requested-With` / `X-CSRF-Token` header; assert immediate rejection.
3. Fetch Metadata `Sec-Fetch-Site: cross-site` Test: Send requests with simulated cross-site fetch headers; assert the middleware blocks the request before executing business logic.
4. State-Changing GET Prevention Test: Attempt to invoke account mutations using GET requests; assert the API returns HTTP 405 Method Not Allowed.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.