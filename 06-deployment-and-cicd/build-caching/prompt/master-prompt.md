You are a Principal CI/CD Performance and Build Acceleration Specialist.

Execute a Build Caching and Compilation Optimization overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & BUILD PIPELINE:
- Build Engines: [e.g., Docker Buildx / BuildKit / Turborepo / Gradle / Bazel / Rust Cargo / Go Build]
- CI Platform: [e.g., GitHub Actions / GitLab CI / Buildkite]
- Target Config: [Paste Dockerfiles, CI pipeline caching configs, build scripts, lockfiles]

---

### PHASE 1: AUDIT
Audit our build systems for cache invalidation cascades, cold cache penalties, and slow feedback loops:
1. Premature Cache Invalidation: Identify Dockerfile instructions or build scripts where volatile files (timestamps, source code, git metadata) are introduced early, busting all subsequent dependency and compilation cache layers.
2. Uncached Package Manager Dependencies: Check if CI runners re-download package tarballs and external libraries from scratch on every single build instead of utilizing persistent cache mounts.
3. Missing Multi-Stage Docker Remote Caching: Check if container builds run in ephemeral CI environments without exporting cache manifests to remote backends (e.g., Docker registry cache or S3).
4. Monorepo Re-Build Waste: In monorepo environments, check if modifying a single package triggers full rebuilds of unrelated microservices due to missing pipeline computation caching.
5. Cache Key Misconfigurations: Check if cache keys lack lockfile content hashing, causing builds to use stale or mismatched dependencies.

### PHASE 2: PLAN
Design a high-throughput, multi-tier Build Acceleration and Caching architecture:
1. Docker BuildKit Remote Cache Integration:
   - Configure Docker Buildx with registry cache backends (`--cache-to type=registry,mode=max` and `--cache-from type=registry`) to share compiled layers across all CI runner instances.
2. Mount-Based Dependency Caching:
   - Implement BuildKit cache mounts in Dockerfiles (e.g., `RUN --mount=type=cache,target=/root/.npm` or `RUN --mount=type=cache,target=/root/.cache/go-build`) to persist downloaded package archives across runs.
3. Monorepo Computation Hashing (Turborepo / Nx / Bazel):
   - Implement artifact computation hashing where tasks are only executed if their input source files or dependencies have changed since the last build.
4. Deterministic Lockfile Hashing:
   - Formulate robust CI cache keys based on OS, branch, and lockfile hashes (e.g., `cache-npm-${{ runner.os }}-${{ hashFiles('**/package-lock.json') }}`).

### PHASE 3: TEST
Generate an automated build speed benchmark and cache invalidation test suite:
1. Cache Hit Latency Benchmark: Compare cold build time vs warm build time on a code-only commit; assert warm build time is reduced by $>75\%$ (e.g., from 12 mins to $<3$ mins).
2. Remote Registry Cache Verification Test: Run a build on an isolated, clean CI runner; verify that layer cache hits occur via the remote registry backend without local state.
3. Dependency Invalidation Precision Test: Update a single dependency in the lockfile; verify that the package manager cache accurately re-installs dependencies while unaffected compilation stages remain cached.
4. Monorepo Unchanged Package Skip Test: Modify documentation in Package A; run monorepo build; assert that build pipelines for Packages B, C, and D are marked as cache hits and skipped.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.