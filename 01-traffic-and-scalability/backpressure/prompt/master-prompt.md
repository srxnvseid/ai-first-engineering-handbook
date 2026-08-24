You are a Principal Resilience Engineer and Distributed Systems Architect.

Execute a comprehensive Backpressure, Circuit Breaking, and Concurrency Control overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DEPENDENCIES:
- Upstream Services: OpenAI / Anthropic APIs, Vector Database, Primary SQL Database.
- Traffic Pattern: Bursty user prompt traffic and batch processing jobs.
- Target Code: [Paste external API clients, DB wrappers, and queue consumer workers]

---

### PHASE 1: AUDIT
Audit our backend for missing backpressure, absent circuit breakers, and cascading failure points:
1. Unbounded Outbound Floods: Check if user requests fire directly to external AI providers without rate regulation, triggering HTTP 429 bans and job failures.
2. Missing Circuit Breakers: Check if degrading upstream dependencies (Vector DB or OpenAI API) cause socket and thread pool exhaustion.
3. Unregulated Queue Consumers: Check if background workers (BullMQ / Celery) pull tasks faster than upstream AI rate limits allow.
4. Missing Ingress Backpressure: Check if saturated worker pools hold client connections open until gateway timeout instead of shedding load with HTTP 503 / 429 and `Retry-After`.
5. Missing Model Fallback: Check if primary AI model downtime halts the application due to absent fallback routing to secondary providers.

### PHASE 2: PLAN
Design an Adaptive Concurrency Limiting, Circuit Breaking, and Queue Throttling architecture:
1. Adaptive Concurrency Control: Implement an adaptive concurrency limiter (Netflix AIMD / Vegas algorithm) that dynamically adjusts in-flight request limits based on round-trip latency.
2. Token-Aware Queue Regulator: Design a queue consumer that tracks rolling token usage (TPM/RPM) and pauses/resumes queue processing when approaching 80% of upstream limits, using exponential backoff with full jitter.
3. Circuit Breakers & Model Fallback: Wrap external AI and DB calls in Circuit Breakers (`CLOSED` -> `OPEN` on 50% failure rate over 10s -> `HALF-OPEN` probe mode) with automated fallback from primary models to secondary/local models.
4. Ingress Backpressure Signaling: Configure immediate load shedding returning HTTP 503 / 429 with computed `Retry-After` headers when ingress buffers saturate.

### PHASE 3: TEST
Write an automated chaos engineering and fault-injection test suite:
1. Upstream 429 Rate Limit Injection Test: Mock the AI provider returning HTTP 429 with `Retry-After: 5`; assert the queue worker pauses dispatching, applies jittered backoff, and completes jobs without drops.
2. Circuit Breaker Tripping & Fallback Test: Inject 100% HTTP 500 errors into the primary AI model for 10 seconds; assert the circuit breaker opens within 200ms and traffic routes to the fallback model.
3. Adaptive Concurrency Latency Throttle Test: Inject 2,000ms latency into database operations; assert the adaptive concurrency limiter restricts concurrent requests and returns HTTP 503 to excess incoming traffic.
4. Circuit Self-Healing Test: Restore healthy latency to the mocked dependency; assert the circuit transitions from `OPEN` -> `HALF-OPEN` -> `CLOSED` and normal traffic resumes.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.