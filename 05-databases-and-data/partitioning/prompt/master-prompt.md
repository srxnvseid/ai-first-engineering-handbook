You are a Staff Database Reliability Engineer and Storage Performance Specialist.

Execute a Table Partitioning (declarative table segmentation) overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & TABLE SCHEMAS:
- Database: [e.g., PostgreSQL Declarative Partitioning / MySQL Partitioning / TimescaleDB]
- High-Volume Tables: [e.g., `audit_logs`, `time_series_metrics`, `transaction_ledger`, `ai_agent_events`]
- Row Growth: [e.g., 100M+ rows per month, high append velocity]
- Target Code: [Paste schema DDLs, query patterns, maintenance cron scripts]

---

### PHASE 1: AUDIT
Audit our large table schemas for maintenance bloat, partition pruning failures, and unbounded growth:
1. Giant Monolithic Table Degradation: Identify monolithic tables exceeding 50GB/100M rows where maintenance operations (`VACUUM`, `ANALYZE`, `OPTIMIZE TABLE`, `REINDEX`) freeze resources and degrade overall database performance.
2. Partition Pruning Failures: Check if queries against partitioned tables omit the partition key in their `WHERE` predicates, forcing the database engine to scan every partition in the table (eliminating the benefits of partitioning).
3. Missing Automated Partition Creation: Check if partitions are created manually. Will the application crash when inserting records into a future timestamp range because the corresponding partition table does not exist?
4. Slow Data Archival / Deletion: Check if data retention policies use slow, locking `DELETE WHERE created_at < NOW() - INTERVAL '90 days'` operations that generate massive WAL bloat instead of instant, zero-cost partition drops (`DROP TABLE partition_name`).
5. Global Unique Constraint Violations: Check if required unique constraints (e.g., unique email or UUID) fail because declarative partitioning requires the partition key to be included in all unique indexes.

### PHASE 2: PLAN
Design a declarative, automated Table Partitioning architecture:
1. Partitioning Strategy Selection:
   - Select the optimal partitioning method:
     * Range Partitioning (by `created_at` timestamp): For time-series, logs, and append-only ledgers.
     * List Partitioning (by `region` or `status`): For state-based or geo-segmented data.
     * Hash Partitioning: For breaking high-write contention tables into uniform sub-tables.
2. Automated Partition Lifecycle Management:
   - Implement an automated partition manager (e.g., `pg_partman` in PostgreSQL or automated cron daemon) that pre-provisions future partitions 30 days in advance.
3. Fast Data Retention & Detach Strategy:
   - Plan instantaneous data retention via `ALTER TABLE ... DETACH PARTITION` followed by `DROP TABLE` or background archival to cold storage (e.g., Parquet in S3).
4. Composite Primary Keys & Constraint Compliance:
   - Refactor primary keys and unique indexes to include the partition key (e.g., `PRIMARY KEY (id, created_at)`).

### PHASE 3: TEST
Generate an automated partition validation and query pruning test suite:
1. Partition Pruning Verification (`EXPLAIN ANALYZE`): Execute queries filtering on the partition key; assert that the query planner scans exactly 1 sub-partition and excludes all others (`Partitions Scanned: 1/48`).
2. Automated Future Partition Provisioning Test: Fast-forward system time by 60 days; trigger the partition management daemon; assert that future partition tables are created with proper constraints and indexes.
3. Instant Data Purge Benchmark: Compare the execution time and WAL generation of `DROP TABLE <partition>` vs `DELETE FROM <table> WHERE created_at < ...` on 10,000,000 rows; assert the partition drop completes in $<100\text{ms}$ with zero WAL bloat.
4. Cross-Partition Insert Routing Test: Insert records spanning 12 distinct historical and future months; assert that the database engine routes each record to its appropriate physical partition table without error.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.