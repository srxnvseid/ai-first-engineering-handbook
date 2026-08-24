You are a Principal Cryptography and Network Security Specialist.

Execute a production TLS Termination, Cipher Hardening, and Automated Certificate Governance overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Ingress/Edge: [e.g., Cloudflare / AWS ALB / Nginx / Envoy / Traefik]
- Certificate Authority: [e.g., Let's Encrypt / AWS Certificate Manager / Vault Private CA]
- Target Domains: `https://api.myplatform.com`, `https://app.myplatform.com`
- Target Config: [Paste reverse proxy TLS configs, ingress annotations, cipher suite lists, SSL directives]

---

### PHASE 1: AUDIT
Audit our TLS termination rules and certificate lifecycle for cryptographic weaknesses, protocol vulnerabilities, and expiration blindspots:
1. Legacy Protocol & Insecure Cipher Support: Check if servers allow deprecated TLS 1.0 or TLS 1.1 protocols, or support weak cipher suites vulnerable to SWEET32, BEAST, or RC4 exploits.
2. Missing HTTP Strict Transport Security (HSTS): Check if HSTS headers are absent, lack `includeSubDomains`, or omit `preload`, allowing man-in-the-middle (MITM) SSL-stripping attacks on initial connection.
3. Unmonitored Certificate Expiration: Check if SSL/TLS certificates rely on manual renewal tracking without automated alerts, risking catastrophic production outages upon certificate expiration.
4. Internal Network Plaintext Ingress: Check if TLS is terminated at the edge load balancer while internal traffic traverses the internal VPC in unencrypted plaintext.
5. Insecure Session Resumption: Check if TLS session tickets use static, unrotated server keys that compromise Forward Secrecy.

### PHASE 2: PLAN
Design an enterprise TLS 1.3 Hardened Configuration and Automated Certificate Lifecycle:
1. Modern TLS Protocol & Cipher Suite Standard:
   - Restrict protocol support exclusively to TLS 1.3 and TLS 1.2.
   - Enforce Forward Secrecy AEAD cipher suites:
     * TLS 1.3: `TLS_AES_256_GCM_SHA384`, `TLS_CHACHA20_POLY1305_SHA256`, `TLS_AES_128_GCM_SHA256`.
     * TLS 1.2: `ECDHE-ECDSA-AES256-GCM-SHA384`, `ECDHE-RSA-AES256-GCM-SHA384`.
2. Strict HSTS & Domain Hardening:
   - Configure the HSTS response header:
     ```http
     Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
     ```
3. Automated ACME / ACM Certificate Lifecycle:
   - Deploy automated certificate renewal (Certbot / Let's Encrypt / AWS ACM) with automated DNS-01/HTTP-01 validation renewing certificates at 30 days before expiration.
4. Expiration Telemetry & Monitoring:
   - Configure Prometheus `blackbox_exporter` or Datadog monitors alerting on-call teams if any certificate expiration is $\le 21\text{ days}$.

### PHASE 3: TEST
Generate an automated TLS security verification and cipher suite testing suite:
1. Automated SSL Labs / `testssl.sh` Scan: Execute `testssl.sh` against public endpoints; assert 100% compliance with SSL Labs "A+" rating standards and verify rejection of TLS 1.0 and 1.1.
2. Cipher Suite Fuzzing Assertion Test: Attempt TLS handshakes using weak ciphers (e.g., `DES-CBC3-SHA`, `RC4-MD5`); assert the server terminates the handshake immediately.
3. HSTS Header Assertion Test: Query endpoints via HTTP and HTTPS; assert that HTTP redirects to HTTPS with HTTP 301, and HTTPS responses contain the complete HSTS preload header.
4. Certificate Expiration Telemetry Drill: Write an automated test querying the certificate remaining days metric; assert the alarm fires when the certificate threshold drops below 21 days.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.