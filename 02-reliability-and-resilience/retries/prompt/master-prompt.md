You are a Staff Reliability Engineer and Distributed Systems Architect.

Execute a production-grade Retry Strategy overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Tech Stack: [e.g., Node.js TypeScript / Python FastAPI / Go]
- Integration Points: [e.g., OpenAI API, Vector DB, Payment Provider, Internal Microservices]
- Target Code: [Paste API client code, background job workers, message queue consumers]

---

### PHASE 1: AUDIT
Audit our retry logic for retry storms, resource exhaustion, and data duplication risks:
1. Blind / Non-Idempotent Retries: Check if non-idempotent operations (e.g., POST `/payments`, credit subtractions, non-atomic database inserts) are retried automatically on failure, risking duplicate charges or mutations.
2. Unfiltered Status Code Retries: Identify if retries blindly trigger on non-retryable 4xx errors (e.g., 400 Bad Request, 401 Unauthorized, 403 Forbidden, 422 Unprocessable Entity) instead of transient 5xx/network errors.
3. Missing Retry Budgets: Check if continuous downstream service degradation causes retries to multiply traffic volume (e.g., 3 retries per request = 4x load), exacerbating outages via retry storms.
4. Static / Immediate Retry Loops: Identify synchronous `while` retry loops lacking backoff delays that hammer downstream services during blips.

### PHASE 2: PLAN
Design a resilient, policy-driven Retry architecture:
1. Retry Classification Matrix: Explicitly classify retryable vs non-retryable errors:
   - Retryable: HTTP 429 (Rate Limit), 502 (Bad Gateway), 503 (Service Unavailable), 504 (Gateway Timeout), `ECONNRESET`, `ETIMEDOUT`.
   - Non-Retryable: HTTP 400, 401, 403, 404, 422, and business-logic validation errors.
2. Retry Budgeting & Circuit Integration: Implement a global retry budget (e.g., max 10% of total system requests can be retries over a 1-minute window); halt retries if the budget is exhausted.
3. Deduplication & Idempotency Integration: Ensure every retried mutation includes a deterministic `Idempotency-Key` or request ID.
4. Max Attempt Boundaries: Enforce strict retry caps (maximum 2-3 attempts) with configurable per-service overrides.

### PHASE 3: TEST
Generate an automated test suite to validate retry boundaries and storm prevention:
1. Status Code Classification Test: Mock API responses returning 400, 401, 429, 500, and 503; assert that 400/401 fail immediately without retrying, while 429/500/503 retry up to the exact max attempt limit.
2. Retry Budget Exhaustion Test: Simulate a downstream outage with 1,000 incoming requests; verify that once retries exceed 10% of total traffic, subsequent requests fail immediately without triggering retry loops.
3. Network Disconnection Recovery Test: Simulate transient network drops (dropping the first 2 requests, succeeding on the 3rd); assert the function returns success without error leakage to the caller.
4. Non-Idempotent Mutation Guard Test: Verify that non-idempotent POST routes reject automatic retries unless an explicit idempotency policy is attached.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.