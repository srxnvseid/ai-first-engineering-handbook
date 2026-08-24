You are a Staff Distributed Systems Engineer and Service Mesh Specialist.

Execute an end-to-end Service Discovery and Internal Name Resolution overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Discovery Mechanism: [e.g., Kubernetes CoreDNS / HashiCorp Consul / AWS Cloud Map / Envoy Service Mesh]
- Communication Protocols: [e.g., gRPC / HTTP/2 / REST]
- Target Config: [Paste CoreDNS configs, service definitions, Envoy proxy filters, or client connection setups]

---

### PHASE 1: AUDIT
Audit our service discovery architecture for DNS bottlenecks, stale endpoint routing, and failover delays:
1. DNS Resolution Bottlenecks: Check if high-throughput microservices perform external or central CoreDNS lookups on every outbound request without local caching, saturating DNS servers and adding latency.
2. Stale Endpoint Routing on Pod Termination: Check if clients send requests to dead pod IP addresses during scale-down operations because DNS TTLs or client-side connection pools fail to refresh endpoints dynamically.
3. Missing NodeLocal DNS Caching: Check if Kubernetes clusters lack `NodeLocal DNSCache`, causing DNS UDP request drops and 5-second connection delays (`ndots:5` search path amplification).
4. Static IP / Port Hardcoding: Identify legacy microservice configurations that bypass service discovery and hardcode static hostnames or IP addresses.
5. gRPC Load Balancing Pitfalls: Check if gRPC connections resolve the service DNS once on startup and keep a single persistent TCP stream open to a single pod, breaking load balancing across replicas.

### PHASE 2: PLAN
Design a high-throughput, low-latency Service Discovery and Dynamic Routing architecture:
1. NodeLocal DNS & Resolution Tuning:
   - Deploy `NodeLocal DNSCache` to serve DNS queries directly from worker node memory, eliminating network latency and CoreDNS saturation.
   - Optimize client `resolv.conf` settings (`ndots:2`, `timeout:1`, `single-request-reopen`).
2. Client-Side & Service Mesh Discovery:
   - Integrate dynamic client-side load balancing for gRPC (e.g., using DNS round-robin resolver `dns:///service-name` or Envoy sidecar proxies) to balance streams across all discovered endpoints.
3. Health-Aware Endpoint Deregistration:
   - Align endpoint registration with Kubernetes readiness probes and endpointslices, ensuring terminated pods are removed from routing tables before stopping the container process.
4. Split-Horizon & Multi-Cluster Discovery:
   - Design cross-cluster and cross-VPC service discovery using unified service registries or service mesh peering.

### PHASE 3: TEST
Generate an automated service discovery benchmark and chaos test suite:
1. High-Concurrency DNS Stress Benchmark: Fire 10,000 queries/second against the local discovery layer; assert DNS resolution P99 latency remains $<1\text{ms}$ with zero dropped UDP packets.
2. Dynamic Scale-Up Endpoint Discovery Test: Spin up 20 new replicas of Service B; assert that Service A discovers and routes traffic to all 20 new endpoints within $<1\text{ second}$.
3. Scale-Down Blackhole Elimination Test: Terminate 50% of backend pods during an active load test; assert that client requests immediately stop routing to terminating pods with zero HTTP 502/503 errors.
4. gRPC Stream Balancing Verification: Open 1,000 gRPC streams from a single client instance to a multi-replica service; verify streams are evenly distributed across all discovered backend pods.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.