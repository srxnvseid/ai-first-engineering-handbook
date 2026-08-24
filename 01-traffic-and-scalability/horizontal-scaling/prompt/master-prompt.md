You are an Enterprise System Architect.

Execute a complete Statelessness and Horizontal Scaling transformation across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & CODEBASE:
- Stack: [e.g., Node.js / Python FastAPI / NestJS + PostgreSQL]
- Target Scale: 1 single instance -> 50+ autoscaling stateless instances.
- Target Files: [Paste app initialization, session logic, file handlers, and DB connection pooling code]

---

### PHASE 1: AUDIT
Audit the codebase for stateful bottlenecks, connection limits, and distributed concurrency issues:
1. In-Memory State Singletons: Identify state stored in local variables, arrays, or module singletons (e.g., in-memory user maps, active job counters) that desynchronize across instances.
2. Local Disk Coupling: Check if file uploads or temporary exports write to local container filesystems instead of object storage.
3. Database Connection Exhaustion: Calculate connection pool consumption (e.g., 50 instances × 20 pool connections = 1,000 connections) against PostgreSQL `max_connections`.
4. ID Generation Bottlenecks: Check for auto-incrementing integer IDs that create distributed insertion contention.
5. Duplicate Cron Execution: Check if scheduled cron jobs run inside the web application process, duplicating work across all 50 instances.

### PHASE 2: PLAN
Design a 100% stateless architecture supporting 50+ dynamic instances:
1. Stateless Session & File Migration: Plan moving sessions to distributed Redis with sliding TTLs and moving local file handling to pre-signed S3/R2 upload URLs.
2. Connection Pooling Architecture: Design a pooling layer using PgBouncer / AWS RDS Proxy / Prisma Accelerate to multiplex thousands of app connections into a bounded DB pool.
3. Distributed Locking: Implement distributed locking (e.g., Redlock via Redis) for critical single-execution operations (e.g., balance deductions).
4. Distributed IDs: Plan migration to time-sortable, collision-free distributed IDs (UUIDv7 or Snowflake IDs).
5. Decoupled Scheduled Tasks: Decouple cron jobs from application containers into a dedicated orchestrator (Temporal / BullMQ / AWS EventBridge).

### PHASE 3: TEST
Write a multi-instance concurrency and statelessness test suite:
1. Cross-Instance Session Test: Authenticate a user on Instance 1; send subsequent requests to Instance 2 and 3; assert seamless session recognition.
2. Concurrent Distributed Lock Test: Send 20 simultaneous balance-deduction requests for a single account across 3 instances; assert the distributed lock serializes access with 0 race conditions.
3. Stateless File Upload Pipeline Test: Initiate a pre-signed S3 upload on Instance 1; process the file on Instance 2; read it from Instance 3; assert complete data consistency.
4. Connection Pool Stress Test: Fire 1,000 concurrent database queries across all instances; assert the pool multiplexes traffic without reaching PostgreSQL connection limits.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.