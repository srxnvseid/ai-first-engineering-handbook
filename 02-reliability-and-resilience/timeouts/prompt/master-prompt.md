You are a Principal Systems Performance and Reliability Engineer.

Execute an end-to-end Timeout Architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Runtime/Language: [e.g., Node.js / Python Asyncio / Go]
- Upstream Ingress: [e.g., Cloudflare, Nginx, AWS ALB]
- Downstream Calls: [e.g., LLM APIs, Vector Stores, Third-Party Microservices, PostgreSQL]
- Target Code: [Paste HTTP client configurations, database pool setups, route handlers]

---

### PHASE 1: AUDIT
Audit our codebase for missing, unbounded, or misaligned timeouts that cause system hangs:
1. Unbounded Network Calls: Identify raw `fetch`, `axios`, `httpx`, or database calls lacking explicit timeout configurations (defaulting to socket timeouts of several minutes or infinity).
2. Timeout Layering Inversions: Check for timeout inversion antipatterns (e.g., frontend timeout is 5s, API gateway timeout is 10s, backend timeout is 30s, allowing the backend to waste compute on requests the user already abandoned).
3. Missing Context & Cancellation Propagation: Check whether client disconnections cancel in-flight backend database queries or LLM streams via `AbortController` (Node.js) or `context.Context` (Go).
4. Granularity of Timeout Types: Identify whether timeouts distinguish between Connection Timeout (TCP/TLS handshake), Socket/Read Timeout (idle time between data chunks), and Total Request Deadline.

### PHASE 2: PLAN
Design a hierarchical, end-to-end Deadline Propagation and Timeout framework:
1. Timeout Budget & SLA Matrix: Define explicit timeout limits across every layer:
   - Edge/CDN Gateway: 300s (for SSE streaming), 15s (standard REST).
   - Ingress/Reverse Proxy: 10s.
   - Internal RPC / REST: 3s.
   - Database / Cache Queries: 500ms - 2s.
2. Context Cancellation Architecture: Implement end-to-end cancellation propagation (`AbortSignal` / `context.WithTimeout`) where downstream calls immediately abort when an upstream client drops or times out.
3. Resource Cleanup Protocols: Plan cleanup hooks to release database connection pool slots, clear in-memory buffers, and abort background child tasks on timeout.
4. Client Error Taxonomy: Define RFC 7807 error responses for HTTP 504 Gateway Timeout and HTTP 408 Request Timeout.

### PHASE 3: TEST
Generate an automated test suite to validate timeout enforcement and resource reclamation:
1. Socket Hang Simulation Test: Use Toxiproxy or mock servers to simulate a downstream socket that accepts connections but never transmits data; assert the client cleanly aborts at the configured read timeout.
2. Context Propagation & Query Cancellation Test: Initiate a slow database query via an HTTP request; disconnect the client after 100ms; assert the database process receives a `query_canceled` signal and frees the pool slot.
3. Timeout Hierarchy Test: Trigger a slow downstream dependency; verify the inner timeout fires before the outer gateway timeout, returning a clean 504 error instead of an untracked network drop.
4. Memory Leak Verification: Run 1,000 timed-out requests in rapid succession; assert zero retained memory or unclosed connection sockets.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.