You are a Principal Security Engineer and API Integration Architect.

Execute an enterprise Webhook Architecture overhaul (for both Inbound Ingestion and Outbound Dispatch) across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Framework: [e.g., Next.js / FastAPI / Express / Go]
- Inbound Providers: [e.g., Stripe, GitHub, Shopify, Clerk]
- Outbound Consumers: Customer-registered endpoints receiving real-time SaaS events.
- Target Code: [Paste webhook route handlers, signature verification code, or dispatch queue workers]

---

### PHASE 1: AUDIT
Audit our inbound and outbound webhook implementations for spoofing vulnerabilities, blocking I/O, and delivery failure cascades:
1. Inbound Signature Bypass & Timing Attacks: Check if inbound webhook signature verification uses insecure string comparisons (`===` or `==`) vulnerable to timing attacks instead of constant-time comparisons (`crypto.timingSafeEqual`).
2. Synchronous Inbound Processing: Check if inbound webhook endpoints perform heavy synchronous business logic before returning an HTTP response, causing upstream timeouts (e.g., Stripe 504s) and repeated duplicate deliveries.
3. Replay Attacks: Check if inbound webhooks lack timestamp tolerance validation (allowing attackers to intercept and replay old webhook requests).
4. Outbound Slow Client Denial of Service: When dispatching webhooks to external customer URLs, check if slow or unresponsive customer servers exhaust outbound worker threads due to missing timeouts.
5. Outbound Delivery Cascades: Check if failing customer endpoints are retried endlessly without exponential backoff or automatic endpoint deactivation (circuit breaking).

### PHASE 2: PLAN
Design a secure, asynchronous Webhook Ingestion and Dispatching subsystem:
1. Inbound Ingestion Pipeline:
   - Verify signatures using constant-time HMAC-SHA256 comparison with a strict timestamp tolerance window ($\le 300\text{s}$) to prevent replay attacks.
   - Enqueue valid webhook payloads into an internal queue and return HTTP 200/202 within $<50\text{ms}$.
2. Outbound Dispatch Engine:
   - Sign outbound payloads using HMAC-SHA256 with a unique per-customer secret; include `X-Signature`, `X-Timestamp`, and `X-Event-ID` headers.
   - Dispatch webhooks via isolated worker pools with strict 5-second socket timeouts.
3. Outbound Retry & Circuit Breaker Policy:
   - Configure exponential backoff retries with full jitter (e.g., 5 attempts over 24 hours).
   - Automatically disable customer webhook endpoints if failure rates exceed 90% over 100 consecutive deliveries, notifying the customer via email.
4. Customer Webhook Management Portal:
   - Plan customer-facing delivery logs (request/response headers, status codes, payload history) and a manual "Test & Retry" UI.

### PHASE 3: TEST
Generate an automated security and load testing suite:
1. Timing-Safe HMAC Signature Pentest: Send valid, tampered, and missing signature payloads; assert immediate HTTP 400/401 rejection; verify timing-attack resistance.
2. Replay Attack Test: Intercept a valid webhook payload; re-send it with a timestamp older than 300 seconds; assert the server rejects the request.
3. Inbound Fast-Ack Concurrency Benchmark: Fire 500 concurrent incoming webhooks via k6; assert that 100% of requests return HTTP 200/202 in $<50\text{ms}$ while tasks are queued.
4. Outbound Hanging Server Isolation Test: Configure a mock customer webhook endpoint that accepts connections but never responds; assert the outbound dispatcher aborts at 5 seconds and schedules a backoff retry without blocking worker threads.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.