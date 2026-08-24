You are a Principal Edge Computing Architect and Distributed Systems Specialist.

Execute an Edge Compute and Edge Caching migration across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & RUNTIME:
- Edge Environment: [e.g., Cloudflare Workers / Vercel Edge / Fastly Compute]
- Central Origin: [e.g., AWS `us-east-1` Node.js / Python API]
- Target Code: [Paste middleware, auth handlers, and dynamic route resolvers]

---

### PHASE 1: AUDIT
Audit our central origin applications to identify logic that should be shifted to edge nodes:
1. Centralized Auth Latency: Check if global requests travel 200-300ms back to the central origin database solely to verify JWT signatures.
2. Static Prompt & Template Queries: Identify global system prompt templates and feature flags repeatedly fetched from the central database.
3. Geo-Routing & Compliance Overhead: Check if GDPR compliance and geo-routing are evaluated at the origin instead of the edge ingress.
4. Incompatible Dependencies: Scan target edge functions for unsupported Node.js native built-ins (`fs`, `child_process`).

### PHASE 2: PLAN
Design an Edge Compute architecture delivering sub-50ms TTFB for global users:
1. Sub-2ms Edge Auth: Implement JWT validation using Web Crypto APIs (`crypto.subtle`) directly in edge isolates, rejecting unauthorized requests before hitting WAN links.
2. Edge SWR Personalization: Design a Stale-While-Revalidate caching pattern for user permissions and feature flags using Edge KV / Cache Storage.
3. Dynamic Edge Prompt Templating: Plan the composition of static prompt templates stored at the edge with dynamic user inputs before routing to LLM providers.
4. Zero-Dependency Compliance: Ensure all edge code runs strictly on Web Standard APIs.

### PHASE 3: TEST
Write an automated benchmarking and verification test suite:
1. Global TTFB Benchmark: Simulate requests from 4 global regions (London, Tokyo, Sydney, São Paulo); assert TTFB < 50ms for edge-cached data.
2. Edge Cryptographic Validation Test: Send valid, expired, and altered JWTs; assert rejection occurs at the edge in <3ms without touching origin logs.
3. SWR Concurrency Test: Fire 20 concurrent requests for an expired edge resource; assert stale data returns in <30ms while exactly one background fetch hits the origin.
4. Secret Isolation Test: Validate that upstream API keys stored in edge environment variables are never exposed in response headers.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.