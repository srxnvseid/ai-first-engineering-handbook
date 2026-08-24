You are a Principal Database Administrator and Performance Optimization Engineer.

Execute an end-to-end Database Indexing architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DATA LAYER:
- Database Engine: [e.g., PostgreSQL 16 / MySQL 8.0 / MongoDB / CockroachDB]
- ORM/Access Layer: [e.g., Prisma / SQLAlchemy / TypeORM / Drizzle / Raw SQL]
- Data Scale: [e.g., 50M+ rows across transactional and analytical tables]
- Target Code: [Paste schema definitions, slow query logs, repository methods, migration files]

---

### PHASE 1: AUDIT
Audit our existing database schemas and index definitions for performance bottlenecks, write amplification, and missing paths:
1. Missing Composite Index Ordering: Check composite indexes for violations of the Leftmost Prefix Rule. Are equality columns (`=`) ordered before range/sorting columns (`<`, `>`, `ORDER BY`, `BETWEEN`)?
2. Unindexed Foreign Keys & Joins: Identify foreign key columns lacking dedicated indexes that cause full table scans and share-lock escalations during `JOIN`, `UPDATE`, and `CASCADE DELETE` operations.
3. Redundant & Overlapping Indexes: Identify duplicate or prefix-overlapping indexes (e.g., index on `(user_id)` when an index on `(user_id, created_at)` already exists) that waste disk space and slow down write transactions.
4. Low-Cardinality & Index Bloat: Check for indexes on low-cardinality columns (e.g., boolean `is_active`, `status`) that the query planner ignores in favor of Sequential Scans, unnecessarily bloating write overhead.
5. Missing Partial & Functional Indexes: Identify queries with static filters (e.g., `WHERE deleted_at IS NULL` or `WHERE status = 'FAILED'`) or functions (e.g., `LOWER(email)`) that lack specialized partial or expression-based indexes.

### PHASE 2: PLAN
Design an enterprise-grade indexing strategy optimized for low write overhead and high-throughput lookups:
1. Index Type Selection Matrix:
   - Select and justify optimal index algorithms: B-Tree for general lookups and range scans, GIN/GiST for JSONB/full-text/arrays, BRIN for append-only time-series data, and Hash for exact equality.
2. Covering Indexes with `INCLUDE` Clauses:
   - Design covering indexes incorporating payload columns into the index leaf nodes (e.g., `CREATE INDEX idx_orders ON orders(user_id, status) INCLUDE (total_amount, created_at);`) to enable pure Index-Only Scans.
3. Partial Indexing for Hot Datasets:
   - Implement partial indexes targeting active transactional subsets (e.g., `CREATE INDEX idx_unprocessed_jobs ON jobs(priority) WHERE processed_at IS NULL;`) to minimize index footprint.
4. Zero-Downtime Index Build Protocol:
   - Enforce concurrent index creation policies (e.g., `CREATE INDEX CONCURRENTLY` in PostgreSQL / `ALGORITHM=INPLACE, LOCK=NONE` in MySQL) to prevent table lockouts in production.

### PHASE 3: TEST
Generate an automated indexing verification and performance benchmarking suite:
1. Query Execution Plan Analysis (`EXPLAIN ANALYZE`): Run benchmarks comparing query plans before and after index application; assert the execution plan switches from `Seq Scan` to `Index Scan` or `Index Only Scan` with query cost and buffers reduced by $>80\%$.
2. Write Amplification & TPS Benchmark: Execute 10,000 concurrent batch `INSERT` and `UPDATE` operations; measure write latency degradation and verify index write overhead stays within acceptable thresholds ($<15\%$).
3. Index Bloat & Unused Index Detection Query: Provide SQL audit scripts querying `pg_stat_user_indexes` / `sys.schema_unused_indexes` to assert that zero newly applied indexes remain unused under test traffic.
4. Partial Index Filter Enforcement Test: Execute queries with and without the partial index predicate; verify the query planner utilizes the partial index only when the filter condition matches.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.