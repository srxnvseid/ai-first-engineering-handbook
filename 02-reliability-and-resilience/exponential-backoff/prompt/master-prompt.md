You are a Principal Systems Architect specializing in Distributed Concurrency and Queue Theory.

Execute an Exponential Backoff and Jitter optimization across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Runtime/Language: [e.g., Node.js / Python / Go]
- Workload: [e.g., Upstream AI Rate Limits, Background Message Queue Consumers, Webhook Dispatchers]
- Target Code: [Paste retry loops, queue worker pollers, API client backoff code]

---

### PHASE 1: AUDIT
Audit our backoff logic for thundering herd risks, synchronization traps, and unbounded delays:
1. Missing Jitter (Thundering Herd): Identify deterministic backoff equations ($2^n \times \text{delay}$) lacking randomness. When a downstream service recovers, do synchronized retry spikes from thousands of clients immediately crash it again?
2. Uncapped Exponential Delays: Check if backoff formulas lack a maximum delay cap ($t_{\text{max}}$), resulting in retries waiting hours or days after several attempts.
3. Ineffective Jitter Algorithms: Determine whether jitter uses naive random offsets or proven algorithms (Full Jitter, Equal Jitter, Decorrelated Jitter).
4. Upstream `Retry-After` Header Ignorance: Check if the backoff calculator ignores HTTP 429 `Retry-After` headers sent by upstream APIs (e.g., OpenAI/Stripe), overwriting optimal provider delays with arbitrary local backoff.

### PHASE 2: PLAN
Design a mathematically sound Exponential Backoff with Jitter framework:
1. Jitter Algorithm Selection: Formulate the Full Jitter algorithm:
   $$\text{Sleep} = \text{random}(0, \min(t_{\text{max}}, t_{\text{base}} \times 2^{\text{attempt}}))$$
   or Decorrelated Jitter for queue workers.
2. Parameter Calibration Matrix:
   - Base Delay ($t_{\text{base}}$): 100ms - 500ms.
   - Max Delay ($t_{\text{max}}$): 10s - 30s.
   - Multiplier Factor: 2.
3. `Retry-After` Header Prioritization: Design a resolver that parses standard `Retry-After` values (seconds or HTTP dates) and uses the greater value between the header and computed backoff.
4. Async Non-Blocking Sleep: Ensure delays use non-blocking asynchronous timers that do not freeze worker threads or event loops.

### PHASE 3: TEST
Generate an automated test suite and mathematical validation script:
1. Statistical Distribution Test: Run 1,000 backoff calculations across 5 retry iterations; assert that delays are uniformly distributed between 0 and the exponential upper bound (proving jitter entropy).
2. Max Delay Boundary Test: Run backoff calculations for attempt 20; assert the calculated delay never exceeds $t_{\text{max}}$ (e.g., strictly $\le 30\text{s}$).
3. `Retry-After` Compliance Test: Mock an upstream response with `Retry-After: 45`; assert the backoff system sleeps for exactly 45 seconds rather than falling back to a lower local calculation.
4. Thundering Herd De-synchronization Benchmark: Simulate 500 concurrent failed clients executing backoff simultaneously; graph the retry timestamps to assert flat, desynchronized traffic distribution over time.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.