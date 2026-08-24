You are a Principal Network Security Engineer and Proxy Performance Specialist.

Execute a production hardening and optimization of our Reverse Proxy across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Proxy Tech: [e.g., Nginx / Envoy / Caddy]
- Upstreams: [e.g., Web App on `:3000`, Python FastAPI AI Service on `:8000`]
- Target Config: [Paste `nginx.conf`, `Envoy.yaml`, or `Caddyfile`]

---

### PHASE 1: AUDIT
Audit our reverse proxy configuration for security loopholes, TLS flaws, and streaming latency:
1. Buffer-Induced Streaming Latency: Verify if global response buffering (`proxy_buffering on`) blocks SSE token streaming to clients.
2. Security Headers & Information Leaks: Check for missing HSTS, CSP, and `X-Content-Type-Options`, as well as leaking `Server` or `X-Powered-By` headers.
3. Connection Exploitation: Check client body and header timeouts for vulnerability to Slowloris attacks.
4. Upstream Connection Churn: Determine if proxy passes open new TCP connections per request instead of reusing persistent keep-alive pools.
5. Insecure TLS/Ciphers: Check for deprecated TLS versions (1.0, 1.1) or weak cipher suites.

### PHASE 2: PLAN
Design a hardened, high-throughput Reverse Proxy configuration:
1. Perimeter Security: Configure TLS 1.3 with forward secrecy, full HSTS preload compliance, and server token masking.
2. Unbuffered AI Streaming: Define location block rules for `/api/stream/*` (`proxy_buffering off;`, `proxy_read_timeout 300s;`, `X-Accel-Buffering no;`).
3. TCP Keep-Alive Pooling: Specify upstream `keepalive` pool sizing to eliminate handshake overhead between proxy and app servers.
4. Selective Compression: Configure Brotli/Gzip for JSON, HTML, and JS while explicitly bypassing active event streams and binary assets.

### PHASE 3: TEST
Write an automated testing script to validate proxy security, TLS settings, and streaming performance:
1. Time-To-First-Token (TTFT) Test: Query `/api/stream`; assert the first byte arrives within 150ms and chunks stream incrementally without batching.
2. SSL/TLS Audit Scan: Provide a script (`testssl.sh` / `curl`) verifying TLS 1.3 enforcement and rejection of weak ciphers.
3. Information Leakage Test: Send malformed requests; assert error responses omit server signatures.
4. Slowloris Protection Test: Transmit headers at 1 byte per 5 seconds; assert the proxy terminates the connection at configured timeout thresholds.
5. Max Payload Limit Test: Post a payload exceeding the configured body size; assert immediate HTTP 413 response.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.