# 💾 Domain 05: Databases & Data

> **The architectural discipline of data persistence, query performance, storage engine optimization, transaction isolation, distributed consistency, and zero-downtime schema evolution.**

---

## 📑 Table of Contents

| Concept | Architectural Role | Prompt Blueprint |
| --- | --- | --- |
| **[Database Indexing](https://www.google.com/search?q=./database-indexing/)** | Access path optimization, composite B-Tree design, and covering index strategies | [`prompt/master-prompt.md`](https://www.google.com/search?q=./database-indexing/prompt/master-prompt.md) |
| **[Query Optimization](https://www.google.com/search?q=./query-optimization/)** | Execution plan inspection (`EXPLAIN ANALYZE`), $N+1$ query elimination, and keyset pagination | [`prompt/master-prompt.md`](https://www.google.com/search?q=./query-optimization/prompt/master-prompt.md) |
| **[Connection Pooling](https://www.google.com/search?q=./connection-pooling/)** | Connection lifecycle governance, proxy multiplexing (PgBouncer), and resource exhaustion defense | [`prompt/master-prompt.md`](https://www.google.com/search?q=./connection-pooling/prompt/master-prompt.md) |
| **[Read Replicas](https://www.google.com/search?q=./read-replicas/)** | Read/write traffic segregation, asynchronous replication lag management, and Read-Your-Own-Writes pinning | [`prompt/master-prompt.md`](https://www.google.com/search?q=./read-replicas/prompt/master-prompt.md) |
| **[Sharding](https://www.google.com/search?q=./sharding/)** | Multi-node horizontal data partitioning, shard key selection, and cross-shard query mitigation | [`prompt/master-prompt.md`](https://www.google.com/search?q=./sharding/prompt/master-prompt.md) |
| **[Partitioning](https://www.google.com/search?q=./partitioning/)** | Single-node horizontal table slicing (Range, List, Hash) and partition pruning | [`prompt/master-prompt.md`](https://www.google.com/search?q=./partitioning/prompt/master-prompt.md) |
| **[Replication](https://www.google.com/search?q=./replication/)** | Synchronous vs. asynchronous write propagation, multi-AZ high availability, and failover topologies | [`prompt/master-prompt.md`](https://www.google.com/search?q=./replication/prompt/master-prompt.md) |
| **[CAP Theorem](https://www.google.com/search?q=./cap-theorem/)** | Distributed storage trade-off analysis between Consistency, Availability, and Partition Tolerance | [`prompt/master-prompt.md`](https://www.google.com/search?q=./cap-theorem/prompt/master-prompt.md) |
| **[Eventual Consistency](https://www.google.com/search?q=./eventual-consistency/)** | Non-blocking asynchronous state convergence, Conflict-Free Replicated Data Types (CRDTs), and monotonic read guarantees | [`prompt/master-prompt.md`](https://www.google.com/search?q=./eventual-consistency/prompt/master-prompt.md) |
| **[Database Migrations](https://www.google.com/search?q=./database-migrations/)** | Expand-and-Contract patterns, non-blocking DDL locks, and zero-downtime rollout pipelines | [`prompt/master-prompt.md`](https://www.google.com/search?q=./database-migrations/prompt/master-prompt.md) |
| **[Schema Versioning](https://www.google.com/search?q=./schema-versioning/)** | Evolutionary database schema design, forward/backward compatibility, and migration rollback protocols | [`prompt/master-prompt.md`](https://www.google.com/search?q=./schema-versioning/prompt/master-prompt.md) |

---

## 🔍 Domain Overview

In modern distributed architectures, compute instances are stateless and ephemeral, but **data is stateful, heavy, and persistent**. The database is almost always the ultimate bottleneck and the single point of failure in software systems. While application servers can scale out in seconds, databases require careful connection governance, query tuning, and architectural planning to scale without corrupting state or degrading latency.

This domain establishes the foundational database engineering patterns required to:

1. **Optimize Access Paths:** Designing composite indexes using the Leftmost Prefix Rule and tuning execution plans to replace full sequential table scans with index lookups.
2. **Govern Connection Resources:** Multiplexing thousands of application connections across bounded physical connection pools (e.g., PgBouncer, RDS Proxy) to prevent backend process crashes.
3. **Scale Read & Write Capacity:** Distributing read loads across streaming read replicas with replication-lag safeguards, and scaling write capacity via table partitioning and distributed sharding.
4. **Enforce Transaction Isolation & Consistency:** Navigating ACID isolation levels (Read Committed, Repeatable Read, Serializable) and distributed CAP theorem trade-offs without creating write contention.
5. **Evolve Schemas Without Outages:** Executing non-blocking DDL migrations on multi-gigabyte tables using the Expand-and-Contract protocol without locking active tables.

---

## ⚖️ Why Databases & Data Engineering Is Critical

A query that runs in 2ms during local development on 50 records can take 35 seconds in production against 50 million records. Without explicit data architecture constraints, software systems fail in predictable ways:

* **The $N+1$ Query Disaster:** An ORM query fetches 100 user records and then executes 100 subsequent queries in a loop to fetch each user's profile, saturating connection pools and spiking database CPU to 100%.
* **The Deep `OFFSET` Pagination Trap:** Querying `LIMIT 20 OFFSET 1000000` forces the database storage engine to read, sort, and discard one million rows from disk before returning the target 20 items, causing massive disk I/O saturation.
* **Replication Lag & Phantom State Inconsistency:** When a user creates a post and is immediately redirected to view it, the read request routes to a read replica that is 300ms behind the primary database. The user sees a "Post Not Found" error and repeatedly clicks submit, generating duplicate records.
* **Migration Table Lock Outages:** Running a naive `ALTER TABLE users ADD COLUMN bio VARCHAR(255) DEFAULT 'none'` on a high-traffic table requests an exclusive `ACCESS EXCLUSIVE` lock. All incoming read and write transactions queue behind the migration lock, exhausting pool connections and crashing the API within seconds.

---

## 💥 Real-World Case Studies & Production Outages

### 1. The Naive Migration Exclusive Table-Lock Outage

* **Failure Scenario:** A fintech service deployed a routine schema migration to add a non-null column with a dynamic default value to an active `transactions` table containing 40 million rows.
* **Root Cause:** The ORM migration tool executed a synchronous `ALTER TABLE` statement without specifying a `lock_timeout`. The DDL statement attempted to acquire an `ACCESS EXCLUSIVE` table lock, blocking behind a long-running reporting query.
* **Impact:** All subsequent incoming read and write queries queued behind the blocked migration statement. Within 8 seconds, the application's connection pool of 200 connections was completely exhausted, resulting in HTTP 500 errors across all services for 22 minutes.
* **Systemic Fix:** Adopted the **Expand-and-Contract Migration Pattern**: migrations are executed in backwards-compatible phases (adding nullable columns first, populating data in batches, and applying constraints asynchronously) with a strict `SET lock_timeout = '2s'` on all DDL operations.

---

### 2. The Deep `OFFSET` Scraping I/O Meltdown

* **Failure Scenario:** An enterprise SaaS platform noticed its primary PostgreSQL database CPU spike to 100% every night at 02:00 AM, causing severe latency spikes for live users.
* **Root Cause:** A third-party customer configured an automated ETL sync script that paginated through an entire 80-million-row audit log table using standard integer offsets: `SELECT * FROM audit_logs ORDER BY created_at LIMIT 100 OFFSET 75000000`.
* **Impact:** Each single page request took over 45 seconds to scan 75 million table entries from disk cache, evicting active application cache pages from database RAM and degrading API response times from 40ms to 8,500ms platform-wide.
* **Systemic Fix:** Banned offset-based pagination on large datasets and implemented **Keyset (Cursor-based) Pagination**: queries fetch the next set of rows based on the last seen primary key and timestamp (`WHERE (created_at, id) < (last_created_at, last_id) ORDER BY created_at DESC, id DESC LIMIT 100`), executing against an index in constant $O(1)$ time regardless of depth.

---

### 3. The Unindexed Foreign Key Delete Cascade Blackout

* **Failure Scenario:** A social platform initiated a background worker job to delete deactivated user accounts and their associated comments.
* **Root Cause:** The `comments` table contained a foreign key column `user_id` referencing `users(id)` with `ON DELETE CASCADE`, but the `user_id` column lacked a dedicated database index.
* **Impact:** Deleting a single user triggered PostgreSQL to execute a full sequential table scan across 120 million rows in the `comments` table to identify matching comments, placing shared read locks on the entire table and freezing all comment posting functionality for 3 hours.
* **Systemic Fix:** Added composite B-Tree indexes on all foreign key columns across relational tables and replaced cascading database-level deletions with asynchronous soft-deletes (`deleted_at IS NOT NULL`) processed in throttled background micro-batches.

---

## 🛠️ Navigating This Domain

Every sub-concept inside this directory contains:

1. **A Technical Deep-Dive (`README.md`):** Concrete explanations of storage engines (LSM-trees vs. B+Trees), execution plan analysis, index layout optimization, and transaction isolation level guarantees.
2. **A Production Master Prompt (`prompt/master-prompt.md`):** A standardized 3-stage prompt (**Audit ➔ Plan ➔ Test**) to analyze slow queries, evaluate missing index paths, eliminate connection leaks, and generate zero-downtime migration scripts using AI coding assistants.