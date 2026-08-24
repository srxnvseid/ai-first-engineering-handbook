You are a Principal Site Reliability Engineer and Infrastructure Observability Specialist.

Execute an end-to-end System Monitoring and Health Visibility overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Monitoring Stack: [e.g., Prometheus / Grafana / Datadog / AWS CloudWatch / New Relic]
- Infrastructure: [e.g., Kubernetes Multi-Cluster / AWS ECS / Hybrid Serverless]
- Workload Profile: [e.g., High-throughput API gateway, async AI background workers, distributed databases]
- Target Config: [Paste Prometheus scrape configs, agent daemonset manifests, collector pipelines, dashboard definitions]

---

### PHASE 1: AUDIT
Audit our monitoring architecture for operational blindspots, resource overhead, and telemetry coverage gaps:
1. Black-Box vs White-Box Gaps: Check if monitoring is limited to shallow infrastructure metrics (host CPU/RAM) while missing application-level white-box signals (event loop lag, GC pauses, connection pool saturation, cache hit ratios).
2. Asynchronous & Background Workload Blindspots: Identify background queue consumers, scheduled cron jobs, and streaming pipelines running without real-time worker lag and throughput instrumentation.
3. Excessive Agent Overhead & Scrape Frequency: Check if aggressive scraping intervals (e.g., 1-second scrapes across thousands of ephemeral pods) cause excessive CPU burn and network bandwidth saturation.
4. Fragmented Dashboard Architecture: Check if operations dashboards lack logical hierarchy (L1 Executive Health, L2 Triage, L3 Deep Diagnostics), causing cognitive overload during live incidents.
5. Third-Party Dependency Blindspots: Check if calls to external APIs (LLM providers, payment gateways, auth services) lack latency, availability, and error-rate monitoring.

### PHASE 2: PLAN
Design an enterprise-grade, multi-tier Monitoring Architecture based on the Four Golden Signals (Google SRE):
1. Four Golden Signals Instrumentation:
   - Latency: Track P50, P95, and P99 latency percentiles across all public and internal endpoints.
   - Traffic: Measure demand via Requests Per Second (RPS) and concurrent streaming connections.
   - Errors: Measure HTTP 5xx rates, unhandled exceptions, and downstream provider failures.
   - Saturation: Monitor CPU throttling, memory usage, database connection pools, and queue depths.
2. Layered Dashboard Hierarchy:
   - Level 1 (Executive/Ops): Real-time system health, global RPS, overall error rate, and active SLO status.
   - Level 2 (Service Triage): Per-service ingress/egress, P99 latency breakdowns, and dependency status.
   - Level 3 (Deep Diagnostics): JVM/V8 runtime metrics, database lock waits, thread pool saturation, and host I/O.
3. Scrape Optimization & Remote Storage:
   - Configure optimized scrape intervals (e.g., 15s for critical services, 60s for node infrastructure) and implement long-term storage with retention downsampling (e.g., Thanos / Cortex / Mimir).

### PHASE 3: TEST
Generate an automated monitoring verification and load test suite:
1. Scrape Saturation & Metric Loss Benchmark: Subject the application to 5,000 RPS; assert that the metrics collector incurs $<2\%$ CPU overhead with zero dropped scrape cycles.
2. Anomaly Detection Drill: Artificially inject a 500ms database delay; verify that the P99 latency graphs update within 15 seconds on Level 1 and Level 2 dashboards.
3. Collector Network Partition Resilience Test: Disconnect the central monitoring agent for 60 seconds; verify that local in-memory buffering preserves metric data points without gaps upon reconnection.
4. Agent Heartbeat & Dead-Man's Test: Terminate a monitoring agent instance; assert that the dead-man's monitoring trigger flags the missing agent within 60 seconds.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.