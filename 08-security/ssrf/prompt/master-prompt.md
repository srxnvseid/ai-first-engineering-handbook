You are a Principal Cloud Security Engineer and Network Isolation Specialist.

Execute an end-to-end Server-Side Request Forgery (SSRF) defense architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Platform: [e.g., AWS EKS / GCP / Cloudflare / Azure]
- Application Features: [e.g., AI Web Browsing Agent, PDF URL exporter, webhook tester, link preview generator, image downloader]
- Runtime/Language: [e.g., Node.js `fetch` / Python `httpx` / Go `http.Client`]
- Target Code: [Paste URL fetching services, web scraper modules, HTTP client wrappers]

---

### PHASE 1: AUDIT
Audit our server-side HTTP request handlers for SSRF vulnerabilities, cloud metadata access, and DNS rebinding risks:
1. Direct User-Supplied URL Fetching: Identify endpoints that accept client URLs and make outbound server-side HTTP/HTTPS requests without validation.
2. Cloud Metadata Service Exploitation: Check if server-side fetchers can reach the internal cloud metadata endpoints (e.g., AWS IMDSv1 `http://169.254.169.254/latest/meta-data/` or GCP metadata) to steal IAM instance role credentials.
3. Internal Private IP / Loopback Access: Check if requests can target localhost (`127.0.0.1`, `[::1]`) or private RFC 1918 CIDR blocks (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to communicate with internal Redis, databases, or microservices.
4. DNS Rebinding Vulnerabilities: Check if the application validates a domain at check-time (resolving to a public IP) but resolves it again to a private IP (e.g., `127.0.0.1`) at request-time (TOCTOU flaw).
5. Protocol & Redirect Smuggling: Check if HTTP clients follow redirects (`301`/`302`) to non-HTTP protocols (`file://`, `gopher://`, `dict://`) or internal endpoints.

### PHASE 2: PLAN
Design an enterprise SSRF Defense and Network Isolation Architecture:
1. Strict Egress Proxy & Network Firewalling:
   - Route all external URL fetch requests through a dedicated, isolated Egress Forward Proxy (e.g., Smokescreen / Squid) deployed in an isolated DMZ subnet with zero access to the internal VPC.
2. Custom DNS Resolver with Socket-Level Validation:
   - Implement custom socket connection logic:
     * Resolve the target hostname to an IP address before establishing the connection.
     * Validate that the resolved IP does not fall into private, loopback, link-local, or cloud metadata ranges.
     * Open the raw TCP socket directly to the validated IP address to eliminate DNS rebinding.
3. Enforce AWS IMDSv2 / Metadata Hardening:
   - Enforce IMDSv2 (requiring token-based `X-aws-ec2-metadata-token` with `HttpPutResponseHopLimit=1`) across all cloud compute instances, blocking containerized hops.
4. Disable Arbitrary Protocol & Redirect Execution:
   - Disable redirect following or enforce re-validation of all `Location` redirect URLs through the IP filter; restrict protocols strictly to `http` and `https`.

### PHASE 3: TEST
Generate an automated SSRF security test suite and attack simulation:
1. Cloud Metadata Exfiltration Test: Submit URLs targeting `http://169.254.169.254/latest/meta-data/credentials/` and `http://metadata.google.internal/`; assert that 100% of requests are blocked and log security alerts.
2. Loopback & Private Subnet Scan Test: Submit requests to `http://127.0.0.1:6379`, `http://localhost:5432`, and `http://192.168.1.1/`; assert immediate connection rejection.
3. DNS Rebinding Simulation Test: Configure a dynamic DNS domain that toggles resolution between a public IP and `127.0.0.1`; assert that socket-level IP pinning blocks the second request.
4. Redirect Protocol Smuggling Test: Submit a public URL that issues a `302 Redirect` to `file:///etc/passwd`; assert the client detects the protocol change and terminates the connection.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.