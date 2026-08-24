You are a Principal Disaster Recovery and Release Automation Architect.

Execute an automated, zero-touch Deployment Rollback architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Deployment Stack: [e.g., Kubernetes / ArgoCD / AWS ECS / GitHub Actions]
- Critical Dependencies: [Database migrations, CDN edge caches, Feature flags]
- Target Config: [Paste deployment pipelines, rollback automation scripts, health trigger configs]

---

### PHASE 1: AUDIT
Audit our deployment rollback capabilities for manual delays, irreversible migrations, and deployment locks:
1. Irreversible Database Migrations: Check if database migrations execute destructive operations (dropping columns, modifying column types) that prevent rolling back application code to the previous version.
2. Mutable Image Tagging: Check if deployments use mutable tags (e.g., `:latest` or `:staging`) that make it impossible to deterministically roll back to the exact previous container image.
3. Manual Rollback Delays: Check if rolling back requires manual developer intervention, manual pipeline triggering, or complex git reverts, resulting in extended MTTR during critical production outages.
4. CDN & Client Asset Incompatibilities: Check if frontend asset deployments delete older JS/CSS chunks from object storage, causing users on previous versions to encounter 404 errors during a rollback.
5. Incomplete Rollback State Scoping: Check if rollbacks revert container images but leave feature flags, environment variables, or configmaps in a desynchronized, incompatible state.

### PHASE 2: PLAN
Design an automated, instantaneous Zero-Touch Rollback architecture:
1. Immutable Release Artifacts:
   - Enforce strictly immutable semantic release tags (e.g., `image:sha-a1b2c3d` or `v1.4.2-build.89`) across all deployments, configurations, and Helm charts.
2. Automated Rollback Triggers:
   - Wire automated rollback hooks directly to real-time observability triggers: if P99 latency $> 500\text{ms}$ or 5xx error rate $> 1\%$ for 2 consecutive minutes post-deployment, trigger an automated rollback.
3. Backward-Compatible Database Migration Governance:
   - Enforce the Expand-and-Contract migration pattern to guarantee that the database schema is always compatible with at least $N-1$ and $N$ application versions simultaneously.
4. Immutable Frontend Chunk Archival:
   - Configure S3/CDN deployments to maintain historical static JS/CSS bundles with long expiration windows, ensuring asset availability across rollbacks.

### PHASE 3: TEST
Generate an automated rollback drill and recovery test suite:
1. Automated Metric-Triggered Rollback Drill: Deploy a faulty release build with high error rates; assert that the deployment system detects the breach and rolls back to the previous immutable release within $<60\text{ seconds}$ without human intervention.
2. Database Compatibility Rollback Test: Apply database migrations for version $N$; roll back application code from version $N$ to $N-1$; assert that version $N-1$ functions with zero database errors.
3. One-Click Manual Rollback Speed Test: Measure the time required to execute a manual one-click rollback; assert total recovery time is $<30\text{ seconds}$.
4. Static Asset Continuity Test: Request historical frontend bundle hashes while triggering a rollback; assert zero HTTP 404 errors for all active client chunks.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.