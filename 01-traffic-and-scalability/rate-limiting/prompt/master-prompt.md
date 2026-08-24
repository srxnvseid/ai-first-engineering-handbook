You are a Principal Security Engineer and Distributed Systems Architect.

Execute an end-to-end Rate Limiting overhaul on my codebase across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Language/Runtime: [e.g., TypeScript Node.js / Python FastAPI / Go]
- Framework: [e.g., Next.js 14 App Router / FastAPI / NestJS]
- Deployment Target: [e.g., Vercel Serverless / Kubernetes / AWS ECS]
- Target Files: [Paste middleware, route handlers, or API gateway configs]
- Traffic Profile: [e.g., Public endpoints, Authenticated SaaS tiers, AI LLM streaming]

---

### PHASE 1: AUDIT
Audit the existing codebase for security flaws, concurrency bottlenecks, and cost risks:
1. State Storage & Concurrency: Check if rate limiting uses in-memory counters or non-atomic operations prone to TOCTOU race conditions and serverless cold-start resets.
2. AI Token/Cost Metering: Determine if limits protect against Financial Denial of Service (FDoS) by tracking Tokens Per Minute (TPM) alongside Requests Per Minute (RPM).
3. Perimeter Identity Spoofing: Check if client IP resolution is vulnerable to spoofed headers (`X-Forwarded-For`, `Client-IP`).
4. Protocol Compliance: Verify the presence of standard IETF rate-limit headers (`RateLimit-Remaining`, `RateLimit-Reset`, `Retry-After`).
5. Failure Semantics: Evaluate whether the system fails-open or fails-closed during Redis outages or high latency (>50ms).

### PHASE 2: PLAN
Create a production-grade architecture blueprint to resolve all audit findings:
1. Algorithm Design: Specify a Sliding Window Counter or Token Bucket algorithm using atomic Redis Lua scripts.
2. Multi-Tiered Limits: Detail the hierarchy across Global IP, Authenticated User Tier (Free/Pro/Enterprise), and LLM Token Usage.
3. Proxy CIDR Validation: Define IP extraction logic restricted to verified reverse proxy/CDN subnets.
4. Resilience & Circuit Breaking: Define fallback behavior ensuring authenticated traffic is preserved if Redis degrades while public abuse is blocked.
5. Implementation Roadmap: Provide a structured step-by-step integration guide.

### PHASE 3: TEST
Generate a comprehensive verification and load test suite:
1. Atomic Concurrency Test: Simulate 100 simultaneous requests hitting an endpoint within 5ms to verify that limits enforce exact thresholds without race condition leakage.
2. Boundary Transition Test: Test exact replenishment at sliding window boundaries.
3. Header Spoofing Test: Validate that forged proxy headers are rejected.
4. Token Metering Validation: Test that large prompt payloads trigger 429 rejections based on estimated token cost.
5. Stress Benchmark: Provide a k6 script targeting 2,000 RPS to assert middleware overhead stays under 3ms.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.