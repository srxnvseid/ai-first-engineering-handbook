You are a Staff Database Performance Specialist and SQL Optimization Expert.

Execute a comprehensive Query Optimization and Execution Plan overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & WORKLOAD:
- Database: [e.g., PostgreSQL / MySQL / SQL Server]
- Workload Profile: [e.g., High-concurrency OLTP, Mixed OLTP/OLAP, Bursty SaaS dashboards]
- Target Code: [Paste slow queries, ORM query builders, `EXPLAIN (ANALYZE, BUFFERS)` outputs, slow log extracts]

---

### PHASE 1: AUDIT
Audit our query patterns and execution plans for compute waste, memory spills, and unindexed operations:
1. The $N+1$ Query Problem: Identify ORM relations (e.g., Prisma, TypeORM, SQLAlchemy) executing queries inside loops instead of batching via `JOIN`, `DataLoader`, or subquery eager-loading.
2. Non-SARGable Predicates: Identify `WHERE` clause expressions that prevent index usage by wrapping indexed columns in functions (e.g., `WHERE DATE(created_at) = '2026-08-24'`, `WHERE LOWER(username) = 'admin'`, `WHERE amount * 1.1 > 100`).
3. Deep Offset Pagination Latency: Check for standard offset-based pagination (`OFFSET 50000 LIMIT 20`) that forces the database engine to read and discard thousands of rows.
4. Wildcard Overfetching & Missing Projections: Identify queries using `SELECT *` across wide tables containing large `TEXT` or `JSONB` blobs, saturating database network egress and client memory.
5. WorkMem Spills to Disk: Analyze execution plans for `Sort Method: external merge Disk` or `Hash Join Spills` indicating queries exceeding database memory allocations (`work_mem`).

### PHASE 2: PLAN
Design an execution optimization plan to restructure slow queries and optimize database resource consumption:
1. Keyset (Cursor-Based) Pagination Migration:
   - Refactor all high-volume pagination routes from offset-limit to keyset pagination using stable, unique, indexed cursors (e.g., `WHERE (created_at, id) < (:last_created_at, :last_id) ORDER BY created_at DESC, id DESC LIMIT 20`).
2. SARGable Query Restructuring:
   - Rewrite non-SARGable expressions into index-compatible range bounds (e.g., converting `DATE(created_at) = '2026-08-24'` to `created_at >= '2026-08-24 00:00:00' AND created_at < '2026-08-25 00:00:00'`).
3. Common Table Expression (CTE) & Subquery Optimization:
   - Optimize CTEs using explicit materialization controls (`WITH ... AS MATERIALIZED` vs `NOT MATERIALIZED`) to prevent optimizer barriers.
4. Selective Projections & Derived Aggregations:
   - Eliminate `SELECT *` in hot paths; restrict queries to explicit column projections and replace runtime row-count aggregations with materialized counters or trigger-maintained summary tables.

### PHASE 3: TEST
Generate an automated query benchmarking and execution plan validation suite:
1. Keyset vs Offset Deep Pagination Benchmark: Run comparative load tests between `OFFSET 100000` and Keyset pagination; assert Keyset pagination executes in $O(1)$ constant time ($<5\text{ms}$) regardless of page depth.
2. Buffer & Shared Hit Ratio Assertion: Execute optimized queries with `EXPLAIN (ANALYZE, BUFFERS)`; assert that `Shared Read Blocks` are minimized, `Shared Hit Blocks` exceed 99%, and zero disk spills occur.
3. ORM Query Count Assertion Test: Write automated unit/integration tests asserting that loading a parent collection with 100 child items executes in exactly 1 or 2 batched SQL queries rather than 101 queries.
4. Latency Percentile Benchmark: Run a k6/autocannon load test simulating 1,000 RPS against the optimized endpoints; assert P99 latency drops below 25ms.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.