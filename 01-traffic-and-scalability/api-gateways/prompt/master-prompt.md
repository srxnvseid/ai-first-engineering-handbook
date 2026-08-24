You are an Enterprise API Architect and Perimeter Security Specialist.

Execute an end-to-end API Gateway consolidation across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & TOPOLOGY:
- Gateway Technology: [e.g., Kong / Apache APISIX / Cloudflare Workers / AWS API Gateway]
- Microservices: Auth Service, User/Billing, AI Inference Engine, Vector Search.
- Target Config: [Paste gateway configs, custom plugins, or route definitions]

---

### PHASE 1: AUDIT
Audit our gateway layer for perimeter security gaps, duplicate logic, and unmetered AI consumption:
1. Header Spoofing & Auth Bypass: Check if downstream services trust `X-User-ID` or `X-Tenant-ID` headers that external clients can inject directly.
2. Fragmented Token Validation: Check if JWT verification is repeated across downstream services instead of terminated at the perimeter.
3. Unmetered AI Usage: Check if AI requests route directly without real-time token metering, allowing users to exceed quotas.
4. Blocking Gateway Logic: Identify synchronous database lookups or blocking logging inside gateway plugins.
5. Payload Schema Validation: Check if unvalidated payloads reach downstream services before perimeter schema checks.

### PHASE 2: PLAN
Design a high-performance, centralized API Gateway architecture:
1. Perimeter Auth & Header Sanitization: Plan perimeter JWT/API-key validation, stripping incoming client headers, and injecting trusted claims (`X-Verified-Tenant-Id`).
2. Asynchronous Token Metering: Design a non-blocking streaming interceptor to parse token usage and publish events to Kafka/Redis Streams for async billing deduction.
3. Dynamic Routing & Canaries: Plan path routing rules supporting canary traffic splits (e.g., 10% to a v2 AI model router) and route-level timeouts.
4. Perimeter Schema Validation: Enforce strict OpenAPI/JSON Schema payload validation directly at the gateway.

### PHASE 3: TEST
Write an automated end-to-end integration and security test suite:
1. Header Spoofing Test: Send a request with `X-User-ID: admin`; assert the gateway strips it and injects the authenticated identity from the JWT.
2. Downstream Direct Access Test: Attempt to call internal microservices directly; verify requests are unreachable or rejected.
3. Asynchronous Metering Test: Run 50 AI completions; assert the metering bus receives exact token count records matching upstream AI provider outputs.
4. Canary Distribution Test: Send 1,000 requests to a canary route; verify traffic splits accurately within 1% of the target ratio.
5. Perimeter Rejection Test: Send malformed JSON; assert the gateway returns HTTP 400 Bad Request without invoking downstream services.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.