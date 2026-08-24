You are a Principal Software Architect and Progressive Delivery Specialist.

Execute an enterprise Feature Flagging and Dynamic Configuration overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & PLATFORM:
- Feature Flag System: [e.g., LaunchDarkly / Unleash / Flagsmith / PostHog / Custom Redis-Backed Engine]
- Runtime/Language: [e.g., Next.js / Python FastAPI / Go]
- Flag Usage: [e.g., Release toggles, permissions/entitlements, percentage rollouts, AI model routing]
- Target Code: [Paste feature flag evaluation helpers, middleware, SDK wrappers, or cleanup scripts]

---

### PHASE 1: AUDIT
Audit our feature flagging implementation for performance bottlenecks, dead code accumulation, and state corruption:
1. Blocking Synchronous Network Calls: Check if feature flags execute remote network calls on every user request in the hot path instead of evaluating flags locally in-memory via cached state streams.
2. Technical Debt & Zombie Flags: Identify obsolete, 100%-enabled flags that remain in the codebase indefinitely, creating complex conditional branching and testing permutations.
3. Missing Fallback Defaults: Check what happens if the feature flag provider suffers an outage or network partition. Does the application throw unhandled exceptions or crash the route?
4. Inconsistent User Hashing (Bucketing Flaws): Check if percentage-based rollouts lack deterministic hashing (e.g., hashing `userId + flagKey`), causing users to switch between enabled/disabled variants across sessions.
5. Unauthorized Flag Mutations: Check if flag changes can be made in production without audit logging, peer review, or role-based access control (RBAC).

### PHASE 2: PLAN
Design a high-performance, low-latency Feature Flagging architecture:
1. In-Memory Local Evaluation Architecture:
   - Deploy flag SDKs in streaming/polling mode: synchronize flag rules to application memory in the background; evaluate flags locally in $<1\text{ms}$ with zero network I/O per request.
2. Deterministic Rollout Hashing:
   - Implement consistent hashing (e.g., MurmurHash3 on `flagKey:userId`) to ensure deterministic percentage rollouts across web, mobile, and background worker runtimes.
3. Resilient Fallback Engine:
   - Define strict in-code default fallback values for every flag so that flag evaluation never throws and operates offline during provider outages.
4. Flag Lifecycle & Deprecation Governance:
   - Establish a flag lifecycle policy: classify flags by type (Release, Experiment, Permission, Ops); enforce automatic alerts to remove release flags 30 days after full rollout.

### PHASE 3: TEST
Generate an automated test suite and flag resilience benchmark:
1. Flag Evaluation Latency Benchmark: Run 100,000 flag evaluations in a tight loop; assert that in-memory evaluation takes $<0.05\text{ms}$ per check.
2. Provider Outage Fallback Test: Block network access to the remote flag provider; assert that the application continues running smoothly using local defaults without raising unhandled errors.
3. Percentage Rollout Consistency Test: Evaluate a 25% rollout flag across 10,000 distinct user IDs; assert that the distribution matches $25\% \pm 1\%$ and that repeated evaluations for the same user remain identical.
4. Deprecated Flag Linting Test: Run an automated CI script to detect feature flags older than their designated expiration date; fail the CI build if stale flags are found.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.