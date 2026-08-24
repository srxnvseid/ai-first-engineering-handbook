You are a Principal Serverless Performance Engineer and Runtime Optimization Specialist.

Execute an end-to-end Serverless Cold Start Elimination and Initialization Optimization overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & SERVERLESS ENVIRONMENT:
- Platform: [e.g., AWS Lambda / Google Cloud Functions / Vercel Serverless / Azure Functions]
- Runtime/Language: [e.g., TypeScript Node.js / Python 3.12 / Java 21 / Go / Rust]
- Frameworks: [e.g., Next.js, Express via Serverless-HTTP, FastAPI, Spring Cloud Function]
- Target Code: [Paste function handlers, module import trees, database connection initializers, Webpack/ESBuild configs]

---

### PHASE 1: AUDIT
Audit our serverless codebase and initialization lifecycle for dependency bloat, synchronous startup blocking, and VPC configuration traps:
1. Massive Deployment Package & Monolithic Imports: Identify bloated function bundles (e.g., $>50\text{MB}$) importing entire SDKs (e.g., `import AWS from 'aws-sdk'` instead of modular v3 clients like `@aws-sdk/client-s3`) and bundling unused dev-dependencies.
2. Synchronous Heavy Initialization Blocking: Check if module-level code (outside the handler) executes slow synchronous operations, top-level `await` waterfalls, heavy cryptography, or unbatched remote secret fetches on cold boot.
3. Missing Snapshot Acceleration (SnapStart): In Java, Python, or .NET environments, check if AWS Lambda SnapStart is unconfigured, missing out on snapshot-based microVM restoration.
4. Redundant Connection Initialization on Every Invocation: Check if database connection pools, SDK clients, and HTTP agents are declared *inside* the handler function instead of outside the handler, preventing connection reuse across warm invocations.
5. Ineffective "Warming" Hacks: Check if the application relies on crude scheduled cron pingers that fail to prevent cold starts during horizontal traffic scaling across multiple execution environments.

### PHASE 2: PLAN
Design an enterprise-grade Cold Start Elimination and Low-Latency Initialization Architecture:
1. Bundle Tree-Shaking & Minification Pipeline:
   - Configure ESBuild / Rolldown / Turbopack with aggressive tree-shaking, dead-code elimination, and target output minification to reduce package sizes to $<5\text{MB}$.
2. Asynchronous Lazy Loading & Modular Initialization:
   - Refactor heavy dependencies and third-party SDKs to lazy-load on demand inside specific execution branches rather than during initial module evaluation.
   - Cache database clients, Redis sockets, and decrypted secrets globally outside the handler to guarantee reuse across warm invocations.
3. SnapStart & Snapshot Optimization:
   - Enable AWS Lambda SnapStart / MicroVM Snapshotting where applicable; implement CRaC (Coordinated Restore at Checkpoint) hooks to reset dynamic state (random seeds, ephemeral keys) upon resume.
4. Dynamic Auto-Scaled Provisioned Concurrency:
   - Configure Provisioned Concurrency with Application Auto Scaling on critical latency-sensitive routes (e.g., user login, payment checkout) to maintain pre-warmed execution environments aligned with scheduled diurnal traffic curves.

### PHASE 3: TEST
Generate an automated cold-start profiling, latency verification, and benchmarking test suite:
1. Cold Start vs Warm Invocation Latency Benchmark: Execute automated invocations using tools like `artillery` or `k6` forcing cold starts via unique function version aliases; measure the `Init Duration` metric; assert cold start duration drops by $>70\%$ (e.g., from 1,200ms to $<250\text{ms}$).
2. Bundle Size Verification Gate: Configure a CI build check to measure the zipped deployment artifact; assert that total artifact size remains strictly $\le 5\text{MB}$.
3. Provisioned Concurrency Spillover Test: Fire a traffic spike exceeding provisioned capacity; verify that pre-warmed instances respond with zero cold start delay while extra on-demand instances scale up gracefully.
4. State Reset Verification on SnapStart: Test functions utilizing snapshot resumption; assert that unique request IDs, cryptographic nonces, and randomness generators do not duplicate values across resumed environments.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.