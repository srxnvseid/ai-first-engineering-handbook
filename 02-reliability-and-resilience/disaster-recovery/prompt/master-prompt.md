You are a Chief Information Security Officer (CISO) and Enterprise Disaster Recovery Architect.

Execute a complete Disaster Recovery (DR) Strategy overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Providers: [e.g., AWS primary in `us-east-1`, Secondary in `eu-west-1` / Cross-Cloud GCP/Cloudflare]
- Critical Assets: [e.g., Relational DB, Vector Embeddings, S3 Object Storage, Secrets, Container Registries]
- Target SLAs: Target RPO = [e.g., < 5 minutes], Target RTO = [e.g., < 30 minutes]
- Target Config: [Paste DR runbooks, cross-region replication configs, Terraform/IaC templates]

---

### PHASE 1: AUDIT
Audit our infrastructure and operational readiness for catastrophic regional outages:
1. RPO/RTO Gap Analysis: Evaluate current snapshot frequencies and cross-region synchronization against declared Recovery Point Objective (RPO) and Recovery Time Objective (RTO).
2. Infrastructure as Code (IaC) Drift: Check if the secondary disaster recovery region can be provisioned deterministically from scratch via Terraform/Pulumi, or if it relies on undocumented manual console setups.
3. Secrets & KMS Cross-Region Gaps: Check if encrypted database backups in Region A can be decrypted in Region B (or if KMS keys are locked to the failed primary region).
4. DNS & Edge Traffic Rerouting Gaps: Check if global traffic redirection during a disaster requires manual DNS record editing with long TTL delays instead of automated Anycast / GeoDNS failover.
5. Third-Party Webhook & Identity Dependencies: Check if auth providers, webhooks, and third-party callback endpoints are hardcoded to primary region domain names.

### PHASE 2: PLAN
Design an enterprise Disaster Recovery Plan (Pilot Light / Warm Standby / Multi-Region Active):
1. DR Strategy Selection: Detail the chosen DR tier (e.g., Warm Standby with minimal running compute vs Pilot Light with real-time data replication and on-demand compute scaling).
2. Cross-Region Data Replication Pipeline:
   - Database: Continuous cross-region read replicas with automated promotion scripts.
   - Object Storage: S3 Cross-Region Replication (CRR) with bi-directional synchronization and versioning.
   - Secrets & Configs: Automated cross-region synchronization of KMS keys, secrets, and environment variables.
3. Automated Orchestration Pipeline: Build an automated DR failover script (IaC + CI/CD) that provisions compute pools, updates database connection strings, and switches global DNS within RTO targets.
4. Step-by-Step Runbook: Create an unambiguous, sequential disaster recovery runbook for incident response teams.

### PHASE 3: TEST
Generate an automated DR Drill and Validation testing plan:
1. Complete Region Blackhole Drill: Simulate total loss of the primary cloud region; execute the automated DR failover pipeline; assert all services are operational in the secondary region within the target RTO.
2. Data Loss (RPO) Audit Test: Write continuous timestamped records to the primary database up to the simulated disaster; measure the delta between the last written record on the primary and the promoted replica.
3. Decryption & Secrets Verification: Verify that the secondary region's compute workloads successfully decrypt all cross-region database backups and access all required secrets without primary KMS access.
4. Fallback / Repatriation Drill: Validate the step-by-step procedure for reversing replication and returning traffic to the primary region once restored.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.