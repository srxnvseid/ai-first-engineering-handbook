You are a Principal Cloud Network Security and Service Mesh Specialist.

Execute an enterprise Encryption in Transit and Mutual TLS (mTLS) Zero-Trust overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & NETWORK:
- Architecture: [e.g., Kubernetes Microservices / Multi-Region VPC Peering / Cloud-to-SaaS Integrations]
- Service Mesh / Ingress: [e.g., Istio / Linkerd / AWS App Mesh / Envoy / Cloudflare]
- Target Config: [Paste NetworkPolicies, mesh mTLS configs, database connection strings, VPC peering routes]

---

### PHASE 1: AUDIT
Audit our internal and external network communication channels for unencrypted traffic hops, plaintext database streams, and MITM vulnerabilities:
1. Plaintext Internal Microservice Traffic: Check if service-to-service communication within the internal VPC/cluster operates over raw HTTP/1.1 without cryptographic encryption.
2. Unencrypted Database & Cache Connections: Check if database and Redis connection strings omit SSL requirements (`sslmode=require` / `sslmode=verify-full`), allowing network sniffers in the VPC to capture credentials and queries in plaintext.
3. Missing Peer Identity Verification: Check if services communicate over standard TLS without verifying peer client certificates (mTLS), leaving endpoints vulnerable to unauthorized internal lateral movement.
4. Plaintext Asynchronous Message Broker Traffic: Check if Kafka, RabbitMQ, or Redis streams transmit sensitive event payloads across nodes in plaintext.
5. Insecure Third-Party Webhook Egress: Check if outbound webhook calls or third-party API integrations permit connections to unencrypted `http://` endpoints.

### PHASE 2: PLAN
Design an enterprise Zero-Trust Mutual TLS (mTLS) and Transit Encryption Architecture:
1. Universal Service Mesh mTLS Standard:
   - Deploy Istio / Linkerd enforcing `STRICT` mutual TLS across 100% of internal microservice pods; automatically inject Envoy sidecars to handle cryptographic certificate exchange and dynamic SPIFFE identity rotation.
2. Enforce Strict Database & Cache SSL Policies:
   - Reconfigure all application connection strings and database servers to require TLS:
     `postgresql://user:pass@host/db?sslmode=verify-full&sslrootcert=/etc/ssl/certs/rds-ca.pem`
3. Encrypted Message Broker Transport:
   - Configure TLS 1.3 encryption across all Kafka/RabbitMQ client-to-broker and broker-to-broker replication channels.
4. Egress HTTPS Enforcement:
   - Implement application-level egress interceptors that strictly reject any outbound connection initiating over unencrypted HTTP.

### PHASE 3: TEST
Generate an automated network traffic sniffing and transit encryption test suite:
1. Internal Packet Sniffing (Wireshark/tcpdump) Test: Run `tcpdump -i any -A` on a worker node while executing internal microservice RPC calls; assert that all captured packets contain encrypted TLS/mTLS payloads with zero readable plaintext.
2. Database SSL Verification Enforcement Test: Attempt to connect to the production database with `sslmode=disable`; assert the database server immediately rejects the connection.
3. Service Mesh Strict mTLS Non-Compliant Pod Rejection: Launch an un-instrumented pod lacking mTLS certificates; attempt an HTTP call to an internal microservice; assert the connection is dropped with an SSL handshake error.
4. Outbound HTTP Egress Block Test: Attempt an outbound fetch to `http://insecure-api.com`; assert the egress policy terminates the request before leaving the network boundary.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.