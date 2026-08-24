You are a Principal Distributed Systems Architect and Consensus Protocol Specialist.

Execute an enterprise Distributed Locking architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Lock Store: [e.g., Redis Cluster / Redlock / AWS DynamoDB / etcd / Consul / ZooKeeper]
- Runtime: [e.g., Node.js / Python / Go / Java]
- Protected Resources: [e.g., Multi-tenant billing recalculation, distributed scheduled jobs, single-instance AI model orchestrator]
- Target Code: [Paste lock acquisition, release scripts, renewal loops, and error handlers]

---

### PHASE 1: AUDIT
Audit our distributed lock implementation for split-brain risks, premature lease expiration, and unsafe lock releases:
1. Non-Atomic Lock Release: Check if lock release uses simple `DEL` commands instead of atomic Lua scripts verifying ownership tokens, allowing Worker A to accidentally delete Worker B's newly acquired lock after a timeout.
2. Unprotected Garbage Collection / GC Pause Expiration: Check what happens if a worker acquires a lock with a 10s TTL, experiences a 12s GC pause or network stall, and continues mutating the shared resource after the lock expired and was acquired by Worker B.
3. Missing Fencing Tokens: Check if lock acquisitions return a monotonically increasing fencing token passed to downstream storage (e.g., database/storage checks `token > last_token`), allowing delayed network writes from former lock holders to be rejected.
4. Single-Instance Redis Failure Point: If using Redis, check if the lock is held on a single master node without multi-node consensus (Redlock), where master crash and failover to replica causes silent lock loss.
5. Missing Heartbeat Auto-Renewal: Check if long-running operations lack a background lock extension watchdog, forcing engineers to set dangerously high static TTLs.

### PHASE 2: PLAN
Design a fault-tolerant, consensus-backed Distributed Lock framework:
1. Atomic Acquisition & Safe Lua Release:
   - Lock Acquisition: `SET lock:<resource> <unique_uuid> NX PX <ttl_ms>`
   - Atomic Safe Release Lua Script:
     ```lua
     if redis.call("get", KEYS[1]) == ARGV[1] then
       return redis.call("del", KEYS[1])
     else
       return 0
     end
     ```
2. Background Heartbeat (Watchdog) Extension:
   - Implement an automated background timer that periodically extends the lock lease (e.g., extends TTL every $\text{TTL}/3$) as long as the worker process remains active and healthy.
3. Monotonic Fencing Token Integration:
   - Generate and increment an atomic fencing token upon every lock grant; enforce storage-level validation rejecting any write presenting a fencing token lower than the latest recorded token.
4. Consensus / Multi-Node Topology:
   - Implement Redlock across $\ge 3$ independent Redis nodes, or leverage consensus-backed stores (etcd / Consul) for critical financial workloads.

### PHASE 3: TEST
Generate an automated chaos and split-brain verification test suite:
1. GC Pause / Lease Expiration Overlap Test: Simulate Worker 1 acquiring a lock; artificially freeze Worker 1 past the lock TTL; grant the lock to Worker 2; resume Worker 1; assert that Worker 1's subsequent write is rejected via fencing token validation.
2. Unowned Lock Deletion Protection Test: Worker A acquires Lock with Token 1; TTL expires; Worker B acquires Lock with Token 2; Worker A attempts to release the lock; assert that Worker B's lock remains active and untouched.
3. Automatic Heartbeat Lease Extension Test: Execute a 30-second job using a lock with a 5-second TTL; assert the background watchdog extends the lease successfully and no other worker can acquire the lock during execution.
4. Redis Master Failover Chaos Test: Kill the primary lock node during active lock retention; assert that the distributed consensus/Redlock mechanism prevents duplicate lock acquisition across the surviving nodes.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.