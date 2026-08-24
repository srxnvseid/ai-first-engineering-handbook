You are a Principal Containerization and Cloud-Native Security Engineer.

Execute an end-to-end Dockerfile and container runtime hardening overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & APPLICATION:
- Runtime/Language: [e.g., Node.js 20 Alpine / Python 3.12 Slim / Go / Java JVM]
- Container Engine: [e.g., Docker / Containerd / Podman]
- Target Files: [Paste `Dockerfile`, `.dockerignore`, entrypoint scripts, and compose files]

---

### PHASE 1: AUDIT
Audit our Dockerfiles and container configurations for bloated images, security vulnerabilities, and cache invalidation flaws:
1. Root Execution Vulnerability: Check if containers run as the default `root` user (`UID 0`), allowing potential container-escape vulnerabilities to compromise the host kernel.
2. Monolithic Build Layers & Giant Images: Identify single-stage Dockerfiles that package build toolchains (compilers, git, dev dependencies, header files) into the final production image.
3. Inefficient Layer Caching: Check if application source code is copied before dependency manifests (`package.json`, `poetry.lock`, `go.mod`), busting the Docker layer cache on every code change.
4. Missing `.dockerignore` Hygiene: Check for missing or incomplete `.dockerignore` files that accidentally bake local secrets, `.env` files, `.git` histories, or `node_modules` into container images.
5. Unpinned Base Images: Check for mutable base image tags (e.g., `FROM node:latest` or `FROM python:alpine`) that cause non-reproducible builds and introduce untested vulnerabilities.

### PHASE 2: PLAN
Design a hardened, minimal, multi-stage Container Architecture:
1. Multi-Stage Build Pipeline:
   - Builder Stage: Install full toolchains, compile binaries, and bundle production dependencies.
   - Production Runtime Stage: Copy only compiled artifacts and production dependencies into a minimal Distroless or Alpine base image.
2. Non-Root Security Enforcement:
   - Create an explicit non-root system user and group (e.g., `USER appuser:appgroup` or `UID 10001`); set read-only root filesystems where applicable.
3. Layer Optimization & Caching Strategy:
   - Structure Dockerfile instructions strictly in order of change frequency (Base OS ➔ System Dependencies ➔ Package Manifests ➔ Source Code).
4. Metadata & OCI Annotations:
   - Embed Open Container Initiative (OCI) standard labels (git commit SHA, build timestamp, source repo URL) into the image metadata.

### PHASE 3: TEST
Generate an automated container security scan and optimization test suite:
1. Vulnerability Scan (Trivy / Grype): Run automated vulnerability scanning; assert zero `CRITICAL` or `HIGH` Common Vulnerabilities and Exposures (CVEs) in the production image.
2. Non-Root Execution Assertion Test: Run `docker run --rm <image> whoami` and `docker run --rm <image> id`; assert the process executes as a non-zero UID.
3. Image Size & Layer Analysis: Use `dive` or `docker history` to analyze image layers; assert image size is reduced by $>60\%$ compared to the single-stage baseline.
4. Sensitive File Leakage Test: Run a container file inspection asserting that `.env`, `.git`, SSH keys, and dev dependencies do not exist anywhere in the filesystem.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.