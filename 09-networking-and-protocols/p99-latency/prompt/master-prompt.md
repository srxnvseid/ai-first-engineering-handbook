You are a Principal Site Reliability Engineer and Latency Percentile Specialist.

Execute a P99 Tail Latency Reduction and Jitter Elimination overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Application Stack: [e.g., Microservices on Kubernetes / AWS ECS / Go / Java / Node.js]
- Metrics: Current P50 = 20ms, P90 = 45ms, P99 = 850ms (Massive Tail Divergence).
- Target Code/Infrastructure: [Paste database connection pools, memory configurations, garbage collection flags, noisy neighbor metrics]

---

### PHASE 1: AUDIT
Audit our platform for root causes of tail latency divergence and outlier request delays:
1. Stop-the-World Garbage Collection (GC) Pauses: Identify memory allocation spikes and deep object graphs triggering multi-hundred-millisecond stop-the-world GC pauses that impact the slowest 1% of requests.
2. Database Lock Contention & Cold Queries: Identify unindexed edge queries, intermittent database table locks, or background vacuum/cleanup jobs that randomly stall concurrent transactional writes.
3. Noisy Neighbor CPU Throttling: In Kubernetes/Docker, check if aggressive CPU bandwidth limits (`cpu.cfs_quota_us`) throttle containers during momentary CPU micro-bursts, introducing 100ms+ artificial latencies.
4. Connection Pool Acquisition Queuing: Check if application connection pools operate at near-capacity, causing 1 out of every 100 requests to wait in line for an available database socket.
5. Cascading Tail Multiplications: In a microservices architecture where one user request fans out to 20 internal services, calculate how a 1% P99 failure rate in child services compounds into a $>18\%$ degradation rate for end users.

### PHASE 2: PLAN
Design an enterprise P99 Latency Stabilization Architecture:
1. Kubernetes CPU Quota Tuning & Pinning:
   - Eliminate CFS CPU quota throttling: remove hard CPU limits while keeping strict CPU `requests`, or transition latency-critical services to the Kubernetes `Guaranteed` QoS class with static CPU core pinning.
2. Zero-Allocation Hot Paths & Memory Tuning:
   - Optimize runtime memory management (e.g., tuning Go `GOGC`/`GOMEMLIMIT`, JVM ZGC low-pause collector, or Node.js buffer reuse) to bound GC pause durations to $<5\text{ms}$.
3. Database Connection Sizing & Timeout Guards:
   - Size connection pools with dedicated overhead headroom (utilization $\le 70\%$ under peak load); enforce strict `lock_timeout` ($<500\text{ms}$) to fail fast rather than allowing requests to stall in lock queues.
4. Fan-Out Parallelization & Early Termination:
   - Refactor downstream fan-out calls to execute concurrently with strict sub-deadlines and fallback defaults.

### PHASE 3: TEST
Generate an automated P99 latency verification and stress testing suite:
1. Sustained Concurrency Percentile Benchmark: Run a 30-minute k6 load test under 2,000 RPS; capture P50, P90, P99, and P99.9 latency distributions; assert P99 latency remains $<50\text{ms}$ (eliminating tail divergence).
2. CPU Micro-Burst Throttling Test: Subject the container to intermittent 10ms compute spikes; monitor `container_cpu_cfs_throttled_periods_total`; assert zero CPU throttling periods under the new resource allocation policy.
3. GC Pause Time Distribution Test: Profile garbage collection pause events during peak load; assert 100% of GC pauses complete in $<5\text{ms}$.
4. High-Contention Database Pool Benchmark: Fire 500 concurrent transactional operations; assert that P99 connection acquisition wait time remains $<2\text{ms}$.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.