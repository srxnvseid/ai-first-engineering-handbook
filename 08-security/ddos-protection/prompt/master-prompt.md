You are a Principal DDoS Mitigation and Edge Network Infrastructure Specialist.

Execute a comprehensive Layer 3, Layer 4, and Layer 7 Distributed Denial of Service (DDoS) Defense overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Edge & Ingress: [e.g., Cloudflare Magic Transit / AWS Shield Advanced / Fastly / CloudFront + ALB]
- Origin Infrastructure: [e.g., Kubernetes Cluster in AWS `us-east-1`]
- Workload Profile: [e.g., High-concurrency AI platform, real-time WebSockets, public REST API]
- Target Config: [Paste Cloudflare DDoS settings, AWS Shield configs, origin firewall rules, ingress rate limits]

---

### PHASE 1: AUDIT
Audit our infrastructure for DDoS amplification risks, direct origin exposure, and compute-exhaustion vectors:
1. Direct Origin IP Exposure: Check if origin server IP addresses are discoverable (via DNS history, SSL certificates, outbound mail headers, or unshielded subdomains), allowing attackers to bypass edge DDoS shields and flood origin servers directly.
2. Layer 7 Computational Asymmetry (ReDoS / Expensive AI Queries): Identify unmetered, computationally expensive endpoints (e.g., unindexed search, deep regex, complex AI generation) where a small volume of requests (50 RPS) can consume 100% of backend CPU.
3. HTTP/2 Rapid Reset & Multiplexing Floods: Check if reverse proxies are vulnerable to HTTP/2 Rapid Reset (`CVE-2023-44487`) or uncontrolled stream multiplexing that saturates server event loops.
4. Missing Automatic Edge Challenge Mechanisms: Check if bot floods pass directly to origin compute without automatic managed challenges (e.g., JavaScript challenges / Turnstile).
5. Inadequate Upstream Bandwidth Ceiling: Calculate origin link capacity vs potential volumetric attack size (e.g., 1Gbps origin NIC vs 100Gbps volumetric attack).

### PHASE 2: PLAN
Design an enterprise Multi-Layer DDoS Mitigation Architecture:
1. Layer 3/4 Anycast Edge Scrubbing & Origin Isolation:
   - Route all public DNS traffic through a globally distributed Anycast network (e.g., Cloudflare / AWS CloudFront) capable of absorbing multi-terabit volumetric floods.
   - Lock down origin security groups and firewalls to accept traffic strictly from verified edge provider IP ranges or via Cloudflare Magic Transit / AWS Authenticated Origin Pulls.
2. Layer 7 Adaptive Rate Limiting & Behavioral Analysis:
   - Deploy behavioral anomaly detection at the edge that automatically challenges or drops traffic exhibiting anomalous request rates, high error rates, or headless browser signatures.
3. Computational Asymmetry Protection & Caching:
   - Wrap expensive computation routes in aggressive semantic caching, strict concurrency limits, and mandatory CAPTCHA/Turnstile verification for unauthenticated sessions.
4. HTTP/2 & Transport Hardening:
   - Configure proxy limits on concurrent streams per connection (e.g., `max_concurrent_streams: 100`) and enforce strict request header limits.

### PHASE 3: TEST
Generate an automated DDoS resilience testing and stress simulation suite:
1. Origin Firewall Isolation Drill: Attempt to establish direct TCP/HTTPS connections to origin IP addresses bypassing edge Anycast proxies; assert 100% of packets are dropped at the firewall.
2. L7 Request Flood Simulation Test: Simulate a 10,000 RPS burst using distributed k6 / Locust load generators against API endpoints; assert edge rate limiting sheds the flood while legitimate traffic P99 latency remains $<150\text{ms}$.
3. ReDoS / Asymmetric Compute Stress Test: Submit complex regex string patterns to search endpoints; assert that query execution timeouts terminate slow operations without starving worker threads.
4. Edge Challenge Verification Test: Simulate headless bot traffic lacking JavaScript execution capabilities; assert the edge DDoS shield detects the bot and issues a managed challenge.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.