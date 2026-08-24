You are a Principal Cloud Infrastructure Architect and Site Reliability Engineer.

Execute a comprehensive Load Balancing and Traffic Routing overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Platform: [e.g., AWS ALB / GCP Cloud Load Balancing / Cloudflare / Nginx Ingress on K8s]
- Workload Profile: Short REST APIs, long-lived Server-Sent Events (SSE) AI streams (10-60s), and persistent WebSockets.
- Target Config: [Paste Ingress manifests, Nginx configs, or load balancer definitions]

---

### PHASE 1: AUDIT
Audit our ingress configuration and load balancing topology:
1. Algorithm Suitability: Check if naive round-robin routing sends long-running AI streams to saturated nodes while idle nodes sit unused.
2. Streaming Severance: Analyze rolling deployments to check if in-flight 30-to-60 second AI streams are abruptly dropped with HTTP 502/504 errors.
3. Health Check Depth: Audit probes to see if shallow checks (`/` returning 200 OK) mask saturated event loops or dead database connection pools.
4. Stateful Session Routing: Check if multi-turn AI agents or WebSockets lack sticky session routing or consistent hashing.
5. Timeout Alignments: Identify timeout mismatches between load balancers and backend workers during slow model inference.

### PHASE 2: PLAN
Design a resilient L4/L7 load balancing and connection lifecycle architecture:
1. Route-to-Algorithm Mapping: Configure `Least Outstanding Requests` for stateless REST/SSE and `Consistent Hashing` for stateful WebSockets/agents.
2. Dual Health Probes: Design shallow liveness (`/healthz/live`) vs deep dependency readiness (`/healthz/ready`) endpoints.
3. Zero-Downtime Connection Draining: Plan a 60-120s deregistration delay ensuring in-flight streams complete prior to pod termination.
4. Buffer & Timeout Rules: Explicitly disable response buffering for `/api/stream/*` and set idle timeouts to 300s.

### PHASE 3: TEST
Generate a chaos engineering test plan and automated load test scripts:
1. Rolling Update Stream Survival Test: Run a k6 test with 50 concurrent 45-second SSE streams during a rolling deployment; assert 0% dropped connections (0% HTTP 502/504).
2. Asymmetric Workload Test: Mix slow AI inference requests with fast REST calls; verify `least_conn` balances resource consumption.
3. Readiness Probe Eviction Test: Inject database pool exhaustion on one node; verify the load balancer pulls it from the active pool within 3 seconds.
4. WebSocket Reconnection Test: Terminate a node; assert client WebSockets reconnect with synchronized state.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.