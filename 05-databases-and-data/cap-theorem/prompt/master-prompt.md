You are a Principal Distributed Systems Architect and Consensus Theory Specialist.

Execute a CAP Theorem Alignment and Network Partition Trade-Off analysis and architecture redesign across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & SYSTEM:
- Distributed Stack: [e.g., CockroachDB / Cassandra / DynamoDB / PostgreSQL + Redis / Elasticsearch]
- Subsystems: [e.g., Financial Ledger, User Session Store, Real-Time Messaging, Product Catalog, AI Memory Cache]
- Network Environment: Multi-region / Multi-AZ distributed deployment.
- Target Code: [Paste distributed database configs, consistency level settings, quorum definitions]

---

### PHASE 1: AUDIT
Audit our distributed system for unacknowledged CAP trade-offs, false consistency assumptions, and partition failure vulnerabilities:
1. Flawed "CA" System Assumptions: Identify components assuming simultaneous strict consistency and 100% availability during network partitions (a mathematical impossibility under network failure).
2. Misaligned Subsystem Classifications:
   - Financial / Inventory Subsystems: Are they mistakenly configured as AP (Available/Partition-Tolerant), risking double-spending, negative balances, and data divergence during network splits?
   - Social / Cache / Telemetry Subsystems: Are they mistakenly configured as CP (Consistent/Partition-Tolerant), causing total platform outages when non-critical metadata becomes unreachable?
3. Unhandled Split-Brain Partitions: Check what occurs when a network partition isolates Node A/B from Node C/D/E. Do both sides continue accepting writes, resulting in permanent data divergence?
4. Incomplete Quorum Math: Check read and write quorum formulas ($R + W > N$). Are systems running on weak quorums that allow stale reads or phantom updates during network partitions?
5. Invisible Partition Timeouts: Check if client requests hang indefinitely when network links between nodes fail due to missing partition-detection timeouts.

### PHASE 2: PLAN
Design an explicit, subsystem-specific CAP Architecture aligning business requirements with distributed trade-offs:
1. Subsystem-Level CAP Partitioning Matrix:
   - Core Financial / Auth (CP): Enforce strict serializability and strong quorum ($W = \text{majority}, R = \text{majority}$). If a partition occurs, reject writes on the minority partition to preserve data correctness.
   - Product Catalog / Content / Feeds (AP): Enforce high availability with eventual consistency, tunable read quorums ($R=1, W=1$), and optimistic local updates.
2. Quorum Calculation & Consensus Configuration:
   - Specify node counts and exact quorum equations ($N=3, W=2, R=2$ or $N=5, W=3, R=3$) across availability zones.
3. Graceful Minority Partition Degradation:
   - Design client and gateway error policies: when a minority partition detects loss of quorum, immediately degrade the UI to Read-Only mode with explicit user warnings rather than returning generic system crashes.
4. Split-Brain Auto-Fencing:
   - Enforce epoch-based leader leases and generation numbers to automatically fence off isolated nodes from processing writes.

### PHASE 3: TEST
Generate a Jepsen-style network partition and consistency test suite:
1. Majority vs Minority Network Partition Drill: Artificially partition a 5-node cluster into $[Node_1, Node_2]$ and $[Node_3, Node_4, Node_5]$; assert that the majority partition ($3$ nodes) continues processing transactions while the minority partition ($2$ nodes) safely rejects writes with clean 503/Degraded status.
2. Strong Consistency Linearizability Test: Run continuous concurrent increments across all nodes during an active network partition; assert that once the partition heals, zero lost increments occur and the total sum matches expected values.
3. AP Mode High Availability Verification: Isolate an AP subsystem node; fire read and write traffic at the isolated node; assert it returns HTTP 200 OK locally and synchronizes successfully when network connectivity restores.
4. Quorum Read-After-Write Consistency Benchmark: Under a simulated 10% packet drop network condition, verify that $R + W > N$ quorums guarantee that no client reads stale data.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.