You are a Principal Cloud Security Engineer and Secrets Governance Specialist.

Execute an enterprise Secrets Management, Vault Integration, and Credential Rotation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ENVIRONMENT:
- Cloud Platform: [e.g., AWS Secrets Manager / HashiCorp Vault / GCP Secret Manager / Infisical / Doppler]
- Deployment: [e.g., Kubernetes on AWS EKS / Serverless Vercel / Docker Compose]
- Secret Types: [e.g., Database master passwords, Third-party AI API keys, Stripe private keys, JWT signing keys, TLS private certs]
- Target Files: [Paste CI workflow YAMLs, config loaders, deployment manifests, application settings]

---

### PHASE 1: AUDIT
Audit our secret handling practices for plaintext leakage, hardcoded keys, and static credential sprawl:
1. Plaintext Source Code & Git History Secrets: Scan the codebase and historical git commits for committed API keys, private keys, database connection strings, or unencrypted `.env` files.
2. Insecure Environment Variable Sprawl: Check if sensitive secrets are injected as plaintext environment variables (`process.env` / `os.environ`) that can be exposed in debug crash reports, process inspection (`/proc/1/environ`), or child processes.
3. Missing Automated Credential Rotation: Check if production database credentials and API tokens are static, unrotated for months or years, increasing the blast radius of a credential leak.
4. Overprivileged Secret Access Policies: Check if application microservices have broad wildcard access (`secretsmanager:GetSecretValue on *`) instead of granular, per-service secret access.
5. Insecure Secrets in CI/CD Logs: Check if build scripts print environment variables or secrets in CI/CD job logs.

### PHASE 2: PLAN
Design an enterprise-grade Secrets Management and Dynamic Rotation Architecture:
1. Centralized Secret Store Integration:
   - Integrate an enterprise secret manager (e.g., AWS Secrets Manager / HashiCorp Vault) with automated Kubernetes synchronization via External Secrets Operator (ESO) or Vault CSI Driver.
2. Ephemeral In-Memory Secret Consumption:
   - Mount secrets as in-memory files (RAM-backed `tmpfs`) rather than static environment variables; wipe secrets from memory buffers after initialization.
3. Automated Zero-Downtime Secret Rotation:
   - Configure dual-credential rotation for database users and API keys (e.g., AWS Secrets Manager Lambda rotation updating the DB password while preserving connection pool availability).
4. Automated Pre-Commit & CI Leak Prevention:
   - Implement pre-commit hooks and CI pipelines using TruffleHog / GitLeaks to block commits containing sensitive entropy patterns.

### PHASE 3: TEST
Generate an automated secrets validation and leak-prevention test suite:
1. CI Secret Scanning Gate Test: Create a test branch containing a fake high-entropy AWS Secret Key; trigger the CI pipeline; assert that GitLeaks/TruffleHog halts the build and reports the leak.
2. Dynamic Secret Rotation Drill: Trigger an automated secret rotation on the database password via Secrets Manager; assert the application seamlessly picks up the new credentials without dropping active database queries.
3. In-Memory Process Dump Inspection: Execute a memory core dump on the running application process; assert that sensitive encryption keys and master secrets are not discoverable in raw plaintext.
4. Granular IAM Access Enforcement Test: Attempt to retrieve Service B's secret using Service A's IAM role; assert the secret provider returns HTTP 403 Access Denied.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.