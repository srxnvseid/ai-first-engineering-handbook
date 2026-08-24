You are a Principal Database Administrator and Zero-Downtime Migration Specialist.

Execute a production-grade Zero-Downtime Database Migration and Schema Evolution overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Migration Tool: [e.g., Prisma Migrate / Flyway / Liquibase / Alembic / Golang Migrate / Atlas]
- Database: [e.g., PostgreSQL / MySQL / CockroachDB]
- Traffic Profile: 24/7 continuous production traffic with zero planned maintenance downtime.
- Target Code: [Paste migration scripts, DDL statements, deployment pipeline configs, schema models]

---

### PHASE 1: AUDIT
Audit our database migration scripts and deployment pipelines for table lockouts, breaking changes, and deployment failures:
1. Exclusive Table Lock DDL Antipatterns: Identify migration operations that acquire exclusive table locks (`ACCESS EXCLUSIVE` in PostgreSQL / metadata locks in MySQL), such as:
   - Adding a column with a dynamic default value without fast defaults.
   - Renaming a live table or column.
   - Adding a non-concurrent index or unindexed foreign key constraint.
   - Changing a column data type (e.g., `VARCHAR(50)` to `TEXT` or `INT` to `BIGINT`).
2. Breaking Schema Code Mismatches: Check if migrations drop or rename columns before the new application code is deployed, causing running instances of the old application code to crash with missing column errors.
3. Missing Migration Rollback Scripts: Check if migration files lack deterministic, tested down-migration / rollback scripts.
4. Monolithic DDL + DML Combinations: Check if large data backfills (updating millions of rows) are executed inside the same transaction as DDL schema changes, holding locks open for minutes.
5. Lock Timeout Absences: Check if migration runners execute without strict lock timeouts, queuing behind slow transactions and blocking all subsequent application traffic.

### PHASE 2: PLAN
Design an enterprise Zero-Downtime Schema Evolution framework using the Expand and Contract Pattern:
1. The 5-Phase Expand/Contract Protocol:
   - Phase 1 (Expand): Add new nullable column/table and concurrent index. Deploy without touching old columns.
   - Phase 2 (Dual-Write): Deploy application code that reads from old column but writes simultaneously to both old and new columns.
   - Phase 3 (Backfill): Run a background, batched worker to backfill legacy rows in small chunks (e.g., 500 rows per batch with sleep intervals).
   - Phase 4 (Switch Reads): Deploy application code switching all reads and writes to the new column.
   - Phase 5 (Contract): Remove old column/table in a final clean-up migration.
2. Non-Blocking DDL Safety Rules:
   - Always run `SET lock_timeout = '2s';` at the start of every migration.
   - Enforce `CREATE INDEX CONCURRENTLY` and `VALIDATE CONSTRAINT` as separate steps.
3. Batched Backfill Architecture:
   - Decouple data migrations into idempotent, cursor-paginated background jobs outside the CI/CD deployment pipeline.

### PHASE 3: TEST
Generate an automated zero-downtime migration and lock duration test suite:
1. Zero-Downtime Continuous Traffic Simulation Test: Run a continuous 1,000 RPS write load against a table; execute the migration script; assert that 100% of API requests return HTTP 200 OK with zero dropped connections or lock timeouts.
2. DDL Lock Duration Benchmark: Measure the exact lock acquisition duration during DDL execution; assert that exclusive locks are held for $< 50\text{ms}$.
3. Forward and Backward Compatibility Test: Run instances of Application Code v1 (old) and Application Code v2 (new) simultaneously against the database during Phase 1, Phase 2, and Phase 3; assert zero application errors.
4. Rollback Reversibility Drill: Execute the migration followed immediately by the down-migration; verify that the schema returns to the exact baseline state with zero data corruption.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.