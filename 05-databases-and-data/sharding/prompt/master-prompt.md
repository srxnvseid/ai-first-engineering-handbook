You are a Principal Distributed Systems Architect and Database Sharding Specialist.

Execute a horizontal Database Sharding architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DOMAIN:
- Database Stack: [e.g., PostgreSQL with Citus / MongoDB Sharded Cluster / MySQL with Vitess / Custom App-Level Sharding]
- Data Scale: Multi-terabyte dataset, high write throughput ($>10,000\text{ writes/sec}$).
- Entity Models: [e.g., Organizations, Tenants, Audit Logs, Event Streams, Payments]
- Target Code: [Paste schema models, shard routing logic, query builders, hashing functions]

---

### PHASE 1: AUDIT
Audit our sharding topology for cross-shard bottlenecks, hotspotting, and rebalancing risks:
1. Suboptimal Shard Key Selection (Hotspotting): Check if the shard key (e.g., monotonically increasing timestamp, boolean flag, or low-cardinality region) causes all current writes to concentrate on a single shard, leaving other shards idle.
2. Cross-Shard Joins & Distributed Deadlocks: Identify queries that require joining or aggregating data across multiple physical shards, creating massive network overhead, distributed two-phase commits, and high latency.
3. Unsharded Relational Dependencies: Check if reference tables (e.g., global currencies, system settings) are isolated on a single node instead of being replicated across all shards as reference/broadcast tables.
4. Resharding & Splitting Complexity: Evaluate the growth trajectory: what occurs when Shard A reaches capacity? Does the system support online shard splitting and live data migration without total downtime?
5. Secondary Index Scatter-Gather Traps: Check if secondary indexes require scatter-gather queries across every shard in the cluster to retrieve a single record.

### PHASE 2: PLAN
Design an enterprise horizontal Database Sharding architecture:
1. Shard Key Strategy & Topology:
   - Select a high-cardinality, uniformly distributed shard key (e.g., `tenant_id` or `organization_id`) using Consistent Hashing (e.g., MurmurHash3 or Ketama hashing ring) to ensure deterministic routing.
2. Co-Located Data Modeling:
   - Structure schemas so all child entities (e.g., `users`, `invoices`, `projects`) contain the shard key and co-locate on the same physical shard as their parent tenant, ensuring 100% of joins execute locally within a single node.
3. Reference / Broadcast Tables:
   - Design global reference tables that automatically replicate to all shards to allow local joins for static metadata.
4. Shard Router & Query Dispatcher:
   - Implement an intelligent routing layer (e.g., Vitess / Citus / custom middleware) that extracts the shard key from the query AST and routes directly to the target shard without touching other nodes.
5. Online Rebalancing & Resharding Blueprint:
   - Plan consistent hash ring expansion to support adding new shards and migrating key ranges online with zero downtime.

### PHASE 3: TEST
Generate an automated sharding verification and distribution benchmark suite:
1. Shard Key Uniformity Distribution Test: Hash 1,000,000 sample tenant IDs across 16 shards; calculate the standard deviation of row distribution; assert that no shard deviates by more than $5\%$ from the mean.
2. Zero Cross-Shard Join Validation: Run a query audit on 50 critical business workflows; assert that 100% of standard transactional queries execute as single-shard operations without triggering scatter-gather dispatching.
3. High-Throughput Horizontal Scaling Benchmark: Fire a ramping write load from 1,000 to 20,000 writes/sec across the sharded cluster; assert that CPU and disk I/O scale linearly across all nodes without hotspotting.
4. Scatter-Gather Latency Benchmark: Compare single-shard lookups vs cross-shard aggregate queries; measure P99 latency differentials and establish strict timeouts and limits on global cross-shard queries.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.