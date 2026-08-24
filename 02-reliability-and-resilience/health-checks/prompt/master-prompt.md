You are a Principal Site Reliability Engineer and Infrastructure Security Specialist.

Execute a comprehensive Health Check subsystem overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Platform: [e.g., Kubernetes / AWS ECS / Cloudflare / GCP Cloud Run]
- Dependencies: [e.g., PostgreSQL, Redis, Qdrant Vector DB, Upstream LLM Gateway]
- Target Code: [Paste existing `/health`, `/status`, or ping endpoints]

---

### PHASE 1: AUDIT
Audit our service health check endpoints for cascading failure risks, security leaks, and inaccurate reporting:
1. Cascading Outage Amplification: Check if the health endpoint runs heavy synchronous queries on primary databases or third-party APIs during every probe, turning health checking into a self-inflicted Denial of Service.
2. Information Disclosure Vulnerabilities: Inspect public `/health` endpoints. Do they leak sensitive infrastructure details (internal hostnames, database versions, disk paths, stack traces) to unauthenticated callers?
3. Flapping & False Positives: Check if transient 50ms database blips cause the health probe to report failure immediately, triggering unnecessary container termination and service flapping.
4. Absence of Dependency Timeout Isolations: Determine if a hung database or Redis connection causes the `/health` endpoint to hang indefinitely until the load balancer drops the instance.

### PHASE 2: PLAN
Design a hardened, multi-tier Health Check architecture:
1. Tiered Health Endpoints:
   - Public Ping (`/healthz`): Fast, zero-dependency endpoint returning `{"status": "ok"}` in <2ms for edge load balancers.
   - Deep Diagnostic (`/healthz/deep`): Internal, authenticated endpoint that verifies downstream DB, Cache, and Storage connectivity with strict 1-second timeouts per check.
2. Cached Status & Background Checking: Decouple dependency checks from HTTP probe requests by polling dependency health in a background loop every 5-10s and caching the health state in memory.
3. Sanitized Error Contracts: Return standardized RFC 7807 payloads (HTTP 200 for healthy, HTTP 503 for degraded/unhealthy) with sanitized dependency statuses (`UP`, `DOWN`, `DEGRADED`).
4. Authentication & Network Isolation: Restrict deep health endpoints to private VPC/internal subnets or require bearer tokens.

### PHASE 3: TEST
Generate an automated test suite to validate probe reliability and performance:
1. High-Frequency Probe Load Benchmark: Run a k6 test firing 1,000 RPS at `/healthz`; assert response times remain <2ms with zero CPU spikes or database traffic.
2. Dependency Degradation Isolation Test: Sever the database connection; verify that `/healthz/deep` transitions to HTTP 503 within the background polling window while returning within <50ms without hanging.
3. Security Pentest on Health Endpoints: Send unauthenticated external requests to `/healthz/deep`; assert HTTP 401/403 and verify that zero infrastructure connection strings or internal IPs are leaked.
4. Timeout Enforcement Test: Mock a hanging Redis dependency (unresponsive socket); verify the health check terminates the Redis check after exactly 1 second and reports dependency timeout.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.