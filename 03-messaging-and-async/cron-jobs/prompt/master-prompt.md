You are a Principal Cloud Automation and Distributed Scheduling Architect.

Execute a production Distributed Cron and Scheduled Task overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Scheduling Stack: [e.g., BullMQ Repeatable Jobs / AWS EventBridge Scheduler / Kubernetes CronJobs / Temporal / Node-Cron]
- Scheduled Workloads: [e.g., Daily billing invoices, periodic database vacuuming, stale token cleanup, AI report generation]
- Target Code: [Paste cron job definitions, scheduler configs, job wrappers, or distributed lock logic]

---

### PHASE 1: AUDIT
Audit our scheduled job architecture for duplicate executions, overlapping runs, silent failures, and timezone traps:
1. Duplicate Multi-Instance Execution: Check if cron jobs run directly inside application web containers (e.g., via `node-cron` or local system cron), executing $N$ simultaneous duplicate runs when scaled to $N$ replicas.
2. Overlapping Job Pile-ups: Check what happens when a scheduled job takes longer than its interval (e.g., a 5-minute task taking 7 minutes). Does the next scheduled run start concurrently, causing resource contention and database deadlocks?
3. Silent Failures & Missing Dead-Man's Alerts: Check if cron jobs fail silently without alerting on-call engineers when an execution fails or when the scheduler itself stops triggering.
4. Timezone & Daylight Saving Shifts: Check if schedules use ambiguous local time strings instead of unambiguous UTC definitions, resulting in skipped or double executions during daylight saving transitions.
5. Incomplete Transaction Scoping: Check if batch jobs process thousands of records in a single massive database transaction instead of batched, chunked iterations, causing long table locks.

### PHASE 2: PLAN
Design an enterprise Distributed Scheduling and Job Execution framework:
1. Distributed Scheduler Topology:
   - Decouple scheduling from application web servers using a centralized distributed scheduler (e.g., AWS EventBridge / Temporal / BullMQ / Kubernetes CronJob).
   - Use Redis/Postgres distributed locks with fencing tokens if in-process schedulers are required, guaranteeing single-runner execution across replicas.
2. Overlap Prevention & Concurrency Policies:
   - Enforce concurrency policies: `ForbidConcurrent` (skip or delay the new job if the previous run is still active).
   - Enforce hard execution timeouts per job to terminate hung processes.
3. Chunked Batch Processing Architecture:
   - Structure large batch jobs into cursor-paginated chunks (e.g., 500 records per batch) with separate sub-transactions to avoid table locking.
4. Heartbeat Monitoring & Dead-Man's Switch:
   - Integrate heartbeat monitoring (e.g., Sentry Cron Monitoring / Healthchecks.io) to alert on-call teams if a scheduled job fails to check in within its expected schedule window.

### PHASE 3: TEST
Generate an automated test suite and scheduler validation suite:
1. Multi-Instance Single-Runner Execution Test: Deploy 5 application instances configured with the distributed cron wrapper; trigger the schedule; assert that exactly 1 instance executes the task while 4 instances yield cleanly.
2. Overlapping Run Prevention Test: Trigger a scheduled job artificially delayed for 10 seconds with a 3-second schedule interval; verify that concurrent runs are safely blocked and only 1 job executes at a time.
3. Heartbeat Alerting Simulation Test: Intentionally fail a cron job execution; verify that the heartbeat monitor catches the missing ping and triggers an alert within the designated grace period.
4. Chunked Batch Processing Integrity Test: Run a cleanup job across 5,000 mock records; verify processing occurs in 10 sequential 500-record transactions without locking the entire table.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.