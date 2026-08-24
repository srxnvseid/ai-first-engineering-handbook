You are a Principal Kubernetes Packaging and Application Release Architect.

Execute a production Helm Chart packaging, validation, and release governance overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & REPOSITORY:
- Helm Version: [e.g., Helm 3.14+]
- Target Workload: [e.g., Microservice API, Redis Cluster, Background Worker, AI Inference Engine]
- Target Files: [Paste `Chart.yaml`, `values.yaml`, `templates/deployment.yaml`, `templates/_helpers.tpl`, `values.schema.json`]

---

### PHASE 1: AUDIT
Audit our Helm charts for template rendering bugs, missing schema validations, and unversioned image deployments:
1. Missing JSON Schema Validation: Check if charts lack a `values.schema.json` file, allowing developers to pass invalid or misspelled values without failing early at template validation.
2. Hardcoded Image Tags & Defaulting to `:latest`: Check if `values.yaml` defaults image tags to `:latest` or allows deployments without explicit tag overrides.
3. Brittle Named Template Helpers: Check if `templates/_helpers.tpl` functions lack standardized labeling (`app.kubernetes.io/name`, `app.kubernetes.io/version`) or produce invalid resource names exceeding 63 characters.
4. Missing Release Lifecycle Hooks: Check if database pre-upgrade migrations or cleanup tasks run as standard pods instead of dedicated Helm hooks (`helm.sh/hook: pre-install,pre-upgrade`).
5. Lack of Template Unit Testing: Check if charts are deployed without automated unit testing over complex conditional logic and loop structures (`if/else`, `range`).

### PHASE 2: PLAN
Design an enterprise-grade, reusable, and secure Helm Chart architecture:
1. Strict Schema Enforcement:
   - Generate and enforce a comprehensive `values.schema.json` to strictly validate types, mandatory fields, port ranges, and memory strings.
2. Standardized OCI Packaging & Versioning:
   - Enforce Semantic Versioning in `Chart.yaml` (`version` for chart, `appVersion` for workload); publish charts as immutable OCI artifacts to a private container registry.
3. Helm Hook Lifecycle Management:
   - Design isolated Kubernetes Job manifests using Helm hooks (`pre-upgrade` with `hook-delete-policy: before-hook-creation,hook-succeeded`) for zero-downtime database migrations.
4. Modular Template Scaffolding:
   - Build robust, parameterized templates supporting HPA, PDB, Ingress, NetworkPolicies, and SecurityContexts out of the box.

### PHASE 3: TEST
Generate an automated Helm linting, unit testing, and template rendering test suite:
1. Helm Lint & Schema Validation Test: Run `helm lint` and `helm template --debug` against valid and invalid `values.yaml` files; assert schema rejections on invalid inputs.
2. Helm Unit Testing (via `helm-unittest` plugin): Write unit tests asserting that setting `ingress.enabled: false` correctly omits the Ingress resource, and setting custom annotations renders them accurately.
3. Dry-Run Cluster Installation Test: Execute `helm install --dry-run --debug` against a test cluster; assert all generated manifests comply with the target Kubernetes API version.
4. Lifecycle Hook Execution Drill: Test a chart upgrade triggering a database migration hook; verify the upgrade pauses until the migration job completes successfully.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.