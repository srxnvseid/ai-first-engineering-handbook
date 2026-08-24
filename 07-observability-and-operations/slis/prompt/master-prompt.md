You are a Principal Reliability Engineer and Metrics Instrumentation Specialist.

Execute an enterprise Service Level Indicator (SLI) instrumentation and accuracy overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Ingress/Telemetry: [e.g., Envoy / Nginx Ingress / Cloudflare / OpenTelemetry Collector]
- Backend Framework: [e.g., Go / Python FastAPI / Node.js]
- Telemetry Store: [e.g., Prometheus / Grafana Mimir / Datadog]
- Target Code: [Paste middleware metric collectors, SLI queries, ingress logs]

---

### PHASE 1: AUDIT
Audit our Service Level Indicators for measurement skew, invalid event categorization, and architectural placement errors:
1. Client Error Contamination (4xx vs 5xx): Check if the SLI formula treats user errors (e.g., HTTP 400 Bad Request, 401 Unauthorized, 404 Not Found) as service unreliability, skewing true platform health.
2. Inappropriate Measurement Boundaries: Identify SLIs measured too deep in the stack (e.g., at the database layer) that miss ingress drops, routing failures, or load balancer gateway timeouts.
3. Synthetic / Health-Check Pollution: Check if automated internal health check probes (`/healthz`) or synthetic canaries are counted in the SLI denominator, artificially inflating good request percentages.
4. Streaming Workload SLI Flaws: For SSE/WebSocket workloads, check if the SLI measures only the initial HTTP 200 handshake while failing to measure mid-stream disconnections or Time-To-First-Token (TTFT) latency.
5. Inconsistent Boundary Percentiles: Check if latency SLIs rely on simple averages instead of strict percentile distributions over specific payload classes.

### PHASE 2: PLAN
Design a precise, mathematically rigorous Service Level Indicator (SLI) Framework:
1. Ratio-Based SLI Formulation:
   - Formulate exact PromQL / Datadog queries for all core SLIs:
     * Availability SLI:
       $$\text{SLI}_{\text{avail}} = \frac{\text{sum}(\text{rate}(\text{http\_requests\_total}\{\text{status}!{\sim}\text{"5.."}\}[30\text{d}]))}{\text{sum}(\text{rate}(\text{http\_requests\_total}\{\text{status}!{\sim}\text{"4.."}\}[30\text{d}]))}$$
     * Latency SLI:
       $$\text{SLI}_{\text{latency}} = \frac{\text{sum}(\text{rate}(\text{http\_request\_duration\_seconds\_bucket}\{\text{le}="0.25"\}[30\text{d}]))}{\text{sum}(\text{rate}(\text{http\_request\_duration\_seconds\_count}[30\text{d}]))}$$
2. Perimeter Instrumentation Boundary:
   - Position SLI measurement at the edge load balancer/ingress controller to capture complete client round-trip experiences (including proxy drops and network errors).
3. Filtering Sanitization Rules:
   - Explicitly filter out internal health checks (`user_agent != "Consul-Health"`), load balancer probes, and client-induced 4xx validation errors.
4. AI Streaming SLI Specifications:
   - Define dedicated streaming SLIs: TTFT $< 250\text{ms}$ and Inter-Token Latency (ITL) $< 50\text{ms}$ without mid-stream connection drops.

### PHASE 3: TEST
Generate an automated SLI calculation and edge-case verification test suite:
1. Client 4xx Error Exclusion Test: Send 10,000 HTTP 400 Bad Requests and 10,000 HTTP 200 OKs; assert that the Availability SLI reports $100\%$ availability.
2. Ingress Gateway Timeout Capture Test: Simulate an upstream container freeze causing the ingress reverse proxy to return HTTP 504; assert the SLI captures the failure in the denominator.
3. Health Check Probe Exclusion Test: Flood the service with 50,000 `/healthz` pings; verify that the total SLI request count remains completely unaffected.
4. High-Throughput SLI Query Benchmark: Run the PromQL SLI recording rules over a 30-day data window with 50M data points; assert query execution completes in $<500\text{ms}$.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.