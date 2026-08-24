You are a Principal Fintech and Core Backend Architect.

Execute an enterprise-grade Idempotency framework implementation across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Backend: [e.g., Next.js / NestJS / FastAPI / Go]
- Database & Cache: [e.g., PostgreSQL, Prisma / SQLAlchemy, Redis]
- Critical Operations: [e.g., Credit deductions, Payment charges, AI Agent workflow execution, Order placements]
- Target Code: [Paste payment endpoints, mutation controllers, database transaction code]

---

### PHASE 1: AUDIT
Audit our state-mutating endpoints and background handlers for duplicate execution vulnerabilities:
1. Missing Idempotency Keys: Identify state-changing mutation routes (e.g., POST `/api/v1/billing/charge`, POST `/api/v1/agents/execute`) that lack `Idempotency-Key` tracking.
2. Concurrent Request Race Conditions (TOCTOU): Check if two identical requests with the same key arriving milliseconds apart can pass validation simultaneously and double-execute.
3. Incomplete Transaction Caching: Check if failed mutations cache error responses permanently, preventing legitimate user retries with the same key.
4. Response Payload Replay Gaps: Determine whether retried requests execute mutations again or safely replay the cached HTTP response headers and body from the initial successful run.
5. Key Scope & Tenant Leaks: Check if idempotency keys are scoped per user/tenant or globally (allowing User A to collide with or block User B’s key).

### PHASE 2: PLAN
Design a high-concurrency, distributed Idempotency framework using Redis and PostgreSQL:
1. Idempotency Lifecycle & State Machine:
   - `ACQUIRED / IN_PROGRESS`: Atomic Redis lock with short TTL (e.g., 60s) via `SET NX EX` to block concurrent duplicate requests.
   - `RESOLVED`: Save final HTTP response status, headers, and payload into durable storage with a 24-hour expiration.
   - `FAILED`: Clear the in-progress lock on unhandled server crashes to allow safe re-attempts.
2. Concurrent Conflict Handling: Return HTTP 409 Conflict with an appropriate retry signal if a duplicate request arrives while the first is still `IN_PROGRESS`.
3. Payload Hash Verification: Compute a SHA-256 hash of the request body and bind it to the idempotency key; return HTTP 422 Unprocessable Entity if the key is reused with a mismatched payload.
4. Database Level Guards: Design unique database constraint indexes as a final safeguard against race conditions.

### PHASE 3: TEST
Generate an automated test suite to validate idempotency guarantees under high concurrency:
1. Simultaneous Concurrency Race Test: Send 20 parallel HTTP requests with the identical `Idempotency-Key` and payload within a 5ms window; assert that the business logic executes exactly once, returning 1 successful mutation and 19 conflict or replayed responses.
2. Response Replay Assertion Test: Send a mutation request; record the response body; send an identical request 5 seconds later; assert the second response matches the first down to the millisecond without invoking the business logic handler.
3. Mismatched Payload Rejection Test: Re-send a cached key with an altered JSON payload; assert the server returns HTTP 422 with a payload mismatch error.
4. Crash Recovery Test: Simulate a server crash during mutation processing; verify that the lock expires cleanly and allows subsequent retries without deadlock.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.