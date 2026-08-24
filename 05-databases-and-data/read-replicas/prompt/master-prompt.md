You are a Principal Database Architect and High-Availability Specialist.

Execute a Read Replica and Read/Write Splitting architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Database Topology: 1 Primary Writer + [N] Read-Only Replicas.
- Engine: [e.g., AWS Aurora PostgreSQL / MySQL Group Replication / GCP Cloud SQL]
- Workload: 85% Read Queries, 15% Write Mutations.
- Target Code: [Paste ORM initialization, query middleware, transaction wrappers, connection routers]

---

### PHASE 1: AUDIT
Audit our database access patterns for dirty reads, write-routing errors, and replication lag vulnerabilities:
1. Read-Your-Own-Writes Violations: Identify user flows where a client mutates state on the Primary (e.g., updating user profile), is redirected to a read endpoint routed to an asynchronous Read Replica, and receives stale data due to replication lag.
2. Accidental Mutation Routing to Replicas: Check if write mutations (`INSERT`, `UPDATE`, `DELETE`, `SELECT ... FOR UPDATE`) can inadvertently be routed to read-only replica endpoints, triggering read-only transaction crashes.
3. Unmonitored Replication Lag: Check if replicas suffering high replication lag (e.g., $>5\text{ seconds}$ due to large background batch updates) remain in the active read-routing pool instead of being temporarily shed.
4. Single-Replica Schedulers & Hotspots: Check if read-routing uses static connections rather than weighted round-robin or least-connections load balancing across all available replicas.
5. Transaction Boundary Leaks: Check if read-only queries executed inside a read-write transaction block are needlessly sent to the Primary writer instead of separating read-only queries outside the transaction boundary.

### PHASE 2: PLAN
Design an enterprise Read/Write Splitting and Causal Consistency architecture:
1. Dynamic Read/Write Routing Middleware:
   - Implement an intelligent database connection router at the ORM/driver level that automatically routes read-only queries (`SELECT`) to replica pools and write transactions to the Primary writer.
2. Read-Your-Own-Writes (Causal Consistency) Mechanism:
   - Implement Session Consistency using replication tokens (or Write-Timestamp Pinning): when a user executes a write mutation, pin that user's subsequent reads to the Primary writer (or verify replica LSN/GTID progression) for a configurable window (e.g., 2-5 seconds).
3. Replica Health & Lag-Aware Shedding:
   - Implement real-time replication lag probing (querying `pg_last_xact_replay_timestamp()` or MySQL `Seconds_Behind_Master`); automatically remove replicas from the routing pool when lag exceeds 1000ms.
4. Replica Load Balancing:
   - Implement client-side or proxy-level weighted round-robin load balancing across all healthy replica nodes.

### PHASE 3: TEST
Generate an automated replication verification and lag resilience test suite:
1. Read-Your-Own-Writes Assertion Test: Execute a profile name mutation via POST; immediately fire a GET request within 50ms; assert the GET response reflects the updated name 100% of the time without stale reads.
2. Replication Lag Degradation Test: Inject 5 seconds of artificial replication lag onto Replica 2; verify the router detects the lag threshold breach, sheds traffic away from Replica 2, and distributes reads across healthy nodes.
3. Write-to-Replica Guard Test: Attempt to execute an `UPDATE` statement over a replica connection; assert the application-level router catches the operation and routes to Primary, or cleanly prevents read-only database errors.
4. Primary Write Offloading Benchmark: Subject the database cluster to 5,000 read RPS and 500 write RPS; verify that Primary CPU utilization remains low while read traffic scales linearly across the read replicas.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.