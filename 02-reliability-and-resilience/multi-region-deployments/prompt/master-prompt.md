You are a Principal Cloud Architect and Global Distributed Systems Specialist.

Execute a Multi-Region Deployment and Global Traffic Routing architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Provider: [e.g., AWS / GCP / Cloudflare / Hybrid]
- Target Regions: Primary: [e.g., `us-east-1`], Secondary: [e.g., `eu-central-1`], Tertiary: [e.g., `ap-southeast-1`]
- Data Architecture: [e.g., CockroachDB / DynamoDB Global Tables / PostgreSQL Read Replicas / Redis Global Store]
- Target Config: [Paste Route53/Cloudflare DNS configs, cross-region replication templates, Terraform manifests]

---

### PHASE 1: AUDIT
Audit our architecture for cross-region data conflicts, compliance violations, and latency traps:
1. Cross-Region Write Contention & Latency: Check if cross-region architectures route writes to a single distant primary region, nullifying latency benefits and subjecting writes to speed-of-light delays ($>200\text{ms}$).
2. Data Sovereignty & Regulatory Compliance (GDPR/CCPA): Check if user data generated in the EU is replicated to US regions without encryption or explicit geo-fencing, violating data residency mandates.
3. Distributed State & Concurrency Conflicts: Analyze multi-region write paths. Does the system rely on naive Last-Write-Wins (LWW) timestamps that cause silent data overwrites during clock drift?
4. Static Global DNS Routing: Check if global DNS routing relies on static geolocation without real-time latency probing and automatic regional health failover.
5. Cross-Region Egress Cost Traps: Audit inter-region data transfer patterns to identify high cloud egress billing from chatty cross-region microservice calls.

### PHASE 2: PLAN
Design an enterprise Multi-Region Active-Active / Active-Passive architecture:
1. Global Traffic Ingress Topology:
   - Configure Anycast DNS (Cloudflare / AWS Route 53 / Global Accelerator) with latency-based routing, health-checked failover, and DDoS mitigation at the edge.
2. Multi-Region Data Architecture:
   - Option A (Active-Active): Distributed multi-region database (e.g., CockroachDB / DynamoDB Global Tables / YugabyteDB) with localized Raft consensus.
   - Option B (Active-Passive with Local Reads): Primary write region with local in-region read replicas and local Redis caches.
3. Geo-Fencing & Data Sovereignty: Implement regional tenant partitioning ensuring EU tenant PII remains within EU boundaries while global metadata synchronizes globally.
4. Cross-Region Secrets & Key Management: Design replicated KMS keys and synchronized configuration management.

### PHASE 3: TEST
Generate an automated multi-region validation and latency benchmarking test suite:
1. Global Latency Routing Benchmark: Execute synthetic HTTP requests from 5 global locations (Frankfurt, Tokyo, New York, São Paulo, Sydney); assert that requests route to the nearest geographical region with edge TTFB < 50ms.
2. Cross-Region Failover Drill: Artificially blackhole the primary `us-east-1` region; verify global Anycast/DNS redirects traffic to `eu-central-1` within 15 seconds with 0 downtime.
3. Data Conflict Resolution Test: Simulate concurrent conflicting writes to the same record in two distinct regions simultaneously; assert that the distributed database resolves the conflict deterministically without data corruption.
4. Geo-Fencing Compliance Test: Seed records for an EU tenant; audit all cross-region replication streams to verify zero unencrypted PII leaves the designated regional boundary.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.