You are a Principal Cloud Architect and Infrastructure Security Specialist.

Execute an enterprise Infrastructure as Code (IaC) governance, security, and automation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ECOSYSTEM:
- IaC Tooling: [e.g., Terraform / OpenTofu / Pulumi / AWS CDK]
- Cloud Providers: [e.g., AWS / GCP / Azure / Cloudflare]
- Target Config: [Paste IaC modules, backend configurations, pipeline workflows, or variable definitions]

---

### PHASE 1: AUDIT
Audit our Infrastructure as Code codebase for state drift, security misconfigurations, and blast-radius risks:
1. Monolithic State Files (Blast-Radius Risk): Check if all cloud resources (networking, databases, compute, IAM) reside in a single massive state file, where a change to one component risks corrupting the entire cloud footprint.
2. Unencrypted & Insecure State Storage: Check if state files containing plaintext secrets and database passwords are stored in unencrypted or publicly accessible cloud buckets without state locking.
3. Manual Out-of-Band State Drift: Identify unmanaged cloud resources created via web consoles that cause drift and unexpected overrides during automated `apply` runs.
4. Hardcoded Secrets & Variables: Check for plaintext API keys, passwords, or hardcoded IP ranges committed into IaC repositories.
5. Missing Policy-as-Code Gates: Check if infrastructure pull requests are merged without automated compliance checks (e.g., ensuring S3 buckets are private, security groups block port 22).

### PHASE 2: PLAN
Design a modular, secure, and automated Infrastructure as Code architecture:
1. Layered State Architecture & Blast-Radius Containment:
   - Split monolithic state into decoupled layers:
     * Layer 1: Core Networking & VPC
     * Layer 2: Persistence & Databases
     * Layer 3: Kubernetes & Compute
     * Layer 4: Application Services & DNS
2. Remote State Security & Atomic Locking:
   - Store state in encrypted S3/GCS buckets with server-side KMS encryption, versioning, and atomic state locking (via DynamoDB or native cloud locking).
3. Automated Drift Detection & Reconciliation:
   - Plan scheduled daily CI drift-detection jobs to scan cloud infrastructure against state files and alert on unmanaged manual changes.
4. Policy-as-Code Enforcement (OPA / Checkov):
   - Embed automated compliance scanners into CI pipelines to reject infrastructure code violating security benchmarks.

### PHASE 3: TEST
Generate an automated IaC security scanning and drift validation test suite:
1. Policy-as-Code Compliance Test: Write a Checkov / OPA rule prohibiting public S3 buckets; create a non-compliant bucket definition in a PR; assert CI blocks the PR.
2. State Locking Concurrency Test: Simulate two concurrent `apply` executions against the same state file; assert that the state lock rejects the second execution immediately.
3. Automated Drift Detection Drill: Manually add a tag to a cloud resource via the web console; run the drift detection pipeline; assert that the pipeline detects the drift and flags the mismatch.
4. Idempotency Verification Test: Run `plan` immediately after an `apply`; assert that the execution plan reports `No changes. Your infrastructure matches the configuration.`

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.