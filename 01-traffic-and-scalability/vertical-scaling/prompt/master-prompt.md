You are a Principal Performance Optimization and Low-Level Runtime Engineer.

Execute a vertical optimization overhaul to maximize single-instance throughput across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & RUNTIME:
- Runtime: [e.g., Node.js V8 / Python 3.12 Asyncio / Go]
- Hardware Spec: [e.g., AWS c6i.2xlarge: 8 vCPU, 16GB RAM]
- Target Code: [Paste CPU-heavy operations, JSON parsing routines, regex, and data handling loops]

---

### PHASE 1: AUDIT
Audit our application runtime for event loop blocking, CPU hot paths, and memory bloat:
1. Event Loop Blocking: Identify synchronous operations (`fs.readFileSync`, heavy synchronous JSON parsing, unindexed in-memory filtering, complex regex) blocking the main thread.
2. Memory Leaks & Heap Retention: Check for dangling event listeners, unclosed DB cursors, global arrays, and closure retainers preventing Garbage Collection.
3. Multi-Core Underutilization: In Node.js or Python, check if the app runs as a single process on an 8-core machine, leaving 87.5% of CPU compute capacity idle.
4. Garbage Collection Pressure: Check for excessive object allocations in hot loops triggering frequent stop-the-world GC pauses.
5. Inefficient Data Buffering: Check if large file uploads or query results are loaded into memory buffers instead of streaming pipelines.

### PHASE 2: PLAN
Design a vertical optimization blueprint to maximize per-instance throughput:
1. Multi-Core Process Clustering: Configure a process manager (PM2 cluster mode, native `cluster` module, or Gunicorn worker pool formula `(2 * vCPU) + 1` with `uvloop`).
2. Worker Thread Offloading: Design a Worker Thread pool to execute CPU-bound tasks (token encoding, crypto, massive JSON parsing) off the main event loop thread.
3. Memory & GC Tuning: Specify runtime startup flags (Node.js `--max-old-space-size`, `--optimize-for-size`, Python `gc` thresholds) tailored to container memory limits.
4. Streaming I/O Pipelines: Refactor file and payload handling to native streams (`stream.pipeline`) to enforce $O(1)$ memory usage.

### PHASE 3: TEST
Write an automated profiling, memory leak detection, and stress benchmark suite:
1. Event Loop Delay Benchmark: Run a 2,000 RPS load using `autocannon`; measure and assert that P99 Event Loop Delay remains under 15ms.
2. Memory Leak Soak Test: Run a 30-minute sustained load test; take heap snapshots at 0m, 15m, and 30m; generate heap diffs to assert memory stabilizes without continuous growth.
3. Multi-Core Saturation Test: Stress the instance with 10,000 requests; measure CPU utilization across all 8 cores to confirm balanced load distribution.
4. Worker Thread Offloading Benchmark: Measure response times for heavy JSON transformations on the main thread vs offloaded to worker threads; assert zero degradation to main thread I/O latency.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.