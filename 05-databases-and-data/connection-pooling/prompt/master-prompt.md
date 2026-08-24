You are a Principal Infrastructure Architect and Database Systems Engineer.

Execute a production-grade Connection Pooling and Resource Management overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Application Layer: [e.g., Serverless Next.js on Vercel / Kubernetes Pods / AWS Lambda / ECS]
- Database: [e.g., PostgreSQL on AWS RDS / Supabase / Azure Database / Self-hosted]
- Connection Manager: [e.g., PgBouncer / Prisma Accelerate / AWS RDS Proxy / HikariCP / SQLAlchemy Pool]
- Target Code: [Paste database connection configurations, client initialization modules, pool settings]

---

### PHASE 1: AUDIT
Audit our database connection topology for connection exhaustion, thread starvation, and misconfigured pool boundaries:
1. Serverless / Multi-Pod Connection Spikes: Check if autoscaling compute (e.g., 50 serverless instances each establishing 10-20 direct connections) exceeds database `max_connections`, triggering fatal `FATAL: remaining connection slots are reserved` errors.
2. Missing Idle & Session Timeouts: Check if application connection pools hold idle connections indefinitely without recycling (`idle_in_transaction_session_timeout`, `max_idle_time`), locking memory and backend worker processes.
3. Connection Acquisition Blocking: Identify application threads blocked waiting on saturated client-side pools due to undersized local pool limits during sudden traffic spikes.
4. Pooling Mode Incompatibilities: If using an external proxy (e.g., PgBouncer in Transaction Pooling mode), check if the application relies on session-level features (e.g., `LISTEN/NOTIFY`, prepared statements, temporary tables, `SET LOCAL`) that fail in non-session pooling modes.
5. Inefficient Pool Sizing: Evaluate pool size configurations against the PostgreSQL/Hikari formula:
   $$\text{Connections} = ((\text{CPU Cores} \times 2) + \text{Effective Spindle Count})$$

### PHASE 2: PLAN
Design a scalable, multi-tier Connection Pooling architecture:
1. Dedicated Connection Proxy Layer:
   - Deploy an intermediate, multiplexed connection pooling layer (e.g., PgBouncer / AWS RDS Proxy) sitting between the compute instances and the database.
   - Configure Transaction Pooling mode for stateless web requests to allow thousands of incoming application connections to multiplex over a small set of real DB connections (e.g., 30-50 physical connections).
2. Mathematical Pool Sizing Matrix:
   - Define exact client-side pool limits per replica (e.g., `max_connections: 5` per serverless container) and calibrate proxy-level global pool caps.
3. Timeout & Lifecycle Governance:
   - Enforce strict timeouts:
     * `connection_timeout`: 2000ms
     * `idle_timeout`: 10000ms
     * `idle_in_transaction_session_timeout`: 5000ms
     * `statement_timeout`: 15000ms
4. Prepared Statement Support:
   - Configure named prepared statement workarounds (e.g., PgBouncer protocol-level named prepared statement support or ORM-specific binary parameters).

### PHASE 3: TEST
Generate an automated connection saturation and resilience test suite:
1. High-Concurrency Connection Burst Test: Simulate 1,000 concurrent serverless client connections requesting data simultaneously; assert zero `too many connections` errors and 100% request success through the multiplexer.
2. Connection Leak Detection Test: Execute 500 failed, aborted, and timed-out transactions; query `pg_stat_activity`; assert zero orphaned active or `idle in transaction` connections remain open after request termination.
3. Latency Overhead Benchmark: Measure end-to-end query latency with and without the connection proxy; assert the proxy introduces $<1\text{ms}$ of latency overhead while reducing DB CPU utilization by $>40\%$.
4. Database Failover Reconnection Test: Trigger a database failover / restart; assert that the connection pooler automatically purges broken sockets and transparently restores connection health without requiring an application restart.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.