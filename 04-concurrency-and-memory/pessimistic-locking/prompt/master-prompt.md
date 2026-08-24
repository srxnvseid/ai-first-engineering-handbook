You are a Principal Database Reliability Engineer and Transaction Isolation Specialist.

Execute a production-grade Pessimistic Locking architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & WORKLOAD:
- Database: [e.g., PostgreSQL / MySQL InnoDB / Oracle / SQL Server]
- High-Contention Workloads: [e.g., Flash-sale ticket booking, financial ledger balancing, finite inventory allocation]
- Target Code: [Paste database transactions, lock queries (`FOR UPDATE`), repository methods]

---

### PHASE 1: AUDIT
Audit our pessimistic locking implementation for connection pool starvation, lock escalation, and latency bottlenecks:
1. Over-Scoped Lock Duration: Check if database transactions acquire row locks (`SELECT ... FOR UPDATE`) and then execute slow external operations (third-party HTTP calls, email dispatch, complex hashing) while holding the lock open.
2. Unbounded Lock Queuing: Check if lock queries use standard blocking `FOR UPDATE` without timeouts, causing hundreds of concurrent transactions to queue up indefinitely and exhaust database connection pools.
3. Coarse-Grained / Table Lock Escalation: Check if queries lack indexed predicate filters, causing the database to escalate from row-level locks to full table scans/locks, freezing the entire table.
4. Missing `SKIP LOCKED` on Queue Workloads: In task processing or worker queue patterns, check if workers use standard `FOR UPDATE` instead of `FOR UPDATE SKIP LOCKED`, causing all workers to serialize behind the first locked record.
5. Excessive Lock Strength: Check if queries use exclusive locks (`FOR UPDATE`) where weaker, shared intention locks (`FOR SHARE` / `FOR KEY SHARE` / `FOR NO KEY UPDATE`) would prevent write locks while allowing non-conflicting updates.

### PHASE 2: PLAN
Design an enterprise Pessimistic Locking architecture optimized for minimal contention:
1. Granular Lock Strength Selection:
   - Select exact lock strength:
     - `FOR NO KEY UPDATE`: For row updates that do not modify unique/primary keys (allows concurrent foreign key checks).
     - `FOR UPDATE`: For mutations modifying key columns or strict exclusivity.
     - `FOR UPDATE SKIP LOCKED`: For highly parallel worker queue task claiming.
2. Fast-Fail & Non-Blocking Mechanics:
   - Enforce `FOR UPDATE NOWAIT` or `SET LOCAL lock_timeout = '1500ms'` to fail fast when a resource is locked by another transaction.
3. Transaction Scoping Rules:
   - Move all external I/O, validations, and hashing outside the transaction boundary; acquire the lock at the absolute latest point and commit immediately after mutation.
4. Lock-Wait Monitoring & Telemetry:
   - Configure telemetry alerting for lock wait times (`pg_stat_activity`, `sys.innodb_lock_waits`) when transactions wait $> 500\text{ms}$.

### PHASE 3: TEST
Generate an automated lock contention and performance test suite:
1. High-Contention Flash Sale Benchmark: Simulate 200 concurrent threads attempting to purchase from an inventory pool of 10 items using `SELECT ... FOR UPDATE`; assert that exactly 10 transactions succeed, 190 fail/abort cleanly, and total inventory never drops below 0.
2. `SKIP LOCKED` Worker Concurrency Benchmark: Launch 10 parallel queue workers processing 1,000 tasks using `FOR UPDATE SKIP LOCKED`; assert 100% linear worker utilization with zero worker lock waiting or duplicate task processing.
3. Lock Timeout Assertion Test: Hold a row lock in Transaction A; attempt to lock the same row in Transaction B with `NOWAIT`; assert Transaction B fails immediately with SQLState `55P03` (Lock Not Available) in $<5\text{ms}$.
4. Connection Pool Starvation Test: Run 500 concurrent locked transactions; assert database connection pool utilization remains within configured bounds and active query latency does not degrade unrelated read queries.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.