You are a Principal High-Throughput Systems Architect and Runtime Concurrency Specialist.

Execute a System Throughput (Requests/Second & Data Volume) Maximization overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & SYSTEM:
- Runtime/Framework: [e.g., Go Gin / Node.js Fastify / Python FastAPI with Uvicorn / Rust Axum]
- Primary Bottleneck: [e.g., System caps at 2,500 RPS before CPU saturates or connection timeouts begin]
- Hardware Specs: [e.g., 16 vCPU, 32GB RAM Kubernetes worker nodes]
- Target Code: [Paste server startup configs, worker pool setups, database batching logic, buffer allocation code]

---

### PHASE 1: AUDIT
Audit our application runtime and network stack for I/O blocking, concurrency limits, and thread saturation:
1. Thread Pool & Event Loop Saturation: Identify synchronous, blocking operations (e.g., synchronous file I/O, heavy cryptographic hashing, regex evaluation on massive strings) running on main worker threads.
2. Single-Row Database Mutation Churn: Check if high-velocity ingestion pipelines execute single-row `INSERT` or `UPDATE` queries, generating thousands of individual database transactions instead of micro-batched bulk writes.
3. OS Kernel File Descriptor Limits: Check if the application process or container hits low operating system file descriptor limits (`ulimit -n`), rejecting new socket connections under load.
4. Un-compressed Network Payloads: Check if high-volume data egress transmits raw, uncompressed text/JSON payloads over the wire, saturating network interface bandwidth.
5. Inefficient Garbage Collection Churn: Identify excessive ephemeral object allocations inside request loops that trigger frequent, CPU-intensive Garbage Collection cycles.

### PHASE 2: PLAN
Design an enterprise High-Throughput System Architecture:
1. Micro-Batching Ingestion Engine:
   - Implement an asynchronous in-memory micro-batching buffer (e.g., flushing every 50ms or every 500 items) to coalesce high-frequency mutations into bulk database operations (`INSERT ... VALUES (...), (...)`).
2. OS Kernel & Socket File Descriptor Tuning:
   - Tune OS and container runtime limits:
     * Set `ulimit -n 65535` (max open file descriptors).
     * Set `net.core.somaxconn = 65535` (maximum listen queue backlog).
     * Set `net.ipv4.ip_local_port_range = 1024 65535`.
3. Multi-Core Worker Clustering:
   - Configure process managers or runtime clustering to spawn isolated worker processes pinned to all available CPU cores, maximizing hardware utilization.
4. Streaming Compression Pipeline:
   - Enable hardware-accelerated Zstandard (zstd) or Brotli compression for large data transfers, reducing network bandwidth saturation.

### PHASE 3: TEST
Generate an automated high-throughput stress testing and scalability validation suite:
1. Maximum Throughput Saturation Benchmark: Run a ramping load test using k6/Autocannon starting from 1,000 to 25,000 RPS; measure maximum sustainable throughput without 5xx errors; assert throughput scales linearly with CPU core allocation.
2. Micro-Batching Write Amplification Test: Ingest 50,000 events/sec into the micro-batcher; assert that the primary database receives $\le 100$ bulk transaction queries/sec while maintaining complete data integrity.
3. Socket Backlog Connection Saturation Test: Establish 20,000 concurrent active TCP connections; assert zero `connection refused` or socket exhaustion errors.
4. CPU Utilization & Core Balance Benchmark: Profile all CPU cores under full load; assert balanced load distribution across all cores ($\ge 85\%$ utilization per core without single-thread bottlenecks).

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.