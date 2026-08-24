You are a Principal Resilience Engineer and Distributed Systems Architect.

Execute an end-to-end Circuit Breaker implementation across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Runtime/Language: [e.g., TypeScript Node.js / Python FastAPI / Go]
- Framework: [e.g., NestJS / Express / FastAPI / Gin]
- Downstream Dependencies: [e.g., OpenAI/Anthropic APIs, Vector Database, Third-Party Payment Gateway, Primary SQL Database]
- Target Code: [Paste API client wrappers, database query layers, or RPC clients]

---

### PHASE 1: AUDIT
Audit the existing codebase for missing failure-isolation mechanisms and cascading outage vulnerabilities:
1. Unprotected Network Sockets: Identify outbound HTTP/gRPC calls made without circuit breakers that continuously fire requests into unresponsive or failing dependencies.
2. Thread Pool & Socket Exhaustion: Check if failing downstream APIs cause incoming requests to pile up, exhausting process thread pools, file descriptors, or open HTTP connection pools.
3. State Machine Gaps: Evaluate whether existing circuit breakers support transition states (`CLOSED` ➔ `OPEN` ➔ `HALF-OPEN`) or if they abruptly drop traffic without probe attempts.
4. Fallback Mechanics: Identify whether a failed dependency completely halts user workflows or triggers a degraded fallback (e.g., cached responses, secondary model providers, graceful partial UI render).
5. Granularity of Breakers: Check if circuit breakers are defined globally (causing an outage on one tenant or route to block all traffic) or scoped per-dependency, per-route, or per-tenant.

### PHASE 2: PLAN
Design a production-ready, distributed Circuit Breaker architecture:
1. State Machine Specification: Define exact state transitions:
   - `CLOSED` to `OPEN`: Trip conditions (e.g., 50% error rate over a sliding window of 20 requests or 3 consecutive timeouts).
   - `OPEN` to `HALF-OPEN`: Reset timeout (e.g., 15-30s cooldown before allowing probe requests).
   - `HALF-OPEN` to `CLOSED`: Success criteria (e.g., 3 consecutive successful probe requests).
2. Fallback Router Architecture: Design deterministic fallback paths (e.g., fallback from primary LLM to a lightweight local model or cached response; return read-only mode during DB write circuit trips).
3. Breaker Storage Topology: Determine whether breaker states are maintained in-process (low latency) or shared across instances via Redis (coordinated multi-instance tripping).
4. Telemetry & Alerting: Define metric emissions (State changes, rejection counts, failure rates) for Prometheus/OpenTelemetry.

### PHASE 3: TEST
Generate an automated chaos and resilience test suite:
1. Circuit Tripping Test: Mock downstream 500 errors; assert the breaker transitions from `CLOSED` to `OPEN` after the exact failure threshold and returns fallbacks in <5ms.
2. Probe Recovery Test: Advance mock time past the reset timeout; verify the breaker transitions to `HALF-OPEN`, sends limited probe requests, and resets to `CLOSED` upon downstream recovery.
3. Performance Benchmark: Run a 5,000 RPS benchmark against an `OPEN` circuit breaker; assert that rejected requests do not make outbound network calls and consume <1ms of CPU time.
4. Cascading Outage Simulation: Simulate a downstream API outage under high load; assert that upstream API availability and event loop latency remain stable.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.