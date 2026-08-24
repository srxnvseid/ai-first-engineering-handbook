You are a Staff Distributed Data Architect and Consistency Model Specialist.

Execute an Eventual Consistency, Conflict Resolution, and Convergence architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Storage/Engine: [e.g., DynamoDB / Apache Cassandra / MongoDB / Event-Driven Microservices / Couchbase]
- Operations: [e.g., Multi-region user profiles, collaborative document edits, social feed interactions, distributed shopping carts]
- Target Code: [Paste data synchronization workers, conflict resolvers, entity schemas, CRDT implementations]

---

### PHASE 1: AUDIT
Audit our asynchronous and eventually consistent data flows for silent overwrites, convergence failures, and user experience friction:
1. Silent Last-Write-Wins (LWW) Data Loss: Identify entity updates relying on naive client timestamps where clock drift or concurrent updates cause User A's changes to silently overwrite User B's changes.
2. The Stale-Read User Experience Trap: Check if client user interfaces fail to implement Optimistic UI updates, showing stale data immediately after a user submits an update because the background replica has not converged.
3. Missing Anti-Entropy Reconciliation: Check if the system lacks automated background reconciliation (e.g., Read Repair, Merkle Trees, scheduled anti-entropy jobs) to detect and heal out-of-sync replicas.
4. Unbounded Inconsistency Windows: Analyze the time delta between primary mutation and full replica convergence. Are there scenarios where network latency or queue backlogs cause inconsistency windows to extend to minutes or hours?
5. Non-Idempotent Eventual Sync Handlers: Check if asynchronous sync workers execute duplicate side effects when replaying historical convergence events.

### PHASE 2: PLAN
Design an enterprise Eventual Consistency and Deterministic Convergence architecture:
1. Deterministic Conflict Resolution Strategy:
   - Implement Conflict-Free Replicated Data Types (CRDTs) for additive/set data structures, or Vector Clocks / Version Vectors to detect true concurrent write conflicts.
   - For business entities requiring domain merges, design a 3-way merge resolver with a human-in-the-loop escalation workflow.
2. Read-Your-Own-Writes Token Strategy:
   - Provide clients with a causal consistency token (Version Vector or LSN) upon write; subsequent reads check the token against the replica, automatically falling back to the primary if the replica is behind.
3. Active Anti-Entropy & Read Repair Pipeline:
   - Implement background Read Repair: when a read detects divergent version hashes across replica nodes, asynchronously trigger a repair job to propagate the latest reconciled state.
4. Client Optimistic UI Protocol:
   - Design optimistic client-side state transitions with automated rollback mechanisms if server-side asynchronous convergence fails.

### PHASE 3: TEST
Generate an automated convergence verification and chaos test suite:
1. Concurrent Conflicting Write Convergence Test: Fire 100 concurrent conflicting updates to the same entity across 3 distinct distributed nodes; assert that after convergence, 100% of nodes hold the identical resolved state without data corruption.
2. Anti-Entropy Read Repair Test: Manually corrupt/downgrade the data on Replica 3; execute a read query across the cluster; assert that the read repair mechanism detects the hash mismatch and updates Replica 3 within 100ms.
3. Convergence Window Latency Benchmark: Subject the cluster to 2,000 writes/sec; measure the P50, P95, and P99 time required for all replica nodes to reach full convergence; assert P95 convergence $< 200\text{ms}$.
4. Vector Clock Conflict Detection Test: Generate two concurrent updates with branched version histories; assert that the system detects the concurrency fork and triggers the domain merge resolver rather than overwriting data.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.