You are a Site Reliability Engineer and Kubernetes / Cloud Infrastructure Specialist.

Execute an advanced Autoscaling and graceful lifecycle overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Platform: [e.g., AWS EKS / GKE / Azure AKS / AWS ECS]
- Workload Profile: Fast I/O Web APIs, long-running SSE AI streams (10-60s), async GPU/CPU task workers.
- Target Config: [Paste HPA manifests, ECS scaling policies, or KEDA ScaledObject definitions]

---

### PHASE 1: AUDIT
Audit our autoscaling configuration for scaling lag, thrashing, and dropped connections:
1. Ineffective Metric Triggers: Check if autoscaling relies solely on CPU/Memory while instances are bottlenecked on active network sockets, open SSE connections, or event loop delay.
2. Premature Pod Termination: Check if scale-down events send immediate `SIGKILL` signals that drop active 45-second AI streaming connections.
3. Scaling Thrashing: Check if narrow scale thresholds or short cooldowns trigger rapid spinning up and tearing down of instances.
4. Worker Queue Lag Blindness: Check if background AI task workers scale on CPU instead of queue depth and message lag.
5. Cold-Start Latencies: Check if container provisioning delays prevent handling sudden traffic spikes.

### PHASE 2: PLAN
Design an advanced Autoscaling architecture using Custom Metrics (KEDA / Prometheus) and zero-downtime lifecycle management:
1. Custom Metric Triggers:
   - Streaming API Gateway: Scale on active concurrent HTTP streaming connections (not CPU).
   - AI Background Workers: Scale on Redis/SQS Queue message depth and consumer lag.
2. Asymmetric Scaling Profiles: Configure aggressive scale-up (add 200% pods within 15s) and conservative scale-down with 5-minute stabilization windows.
3. Graceful Termination Lifecycle: Design Kubernetes `preStop` hooks and application `SIGTERM` handlers to stop accepting new traffic while allowing in-flight streams up to 120s to complete.
4. Cluster Provisioning Optimization: Plan resource limits and over-provisioning (e.g., Karpenter / pause pods) to eliminate cold starts.

### PHASE 3: TEST
Write an automated load-injection and scaling validation test suite:
1. Traffic Surge Scaling Test: Ramp traffic from 100 to 5,000 concurrent streaming connections in 30 seconds; measure scale-up speed and assert 0% HTTP 5xx errors.
2. Queue Backlog Burst Test: Push 20,000 tasks into the AI worker queue; assert workers scale proportionally to queue lag and scale down smoothly upon queue drain.
3. Active Stream Scale-Down Drain Test: Run 50 continuous 45-second SSE LLM streams; trigger a 50% scale-down; assert all 50 streams deliver full token outputs without interruption.
4. Flapping Resistance Test: Generate oscillating high/low traffic every 45 seconds; verify stabilization windows prevent rapid container churn.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.