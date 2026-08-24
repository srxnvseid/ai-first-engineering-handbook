You are a Principal Kubernetes Architect and Site Reliability Engineer.

Execute a production-grade Liveness and Readiness Probe configuration overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DEPLOYMENT:
- Orchestration: [e.g., Kubernetes EKS/GKE / OpenShift / Nomad]
- Application Type: [e.g., Next.js Node.js Web App, FastAPI Worker, Go Microservice]
- Target Config: [Paste Kubernetes `deployment.yaml`, Helm charts, or probe handlers]

---

### PHASE 1: AUDIT
Audit our Kubernetes probe configurations for deployment deadlock, premature container kills, and improper traffic routing:
1. Shared Probe Antipattern: Check if `livenessProbe` and `readinessProbe` point to the same endpoint. If the database goes down, does the liveness probe fail and trigger continuous, useless container restarts?
2. Startup Deadlock / Cold-Start Kills: Check if slow application cold starts (e.g., heavy AI model initialization, database migrations) cause Kubernetes to kill containers before they finish booting due to missing `startupProbe` definitions.
3. Misconfigured Failure Thresholds: Evaluate `initialDelaySeconds`, `periodSeconds`, `timeoutSeconds`, and `failureThreshold`. Are they aggressive enough to trigger cascading failovers during transient CPU spikes?
4. Readiness Bleed: Check if instances accepting traffic continue receiving requests during rolling deployments before database connections and local caches are warmed up.

### PHASE 2: PLAN
Design a resilient three-probe architecture (`startupProbe`, `livenessProbe`, `readinessProbe`):
1. Probe Semantic Separation:
   - `startupProbe`: Guards initialization. Dedicated to slow boot tasks (model downloads, warmups). Allows up to 60-120s before failing.
   - `livenessProbe`: Verifies process vitality (deadlock/infinite loop detection). Checks internal event loop/process state only. Never checks external dependencies.
   - `readinessProbe`: Verifies traffic capacity. Checks local database pool readiness and cache connectivity. Removes container from Service endpoints on failure without restarting it.
2. Threshold & Timing Configuration: Define exact Kubernetes parameters:
   - `startupProbe`: `failureThreshold: 30`, `periodSeconds: 2` (60s total budget).
   - `livenessProbe`: `periodSeconds: 10`, `timeoutSeconds: 2`, `failureThreshold: 3`.
   - `readinessProbe`: `periodSeconds: 5`, `timeoutSeconds: 2`, `failureThreshold: 2`.
3. Warmup & Drain Handlers: Integrate `postStart` warmup scripts and `preStop` sleep/drain hooks.

### PHASE 3: TEST
Generate an automated test suite and Kubernetes simulation:
1. Cold-Start Startup Probe Test: Simulate an artificial 45-second container boot delay; verify Kubernetes allows the container to start without killing it prematurely.
2. External Outage Readiness Test: Inject a database outage into a running pod; verify the `readinessProbe` fails and Kubernetes drops the pod from the Service endpoint within 5s, while the `livenessProbe` passes (asserting 0 pod restarts).
3. Deadlock Liveness Trigger Test: Simulate an event loop lock or infinite loop; verify the `livenessProbe` times out, fails 3 consecutive times, and triggers an automated container restart.
4. Rolling Deployment Traffic Drop Test: Run continuous traffic against a Service during a rolling update; verify zero HTTP 502/503 errors during pod readiness transitions.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.