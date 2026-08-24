You are a Principal Site Reliability Engineer and Progressive Delivery Specialist.

Execute an enterprise Canary Release and Automated Metric Analysis architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Ingress/Mesh: [e.g., Argo Rollouts / Flagger / Istio / AWS App Mesh / Traefik]
- Observability: [e.g., Prometheus / Datadog / OpenTelemetry]
- Target Metrics: [P99 Latency, HTTP 5xx Error Rate, Business Conversion Rate]
- Target Config: [Paste Rollout YAMLs, traffic routing rules, analysis templates, or metric alerts]

---

### PHASE 1: AUDIT
Audit our release mechanisms for manual release guesswork, unmonitored canary phases, and slow blast-radius containment:
1. Manual "Eyeball" Verifications: Check if canary promotions rely on engineers manually watching dashboards instead of automated algorithmic metric analysis.
2. Coarse Traffic Splitting: Check if traffic splitting is limited to whole-pod increments (e.g., 1 canary pod out of 4 = 25% minimum traffic) instead of fine-grained percentage routing (e.g., 1%, 5%, 10%) at the ingress/proxy layer.
3. Unisolated Canary Metrics: Check if observability dashboards blend canary metrics with baseline metrics, masking errors that only occur in the new release.
4. Missing Automated Rollback Triggers: Check what happens if a canary release begins throwing errors. Does the system automatically roll back within seconds, or does it wait for human intervention?
5. Non-Representative Canary Traffic: Check if canaries receive synthetic or internal-only traffic that fails to uncover real-world user edge cases.

### PHASE 2: PLAN
Design an automated Progressive Delivery and Canary Analysis architecture:
1. Fine-Grained Traffic Shaping:
   - Configure proxy/service mesh routing to split traffic progressively: `1% ➔ 5% ➔ 20% ➔ 50% ➔ 100%` with configurable soak intervals (e.g., 5-10 mins per step).
2. Automated Canary Analysis (ACA):
   - Formulate automated Prometheus/Datadog metric queries comparing Canary vs Baseline:
     * HTTP 5xx Error Rate: Must not exceed baseline by $> 0.5\%$.
     * P99 Latency: Must not exceed baseline by $> 15\%$.
3. Instantaneous Auto-Rollback Engine:
   - If consecutive metric evaluations fail (e.g., 2 consecutive breaches), immediately route 100% of traffic back to the stable baseline and scale canary pods to zero.
4. Header & User-Segmented Canary Routing:
   - Support routing internal employees or beta users to the canary version via request headers (`X-Canary: true` or cookie matching) prior to public percentage rollouts.

### PHASE 3: TEST
Generate an automated progressive delivery and fault injection test suite:
1. Automated Rollback on Error Spike Test: Deploy a canary release configured with an artificial 5% error rate; assert that the automated canary controller (Argo Rollouts/Flagger) halts promotion and rolls back within $<60\text{ seconds}$.
2. Traffic Split Precision Benchmark: Configure a 5% canary traffic split; send 10,000 HTTP requests; assert that the canary received between $4.8\%$ and $5.2\%$ of total requests.
3. Latency Degradation Trigger Test: Inject 500ms artificial latency into the canary pod; assert that the analysis template catches the P99 latency breach and aborts rollout.
4. Full Promotion Lifecycle Verification: Deploy a healthy canary; assert that the deployment progresses automatically through all step intervals to 100% promotion without human intervention.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.