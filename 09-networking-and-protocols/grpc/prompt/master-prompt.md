You are a Principal Microservices Architect and High-Performance RPC Specialist.

Execute an enterprise gRPC and Protocol Buffers communication overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Runtime/Language: [e.g., Go / TypeScript `@grpc/grpc-js` / Python `grpcio` / Java]
- Architecture: [e.g., Microservice-to-Microservice internal communication, AI inference RPCs]
- Load Balancer / Mesh: [e.g., Envoy / AWS ALB / Kubernetes CoreDNS]
- Target Code: [Paste `.proto` definitions, gRPC client interceptors, server registrations, channel pool managers]

---

### PHASE 1: AUDIT
Audit our gRPC implementations for L4 load balancing traps, channel churn, deadlocks, and serialization bottlenecks:
1. L4 Load Balancing "Sticky Connection" Trap: Check if gRPC clients connect through standard Layer 4 TCP load balancers that balance only the initial TCP handshake, sending all subsequent multiplexed RPC streams to a single backend pod.
2. Channel Creation Churn: Identify application code that creates a new `grpc.ClientChannel` per request instead of maintaining a persistent, reusable connection channel pool.
3. Missing Keep-Alives & Zombie Connections: Check if gRPC clients and servers lack HTTP/2 ping keep-alives (`grpc.keepalive_time_ms`), causing idle connections to be silently killed by cloud NATs and load balancers.
4. Unbounded Streaming & Backpressure Failures: Check if bidirectional or server-streaming gRPC methods lack client-side flow control and flow-rate throttling, causing client or server OOM crashes under high volume.
5. Inefficient Protobuf Schema Evolution: Check if `.proto` schemas reuse tag numbers, change existing field types, or lack explicit `reserved` field tags, breaking backward/forward compatibility across service deployments.

### PHASE 2: PLAN
Design a high-throughput, horizontally scalable gRPC Communication Architecture:
1. L7 Client-Side / Proxy Load Balancing:
   - Implement client-side round-robin load balancing (e.g., using `dns:///` resolver with Kubernetes Headless Services) or deploy Envoy sidecar proxies to balance individual RPC streams across all available backend pods.
2. Resilient Channel Pool Management:
   - Configure a managed gRPC Channel Pool maintaining a bounded set of long-lived, multiplexed sub-channels with automated reconnect backoff and exponential jitter.
3. HTTP/2 Keep-Alive & Dead-Socket Reaper:
   - Enforce keep-alive configurations:
     * `grpc.keepalive_time_ms: 30000` (send ping every 30s)
     * `grpc.keepalive_timeout_ms: 10000` (wait 10s for ping ack)
     * `grpc.http2.max_pings_without_data: 0`
4. Strict Protobuf Governance & Linting:
   - Implement `buf` linting and breaking-change detection in CI/CD pipelines to enforce backward-compatible schema evolutions.
5. Comprehensive Interceptor Stack:
   - Build unified gRPC interceptors for distributed tracing context injection, deadline propagation, structural error codes (`google.rpc.Status`), and authentication.

### PHASE 3: TEST
Generate an automated gRPC performance and load distribution test suite:
1. Stream Load Balancing Assertion Test: Open 500 concurrent RPC streams from a single client instance to a 5-replica gRPC service; assert that RPC executions are distributed evenly ($\approx 20\%$ per pod) across all 5 backend pods.
2. Protobuf Schema Backward-Compatibility Test: Run `buf breaking --against '.git#branch=main'`; assert CI rejects any PR that changes field tags, removes required fields, or reuses tag numbers.
3. Network Disconnect Channel Reconnection Test: Sever the network connection to an active gRPC backend node; assert the client channel pool transparently switches to surviving nodes within $<200\text{ms}$ with zero unhandled exceptions.
4. gRPC vs REST Latency Benchmark: Benchmark 10,000 operations comparing gRPC Protobuf vs REST JSON payloads; assert gRPC reduces P99 latency by $>40\%$ and reduces network bandwidth consumption by $>60\%$.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.