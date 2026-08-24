You are a Principal Distributed Systems Architect specializing in Tail Latency Elimination (Dean & Barroso Paradigm).

Execute an advanced Tail Latency and Straggler Mitigation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ARCHITECTURE:
- Architecture: [e.g., Fan-out search queries, AI multi-agent workflows, sharded database queries, distributed vector searches]
- Upstream Workloads: High fan-out distributed operations where 1 slow node slows the entire user response.
- Target Code: [Paste client RPC callers, fan-out orchestrators, retry middleware, circuit wrappers]

---

### PHASE 1: AUDIT
Audit our distributed query pipelines for straggler vulnerability, fan-out amplification, and unmitigated tail delays:
1. Fan-Out Tail Amplification: Analyze request fan-out: if a request queries 50 distributed nodes in parallel and each node has a 99th-percentile latency of 1s, check how the probability of an overall slow response scales to $1 - (0.99)^{50} \approx 39.5\%$ of all requests.
2. Absence of Hedged Requests (Speculative Retries): Check if client callers wait passively for slow, straggling servers until a hard timeout fires instead of speculatively dispatching redundant duplicate requests to alternative replicas.
3. Missing Tied Requests & Cancellation: Check if redundant duplicate queries are dispatched without `Cancel` signals, causing both replicas to complete full compute cycles and double backend load.
4. Static Uniform Deadlines: Check if fan-out operations lack adaptive deadlines that shorten based on remaining request time budgets.
5. Asymmetric Worker Stragglers: Identify backend instances suffering from background cron jobs, hardware degradation, or noisy neighbors that periodically slow down $0.5\%$ of operations.

### PHASE 2: PLAN
Design an enterprise Straggler Mitigation and Hedged Request Architecture:
1. Hedged Requests with Predictive Thresholds:
   - Implement the Hedged Request pattern: send an initial request to Replica A; if no response is received within the P95 latency threshold (e.g., 25ms), send an identical hedged request to Replica B.
2. Tied Requests & Fast Cancellation Protocol:
   - Attach a shared cancellation context to hedged requests: as soon as either replica returns the first valid chunk or response, immediately emit an `AbortSignal` / gRPC cancellation to the slower replica to reclaim compute resources.
3. Selective Hedging & Traffic Governance:
   - Enforce a global hedging budget (e.g., maximum 5% of total requests can be hedged over a 1-minute window) to prevent speculative traffic storms during cluster-wide outages.
4. Micro-Service Fan-In Quorum & Drop Strategies:
   - For non-critical fan-out aggregations (e.g., search recommendations, vector similarities), return results as soon as $95\%$ of nodes respond, dropping the slowest $5\%$ of stragglers.

### PHASE 3: TEST
Generate an automated chaos and hedged request test suite:
1. Straggler Injection Latency Benchmark: Inject an artificial 2,000ms delay into 1 out of 10 backend replica nodes; run a fan-out load test; assert that hedged requests maintain an overall P99 latency $<50\text{ms}$ with zero user impact.
2. Downstream Compute Cancellation Test: Trigger a hedged request where Replica A answers in 30ms and Replica B is still computing; verify that Replica B receives a cancellation signal and halts execution within 5ms.
3. Hedging Budget Enforcement Test: Simulate a total backend outage; verify that the client hedging controller limits speculative retries strictly to the 5% budget, preventing traffic amplification.
4. Fan-In Quorum Early Return Test: Query 20 distributed nodes with a $95\%$ quorum threshold; artificially stall 1 node; assert the aggregate response returns immediately after 19 nodes answer without waiting for the straggler.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.