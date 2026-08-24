You are a Principal Database Architect and High-Concurrency Data Systems Specialist.

Execute an enterprise Optimistic Locking architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DATA MODEL:
- Database: [e.g., PostgreSQL / MySQL / MongoDB / DynamoDB]
- ORM/Data Access: [e.g., Prisma / TypeORM / SQLAlchemy / Hibernate / Raw SQL]
- Entity Domain: [e.g., Collaborative document editing, user profile updates, inventory balances, order status progression]
- Target Code: [Paste schema definitions, update resolvers, transaction handlers, API controllers]

---

### PHASE 1: AUDIT
Audit our data layer for lost updates, missing versioning controls, and unhandled conflict loops:
1. Lost Update Anomalies: Check if entity updates use unconditional `UPDATE` or `SAVE` operations where User A's changes silently overwrite User B's concurrent changes (the last-write-wins antipattern).
2. Missing Versioning / ETag State: Check if database tables and API contracts lack version numbers (`version INT`), timestamps, or cryptographic ETags to track record mutations.
3. Unhandled Optimistic Lock Exceptions: When a conflict occurs (0 rows updated), does the application crash with an unhandled exception or return generic 500 errors instead of clean conflict signals?
4. Retry Storm Amplification: In write-heavy scenarios, do optimistic lock conflict retries immediately hammer the database in a tight loop, compounding contention?
5. Client-to-Database Version Flow: Check if client interfaces submit updates without sending the original version token they read, rendering optimistic verification impossible.

### PHASE 2: PLAN
Design a high-concurrency Optimistic Locking and Conflict Resolution architecture:
1. Schema & Versioning Strategy:
   - Add a `version BIGINT DEFAULT 1` column or monotonic revision hash to all mutable entity schemas.
   - Surface the version as an `ETag` HTTP header on read endpoints and require `If-Match: "<version>"` on write endpoints.
2. Conditional Atomic Update Execution:
   - Enforce conditional update queries:
     `UPDATE items SET stock = stock - :qty, version = version + 1 WHERE id = :id AND version = :current_version;`
   - Evaluate affected row counts: if affected rows == 0, throw a specialized `OptimisticLockConflictException`.
3. Backoff & Retry Interceptor:
   - Design an automated retry decorator/interceptor with full jitter exponential backoff (e.g., max 3 retries, base delay 50ms) to transparently re-read and re-apply non-conflicting business updates.
4. Client Conflict Protocol (RFC 7232 / 7807):
   - For user-facing conflicts requiring manual merge, return HTTP 412 Precondition Failed or HTTP 409 Conflict with the latest server state for three-way merging.

### PHASE 3: TEST
Generate an automated concurrency and conflict resolution test suite:
1. Concurrent Write Conflict Assertion Test: Load an entity at `version: 1`; simulate two simultaneous update attempts with `version: 1`; assert that exactly 1 update succeeds (bumping to `version: 2`) and the 2nd update throws an optimistic lock conflict.
2. Automated Retry Resilience Benchmark: Fire 10 concurrent non-conflicting increment operations against a versioned entity with the retry interceptor active; assert that all 10 operations complete successfully with final `version: 11`.
3. ETag / HTTP Precondition Test: Send a `PATCH` request with a stale `If-Match: "v1"` header to an entity currently at `v2`; assert the API returns HTTP 412 Precondition Failed without touching the database.
4. Write-Contention Failure Threshold Test: Simulate severe write contention (100 parallel writes to a single record); assert that once max retries are exhausted, the system sheds load with clean 409 Conflict responses without database pool exhaustion.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.