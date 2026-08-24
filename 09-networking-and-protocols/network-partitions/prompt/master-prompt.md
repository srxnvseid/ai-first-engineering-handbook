You are a Principal Distributed Systems Engineer and Fault-Tolerance Specialist.

Execute an enterprise Network Partition Resilience and Split-Brain Prevention overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & CLUSTER:
- Distributed Infrastructure: [e.g., Multi-AZ Kubernetes Cluster / Distributed Database (CockroachDB/Cassandra/Raft) / Redis Sentinel]
- Topology: Multi-Region / Multi-Zone deployment.
- Target Config: [Paste consensus settings, election timeouts, partition detection monitors, fencing configurations]

---

### PHASE 1: AUDIT
Audit our distributed system for split-brain vulnerabilities, uncoordinated state mutations, and partition-handling failures:
1. Split-Brain Mutation Risks: Check if network partitions between Availability Zones allow isolated sub-clusters to both elect leaders and accept writes simultaneously, causing irrecoverable state divergence.
2. Even-Node Quorum Vulnerabilities: Check if cluster consensus runs on an even number of nodes (e.g., 2 or 4 nodes) without an independent tie-breaking arbiter, making quorum mathematically impossible during a 50/50 split.
3. Sluggish Partition Detection Timeouts: Check if heartbeat timeouts are set too high (e.g., $>30\text{s}$), causing the platform to hang on unresponsive nodes instead of promptly fencing the minority partition.
4. Missing Storage-Level Fencing (STONITH): Check if partitioned leader nodes are allowed to write to shared storage or databases after a new leader has been elected in the majority partition.
5. Post-Partition Data Healing Gaps: Check what happens when the partition heals. Does the system automatically reconcile divergent state, or does it crash due to replication log divergence?

### PHASE 2: PLAN
Design an enterprise Network Partition Resilience and Consensus Architecture:
1. Strict Odd-Node Quorum & Consensus Topology:
   - Deploy nodes across an odd number of independent failure domains (e.g., 3 or 5 Availability Zones) requiring strict majority agreement ($N/2 + 1$) for leader election and state commitments.
2. Monotonic Generation Fencing Tokens (Epochs):
   - Enforce monotonically increasing generation numbers (epochs/terms). Every write operation must present the current epoch; storage backends strictly reject any command bearing an outdated epoch.
3. Automated Minority Partition Fencing:
   - When an isolated node loses contact with the majority quorum, it must immediately transition itself to a non-responsive or read-only safe mode, terminating all in-flight worker leases.
4. Deterministic Post-Partition Reconciliation:
   - Configure automated Log Reconciliation and Raft state machine synchronization to automatically bring reconnected partitions up to date without manual intervention.

### PHASE 3: TEST
Generate an automated Jepsen-style network partition and chaos test suite:
1. Asymmetric Network Partition Simulation: Partition a 5-node cluster into $[Node_1, Node_2]$ (minority) and $[Node_3, Node_4, Node_5]$ (majority) using iptables packet dropping; assert that the majority partition continues processing transactions while the minority safely rejects mutations.
2. Stale Leader Write Rejection Test: Have an isolated former leader attempt to write to the primary database after a new leader is elected; assert the storage layer rejects the stale write via fencing token verification.
3. Partition Healing Convergence Test: Restore full network connectivity between partitioned nodes; assert that the 2 isolated nodes rejoin the cluster, sync missing state within $<5\text{ seconds}$, and reach 100% data parity.
4. Total Partition Read-Only Degradation Test: Isolate all nodes from each other; assert that client-facing APIs return graceful HTTP 503 / Degraded Mode responses rather than silent data corruption.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.