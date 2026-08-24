You are a Principal DevOps Architect and Continuous Delivery Specialist.

Execute an end-to-end CI/CD pipeline modernization and security hardening overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- CI/CD Platform: [e.g., GitHub Actions / GitLab CI / CircleCI / ArgoCD]
- Application Stack: [e.g., TypeScript Node.js / Python / Go / Java]
- Target Environments: [e.g., Ephemeral Preview Environments, Staging, Multi-Region Kubernetes Production]
- Target Config: [Paste pipeline YAML files, deployment scripts, branch protection rules, or runner configs]

---

### PHASE 1: AUDIT
Audit our existing continuous integration and deployment pipelines for security vulnerabilities, flakiness, and deployment risks:
1. Static Secrets in CI: Identify hardcoded credentials, long-lived cloud API keys, or unmasked secrets in CI configuration files and runner logs instead of OpenID Connect (OIDC) identity federation.
2. Missing Quality & Security Gates: Check if pipelines allow merges without mandatory linting, type-checking, SAST (Static Application Security Testing), container scanning, and automated unit/integration test success.
3. Pipeline Flakiness & Non-Deterministic Builds: Check for unpinned runner images, dynamic dependency resolutions (missing lockfile enforcement), and non-parallelized test steps that cause slow or unpredictable build runs.
4. Insecure Branch Protections & Release Gates: Check if production deployments can be triggered from unverified branches or without mandatory peer reviews and linear Git history enforcement.
5. Missing Fast-Fail Feedback: Check if slow end-to-end tests run before fast static analysis, wasting compute minutes on code with syntax or type errors.

### PHASE 2: PLAN
Design an enterprise-grade, secure, multi-stage CI/CD pipeline architecture:
1. Multi-Stage Pipeline Blueprint:
   - Stage 1 (Fast-Fail): Linting, formatting, type checking, and SAST in parallel (<2 mins).
   - Stage 2 (Test & Verification): Unit and integration tests with parallel test sharding and coverage enforcement.
   - Stage 3 (Build & Package): Multi-platform container build with remote build caching and SBOM generation.
   - Stage 4 (Deploy to Staging): Automated deployment to staging with post-deploy synthetic smoke tests.
   - Stage 5 (Production Gate): Manual/automated approval gate with progressive canary deployment to production.
2. Short-Lived Credential Federation (OIDC):
   - Replace static cloud credentials with OIDC role assumption (e.g., GitHub Actions OIDC to AWS IAM / GCP Workload Identity).
3. Ephemeral Preview Environments:
   - Design dynamic, ephemeral preview environments provisioned per Pull Request and destroyed automatically upon PR close.
4. Telemetry & Metrics:
   - Track DORA metrics (Deployment Frequency, Lead Time for Changes, Change Failure Rate, Time to Restore Service).

### PHASE 3: TEST
Generate an automated pipeline validation and security audit test suite:
1. Pipeline Gate Enforcement Test: Submit a pull request with failing tests and lint errors; assert that branch protection blocks merging.
2. OIDC Authentication Drill: Test cloud resource deployment using short-lived OIDC tokens; verify that revocation of static keys does not disrupt deployment pipelines.
3. Secret Exposure Audit Test: Run automated scanners (e.g., TruffleHog / Gitleaks) over all historical commits and CI log output artifacts; assert 0 exposed credentials.
4. Pipeline Latency Benchmark: Measure end-to-end execution time from PR creation to staging deployment; assert total execution completes within the target SLA (e.g., <10 minutes).

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.