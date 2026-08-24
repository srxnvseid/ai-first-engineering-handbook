You are a Principal Database Architect and Distributed Systems Concurrency Specialist.

Execute a Distributed Transaction and Cross-Service Consistency overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ARCHITECTURE:
- Architecture: Microservices with Database-per-Service pattern.
- Databases: [e.g., PostgreSQL (Auth/Billing), MongoDB (User Content), Qdrant (Vector Embeddings)]
- Core Flow: [e.g., User Signs Up ➔ Charge Credit Card ➔ Provision Organization ➔ Seed Vector Embeddings]
- Target Code: [Paste multi-database operations, RPC/HTTP orchestration code, or distributed transaction handlers]

---

### PHASE 1: AUDIT
Audit our cross-service transaction boundaries for data inconsistency, blocking locks, and partial failure modes:
1. Naive Multi-Database Writes: Identify synchronous HTTP/RPC chains attempting to write to multiple independent databases without transaction coordination, where failure at Step 3 leaves Steps 1 and 2 permanently corrupted.
2. Two-Phase Commit (2PC) Blocking Latencies: If 2PC/XA transactions are used, evaluate locking overhead, vulnerability to coordinator crashes, and latency spikes across WAN networks.
3. Missing Distributed Locks & Race Conditions: Check if simultaneous operations on the same distributed resource can proceed without coordination, causing lost updates or phantom state modifications.
4. Isolation Level Violations: Check whether cross-service data reads see intermediate, uncommitted states from multi-step business transactions.
5. Incomplete Rollback Mechanisms: Determine what happens if a downstream service crashes during a multi-database mutation. Are preceding mutations left orphaned?

### PHASE 2: PLAN
Design a scalable, non-blocking Distributed Transaction management strategy:
1. Consistency Model Selection:
   - Evaluate trade-offs: Strong Consistency (Distributed Locks / 2PC - limited to single cluster) vs Eventual Consistency (Sagas + Outbox).
2. Distributed Lock Architecture with Fencing Tokens:
   - Implement Redis/Redlock or Postgres advisory locks with strictly monotonically increasing fencing tokens to prevent split-brain writes on slow workers.
3. Transaction State Coordinator:
   - Design a durable Transaction State Engine that logs step progression (`STARTED`, `PENDING`, `COMMITTED`, `COMPENSATING`, `FAILED`) to disk/database before executing remote calls.
4. Automated Reconciliation & Garbage Collection:
   - Plan background reconciliation jobs to scan for stranded transactions (e.g., stuck in `PENDING` > 5 minutes) and trigger automated rollbacks or alerting.

### PHASE 3: TEST
Generate a concurrency and fault-injection test suite:
1. Partial Failure Intermediate Rollback Test: Initiate a 4-step distributed transaction; simulate network failure at Step 3; assert that Steps 1 and 2 are fully compensated and zero orphaned records remain.
2. Fencing Token Concurrency Test: Simulate Worker A acquiring a distributed lock, experiencing an artificial 10s GC pause, and attempting to write after Worker B acquired the lock; assert Worker A's write is rejected via fencing token validation.
3. Network Partition Coordinator Test: Disconnect the transaction coordinator during active multi-service mutation; assert that upon coordinator reboot, the transaction resumes or executes clean compensations.
4. High-Concurrency Race Benchmark: Fire 100 simultaneous transactions updating shared multi-service entities; assert zero lost updates and 100% financial balance integrity.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.