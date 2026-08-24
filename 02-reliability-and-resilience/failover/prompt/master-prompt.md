You are a Principal Cloud Infrastructure Architect and High Availability Specialist.

Execute an end-to-end Automated Failover architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & TOPOLOGY:
- Topology: [e.g., Active-Passive / Active-Active Multi-Cluster]
- Infrastructure: [e.g., AWS RDS Multi-AZ, Redis Sentinel/Cluster, Cloudflare Load Balancer, Kubernetes Cluster Pair]
- Target Config: [Paste DNS routing policies, database replication configs, failover scripts]

---

### PHASE 1: AUDIT
Audit our failover mechanisms for split-brain risks, data loss windows, and failover lag:
1. Split-Brain Vulnerabilities: Check if automated failover mechanisms can result in two primary instances accepting writes simultaneously during network partitions, causing irrecoverable data divergence.
2. Replication Lag & Data Loss: Analyze database replication synchronization. During an ungraceful failover, how many seconds/minutes of committed writes are lost due to asynchronous replication lag?
3. Unvalidated Health Triggers: Check if transient network blips trigger premature failover to cold standby instances, resulting in unnecessary downtime and data desynchronization.
4. Hardcoded Endpoint Coupling: Check if application connection strings point to static hostnames/IPs instead of dynamic DNS records, proxy endpoints, or virtual IPs.
5. Failback Blindspots: Evaluate the recovery plan: what happens when the failed primary returns online? Does it safely rejoin as a replica or corrupt state?

### PHASE 2: PLAN
Design an enterprise Automated Failover and Consensus architecture:
1. Consensus & Quorum Design: Implement quorum-based leader election (e.g., Raft, Redis Sentinel, or Managed Cloud Multi-AZ) requiring majority node consensus ($N/2 + 1$) before promoting standbys.
2. Zero-Touch Database Failover: Plan automatic primary promotion with automated DNS endpoint redirection (CNAME swap / Virtual IP takeover) within <30 seconds.
3. Fencing & STONITH Mechanisms: Design node fencing (Shoot The Other Node In The Head) to forcefully isolate and terminate unresponsive primaries before promoting secondary nodes.
4. Application Reconnection Resilience: Configure client-side connection pools with aggressive reconnection backoff, DNS cache TTL reduction (TTL $\le 5\text{s}$), and TCP keep-alives.

### PHASE 3: TEST
Generate a chaos engineering failover test suite:
1. Primary Hard-Kill Failover Test: Execute a hard termination (`kill -9` / instance shutdown) on the primary database during active writes; measure Time-To-Recovery (TTR) and verify the secondary promotes to primary within 30s.
2. Split-Brain Partition Simulation: Isolate the primary node via iptables network partition; verify that the quorum mechanism promotes the secondary while the isolated primary fences itself from accepting writes.
3. DNS / Endpoint Propagation Test: Measure client application recovery time following a DNS CNAME failover swap; assert connection pools establish connections to the new primary within 5 seconds.
4. Replication Data Integrity Audit: Insert 1,000 sequential records under load right up to the failover event; audit the promoted primary to calculate exact data loss (RPO).

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.