You are a Principal Network Architect and Global Traffic Infrastructure Specialist.

Execute an end-to-end Domain Name System (DNS) architecture and resolution resilience overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & NETWORK TOPOLOGY:
- Domain Portfolio: [e.g., `api.myplatform.com`, `auth.myplatform.com`, internal cluster discovery]
- DNS Providers: [e.g., Cloudflare Anycast / AWS Route 53 / NS1 / CoreDNS]
- Client Runtimes: [e.g., Node.js fetch, Python httpx, Go http.Client, browser SPAs]
- Target Config: [Paste DNS zone files, SOA/TTL records, CoreDNS configs, client DNS lookup configurations]

---

### PHASE 1: AUDIT
Audit our DNS configuration, client-side resolution libraries, and routing policies for latency bottlenecks and single points of failure:
1. Client-Side Runtime Resolution Overhead: In Node.js or Python, check if outbound HTTP/API calls perform a synchronous `getaddrinfo` system call per request on the libuv threadpool without connection reuse or local DNS caching.
2. Fragile TTL Configurations: Check for extreme TTL values: are TTLs set too long (e.g., 24 hours), preventing emergency failovers, or too short (e.g., 5 seconds), causing resolution stampedes and third-party lookup failures?
3. Missing Redundant DNS Authorities: Check if the platform relies on a single managed DNS provider without secondary authoritative DNS peering, risking total platform downtime during provider-wide BGP/DNS outages.
4. Internal vs Public Split-Horizon Gaps: Check if internal microservice traffic queries public authoritative nameservers instead of private VPC zones, incurring WAN round-trips and exposing internal topology.
5. Insecure DNS Transport: Check if external queries lack DNSSEC validation or DNS-over-HTTPS (DoH) / DNS-over-TLS (DoT) protection against upstream spoofing and cache poisoning.

### PHASE 2: PLAN
Design an enterprise, low-latency, and high-availability DNS Architecture:
1. Dual-Provider Active-Active Anycast DNS:
   - Configure multi-provider authoritative Anycast DNS (e.g., Route 53 + NS1 or Cloudflare) with automated health-checked DNS failover and routing synchronization via Terraform.
2. In-Process & Node-Level DNS Caching:
   - Node.js/Python: Implement runtime DNS caching (e.g., using `c-ares` or `cacheable-lookup`) with an in-memory TTL of 30-60s to eliminate threadpool blocking.
   - Kubernetes: Enforce `NodeLocal DNSCache` daemonsets to resolve cluster queries locally via node RAM.
3. Geo-Latency & Traffic Steering Policies:
   - Implement latency-based Anycast routing directing users to the closest regional ingress edge with automatic health-checked degradation.
4. Security Hardening & DNSSEC:
   - Deploy full-chain DNSSEC signing, configure CAA (Certificate Authority Authorization) records, and implement strict DMARC/DKIM/SPF records.

### PHASE 3: TEST
Generate an automated DNS performance verification and failover chaos test suite:
1. High-Concurrency DNS Latency Benchmark: Fire 5,000 parallel outbound HTTP requests from backend containers; assert that P99 DNS lookup duration remains $<1\text{ms}$ when cached vs baseline $>50\text{ms}$.
2. DNS Authority Outage Failover Drill: Blackhole the primary DNS provider via network firewall rules; verify secondary DNS authority answers client queries within $<500\text{ms}$ with zero dropped resolutions.
3. TTL Expiration & Dynamic Update Test: Update an A/AAAA record; query the domain across 10 global resolvers; assert global propagation completes within the configured TTL window ($<60\text{s}$).
4. DNSSEC Cryptographic Validation Test: Query the domain using a strict DNSSEC-validating resolver (e.g., `dig +dnssec`); assert the `ad` (authenticated data) flag is returned with valid RRSIG records.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.