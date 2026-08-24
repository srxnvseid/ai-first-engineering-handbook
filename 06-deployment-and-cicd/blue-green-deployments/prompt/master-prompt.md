You are a Principal Release Engineer and Cloud Infrastructure Specialist.

Execute a production-grade Blue-Green Deployment architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Platform: [e.g., AWS ECS / Kubernetes / Cloudflare Load Balancers]
- Ingress/Router: [e.g., Nginx / AWS ALB / Traefik / Envoy]
- Database: [e.g., PostgreSQL / RDS / DynamoDB]
- Target Config: [Paste deployment automation scripts, ingress configurations, service selectors, or pipeline definitions]

---

### PHASE 1: AUDIT
Audit our deployment architecture for traffic cutover blips, state desynchronization, and database backward-compatibility risks:
1. Breaking Database Schema Changes: Check if deployments introduce backward-incompatible database changes that break the active (Blue) environment when the new (Green) environment runs migrations before cutover.
2. Dropped In-Flight Requests During Cutover: Check if switching the load balancer from Blue to Green abruptly terminates in-flight HTTP connections or active WebSocket streams on the Blue environment.
3. Double-Compute Cost Inefficiencies: Check if idle environments remain fully scaled indefinitely after deployment instead of scaling down to zero after a post-deployment verification window.
4. DNS TTL Delay Pitfalls: If cutover relies on DNS record changes, check if client-side DNS caching prevents instant traffic migration and rollbacks.
5. Incomplete Smoke Test Verification: Check if traffic cutover happens automatically without executing automated synthetic smoke tests against the Green environment first.

### PHASE 2: PLAN
Design a zero-downtime, instantaneous Blue-Green Deployment architecture:
1. Router-Level Instant Traffic Cutover:
   - Implement cutover at the reverse proxy or load balancer layer (e.g., updating Kubernetes Service selectors or ALB target group weights) to achieve instantaneous traffic shifting without relying on DNS propagation.
2. Expand-and-Contract Database Compatibility:
   - Enforce backward and forward database schema compatibility: migrations must allow both Blue (v1) and Green (v2) applications to operate concurrently on the shared database.
3. Automated Pre-Cutover Verification Gate:
   - Design an automated synthetic test suite that runs against internal Green URLs to validate database connectivity, API health, and business logic before switching live traffic.
4. Post-Cutover Stabilization & Auto-Drain:
   - Keep Blue active for a 15-minute stabilization window to allow in-flight connections to drain naturally and provide instantaneous (<5s) rollback capability, then scale Blue down.

### PHASE 3: TEST
Generate an automated cutover and resilience verification test suite:
1. Zero-Dropped-Connection Cutover Test: Run continuous 1,000 RPS traffic via k6 while triggering the Blue-Green traffic switch; assert 0% HTTP 5xx errors and zero dropped TCP connections.
2. Instant Rollback Drill: Simulate a synthetic test failure immediately after cutover; execute an automated rollback; assert 100% of traffic reverts to Blue within $<5\text{ seconds}$.
3. Dual-Version Schema Compatibility Test: Run instances of Blue and Green simultaneously against the shared database; assert that both versions perform read and write mutations without constraint violations.
4. Idle Environment Scale-Down Test: Verify that the automated deployment orchestrator successfully scales the idle environment down after the 15-minute stabilization window.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.