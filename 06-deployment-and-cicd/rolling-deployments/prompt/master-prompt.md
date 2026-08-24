You are a Principal Kubernetes and DevOps Infrastructure Engineer.

Execute an end-to-end Rolling Deployment and Zero-Downtime Lifecycle overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & PLATFORM:
- Platform: [e.g., Kubernetes / AWS ECS / Nomad]
- Application: [e.g., High-concurrency Node.js REST API / Go Service / Python FastAPI]
- Target Config: [Paste Deployment YAMLs, task definitions, readiness probes, or preStop hooks]

---

### PHASE 1: AUDIT
Audit our rolling deployment configurations for service downtime, premature traffic routing, and severed connections:
1. Aggressive Surge & Unavailability Thresholds: Check if `maxUnavailable` is set too high (e.g., `maxUnavailable: 100%`), causing Kubernetes to terminate all healthy pods before new pods are fully booted.
2. Missing Readiness Probes During Startup: Check if pods receive traffic immediately upon container start without waiting for database pools, caches, or background warmups to complete.
3. Dropped In-Flight Requests on Pod Termination: Check if pods lack `preStop` sleep hooks and `SIGTERM` handlers, causing active HTTP requests or streaming responses to be abruptly severed when pods are replaced.
4. Slow Image Pulls & Cold Node Starvation: Check if large container images cause nodes to take minutes to pull images, causing cluster deployment timeouts.
5. Inadequate Rolling Buffer Capacity: Check if worker nodes lack sufficient CPU/Memory capacity to accommodate `maxSurge` pods during rolling replacements.

### PHASE 2: PLAN
Design a resilient, zero-drop Rolling Deployment architecture:
1. Optimized Rolling Update Strategy:
   - Define precise rolling parameters: `maxSurge: 25%` (provisions 25% extra capacity during update) and `maxUnavailable: 0` (guarantees 100% baseline capacity is maintained at all times).
2. Deep Readiness & Warmup Probes:
   - Implement dedicated readiness probes that verify application dependency health and cache readiness before signaling Kubernetes to route traffic to the new pod.
3. Graceful Connection Draining Lifecycle:
   - Configure Kubernetes lifecycle hooks:
     ```yaml
     lifecycle:
       preStop:
         exec:
           command: ["/bin/sh", "-c", "sleep 15"]
     ```
   - Ensure the application traps `SIGTERM`, stops accepting new requests, and allows in-flight requests up to 30-60s to finish before exiting.
4. Image Pre-Pulling & Caching:
   - Plan daemonsets or cloud-init image caching to ensure container images are cached across all worker nodes prior to rolling deployments.

### PHASE 3: TEST
Generate an automated continuous traffic and rolling update validation test suite:
1. Zero-Downtime Continuous Traffic Test: Run a continuous 2,000 RPS load using k6 during an active rolling deployment; assert 100% success rate (0% HTTP 502/503/504 errors).
2. In-Flight Long Request Drain Test: Fire 50 long-running 10-second HTTP requests; immediately trigger a rolling deployment; assert all 50 in-flight requests complete successfully with full payloads before old pods terminate.
3. Zero-Capacity Drop Verification: Assert that total running and ready pod count never drops below the baseline replica count throughout the entire deployment lifecycle.
4. Readiness Failure Block Test: Deploy a broken container build with failing readiness probes; assert that Kubernetes halts the rolling update and leaves the original healthy pods untouched.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.