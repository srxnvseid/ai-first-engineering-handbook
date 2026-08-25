# 🚀 Domain 06: Deployment & CI/CD

> **The architectural discipline of automated software delivery, immutable containerization, progressive rollout strategies, declarative infrastructure as code, and zero-downtime release governance.**

---

## 📑 Table of Contents

| Concept | Architectural Role | Prompt Blueprint |
| --- | --- | --- |
| **[CI/CD](https://www.google.com/search?q=./ci-cd/)** | Automated linting, testing, artifact building, and gate-checked delivery pipelines | [`prompt/master-prompt.md`](https://www.google.com/search?q=./ci-cd/prompt/master-prompt.md) |
| **[Docker](https://www.google.com/search?q=./docker/)** | Multi-stage container builds, non-root user execution, and minimal image hardening | [`prompt/master-prompt.md`](https://www.google.com/search?q=./docker/prompt/master-prompt.md) |
| **[Kubernetes](https://www.google.com/search?q=./kubernetes/)** | Declarative container orchestration, pod topology governance, and resource quotas | [`prompt/master-prompt.md`](https://www.google.com/search?q=./kubernetes/prompt/master-prompt.md) |
| **[Service Discovery](https://www.google.com/search?q=./service-discovery/)** | Dynamic endpoint registry, internal DNS resolution, and mesh routing | [`prompt/master-prompt.md`](https://www.google.com/search?q=./service-discovery/prompt/master-prompt.md) |
| **[Feature Flags](https://www.google.com/search?q=./feature-flags/)** | Runtime execution toggles, trunk-based delivery, and dark launching without deployments | [`prompt/master-prompt.md`](https://www.google.com/search?q=./feature-flags/prompt/master-prompt.md) |
| **[Blue-Green Deployments](https://www.google.com/search?q=./blue-green-deployments/)** | Dual-environment traffic shifting for instantaneous, zero-downtime cutovers | [`prompt/master-prompt.md`](https://www.google.com/search?q=./blue-green-deployments/prompt/master-prompt.md) |
| **[Canary Releases](https://www.google.com/search?q=./canary-releases/)** | Incremental metric-driven traffic percentage routing with automated health evaluation | [`prompt/master-prompt.md`](https://www.google.com/search?q=./canary-releases/prompt/master-prompt.md) |
| **[Rolling Deployments](https://www.google.com/search?q=./rolling-deployments/)** | Staggered instance replacement, batch sizing, and surge/unavailable tuning | [`prompt/master-prompt.md`](https://www.google.com/search?q=./rolling-deployments/prompt/master-prompt.md) |
| **[Rollbacks](https://www.google.com/search?q=./rollbacks/)** | Automated, instantaneous release reversals triggered by SLO violations | [`prompt/master-prompt.md`](https://www.google.com/search?q=./rollbacks/prompt/master-prompt.md) |
| **[Infrastructure as Code](https://www.google.com/search?q=./infrastructure-as-code/)** | Declarative cloud resource provisioning, state locking, and drift detection | [`prompt/master-prompt.md`](https://www.google.com/search?q=./infrastructure-as-code/prompt/master-prompt.md) |
| **[Terraform](https://www.google.com/search?q=./terraform/)** | Modular declarative cloud composition, remote state backend locking, and plan hygiene | [`prompt/master-prompt.md`](https://www.google.com/search?q=./terraform/prompt/master-prompt.md) |
| **[Helm Charts](https://www.google.com/search?q=./helm-charts/)** | Kubernetes package templating, value override hierarchies, and release lifecycle hooks | [`prompt/master-prompt.md`](https://www.google.com/search?q=./helm-charts/prompt/master-prompt.md) |
| **[Build Caching](https://www.google.com/search?q=./build-caching/)** | Layer caching, distributed compiler caches, and artifact reuse for rapid build pipelines | [`prompt/master-prompt.md`](https://www.google.com/search?q=./build-caching/prompt/master-prompt.md) |
| **[Dependency Hell](https://www.google.com/search?q=./dependency-hell/)** | Semantic version locking, transitive dependency audits, and lockfile synchronization | [`prompt/master-prompt.md`](https://www.google.com/search?q=./dependency-hell/prompt/master-prompt.md) |

---

## 🔍 Domain Overview

In modern cloud-native systems, software engineering does not end when code is written and unit tests pass. The operational stability of an entire platform depends on **how code is packaged, validated, and shipped into live environments**. Manual deployments, opaque container builds, and unverified release steps introduce uncontrolled variables that cause severe production outages.

Deployment and CI/CD engineering establishes the operational guardrails required to:

1. **Automate the Verification Pipeline:** Moving code through immutable artifact creation, security vulnerability scanning, and integration gates without human intervention.
2. **Harden Runtime Containers:** Constructing minimal, multi-stage, non-root container images stripped of debuggers, compilers, and root privileges.
3. **Decouple Deployment from Release:** Utilizing feature flagging systems and dark launching so code can be deployed to production servers without being exposed to end users until validated.
4. **Execute Progressive Delivery:** Routing fractional production traffic through Canary or Blue-Green release meshes while monitoring real-time telemetry before expanding rollout scope.
5. **Manage Immutable Infrastructure:** Defining every load balancer, network route, database instance, and compute cluster declaratively via version-controlled IaC templates.

---

## ⚖️ Why Deployment & CI/CD Engineering Is Critical

Deploying software via manual SSH sessions or pushing unversioned container tags is a recipe for system instability. Without rigorous continuous delivery practices, platforms face severe structural hazards:

* **The Mutable `:latest` Tag Nightmare:** Using dynamic container tags (`myapp:latest`) causes different worker nodes to pull different image layers during autoscaling events, creating an inconsistent cluster running multiple conflicting versions simultaneously.
* **The "Big Bang" Outage:** Deploying an entirely new version directly to 100% of live production traffic with no progressive stages means a single runtime exception or database query lock will crash the platform for all users instantly.
* **Ungraceful Rolling Update Dropouts:** Terminating old container pods during rolling updates without handling `SIGTERM` signals or configuring proper `preStop` connection draining abruptly drops in-flight HTTP requests and active WebSocket connections.
* **Configuration Drift & Snowflake Servers:** Modifying cloud infrastructure manually in cloud consoles creates undocumented state discrepancies that break automated disaster recovery and pipeline re-deployments.

---

## 💥 Real-World Case Studies & Production Outages

### 1. The Mutable `:latest` Tag Autoscaling Desynchronization

* **Failure Scenario:** An e-commerce platform deployed a hotfix by pushing an updated container image tagged as `:latest` to their container registry without updating the Kubernetes manifest version tag.
* **Root Cause:** Existing running pods remained on the old code. When a sudden traffic spike triggered the Horizontal Pod Autoscaler (HPA), newly provisioned nodes pulled the newly pushed `:latest` image containing a new database migration constraint that the existing running pods did not support.
* **Impact:** 60% of the cluster executed old application logic while 40% executed new logic against the same database. Database records were corrupted with conflicting schema fields, forcing a 4-hour maintenance outage to clean inconsistent state.
* **Systemic Fix:** Enforced strict **Immutable Artifact Tagging**: container images must be tagged using deterministic Git commit SHA hashes (`myapp:sha-4b2e81a`), and CI/CD pipelines automatically reject any deployment manifest using `:latest` or mutable tags.

---

### 2. The Unbuffered Rolling Deployment Connection Cutoff

* **Failure Scenario:** A real-time collaboration tool executed a routine rolling deployment of their backend API pods during peak afternoon hours.
* **Root Cause:** The container runtime immediately stopped accepting connections upon receiving a `SIGTERM` signal, but Kubernetes ingress controllers took 4 seconds to remove the terminated pod IPs from their routing tables. Additionally, running pods were terminated before in-flight database transactions could finish.
* **Impact:** Over 85,000 active user requests and document-save operations failed with HTTP 502 Bad Gateway errors, dropping user edits and corrupting active collaborative document states.
* **Systemic Fix:** Configured **Graceful Termination Lifecycles**: added a 15-second `preStop` sleep hook to allow ingress proxies to drop the pod from active endpoints, bounded rolling update parameters (`maxSurge: 25%`, `maxUnavailable: 0`), and implemented a 30-second shutdown timeout inside the application to drain all active network connections safely.

---

### 3. The Unchecked Dependency Lockfile Supply-Chain Freeze

* **Failure Scenario:** A fintech service's deployment pipeline failed globally across all environments during an emergency security patch rollout.
* **Root Cause:** The project's package manifest specified open-ended dependency version ranges (`"package-x": "^2.1.0"`), and the team did not commit the lockfile to source control. A transient upstream dependency released a breaking minor update that crashed the build toolchain.
* **Impact:** Engineers were completely unable to build or deploy hotfixes for an active security vulnerability for 7 hours until the dependency tree could be manually audited and resolved.
* **Systemic Fix:** Mandated deterministic lockfile enforcement (`package-lock.json`, `poetry.lock`, `Cargo.lock`) committed directly to Git, configured CI pipelines to use strict reproducible installation commands (`npm ci`, `poetry install --frozen`), and added automated dependency vulnerability scanning (Dependabot / Snyk).

---

## 🛠️ Navigating This Domain

Every sub-concept inside this directory contains:

1. **A Technical Deep-Dive (`README.md`):** Detailed architectural mechanics, pipeline flowcharts, container optimization guidelines, and progressive delivery state machines.
2. **A Production Master Prompt (`prompt/master-prompt.md`):** A standardized 3-stage prompt (**Audit ➔ Plan ➔ Test**) to audit deployment manifests, Dockerfiles, and CI/CD pipelines for security and reliability gaps, design robust delivery architectures, and generate automated pipeline verification scripts.