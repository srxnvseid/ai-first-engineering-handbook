# 🛡️ Domain 02: Reliability & Resilience

> **The architectural discipline of designing fault-tolerant distributed systems that isolate failures, prevent cascading degradations, guarantee data consistency under network faults, and autonomously recover from partial outages.**

---

## 📑 Table of Contents

| Concept | Architectural Role | Prompt Blueprint |
| --- | --- | --- |
| **[Circuit Breakers](https://www.google.com/search?q=./circuit-breakers/)** | Fast-failing degradations to isolate struggling downstream dependencies | [`prompt/master-prompt.md`](https://www.google.com/search?q=./circuit-breakers/prompt/master-prompt.md) |
| **[Timeouts](https://www.google.com/search?q=./timeouts/)** | Deadline propagation and socket cutoffs to prevent thread/connection exhaustion | [`prompt/master-prompt.md`](https://www.google.com/search?q=./timeouts/prompt/master-prompt.md) |
| **[Retries](https://www.google.com/search?q=./retries/)** | Transient fault recovery with strict retry budgets and error filtering | [`prompt/master-prompt.md`](https://www.google.com/search?q=./retries/prompt/master-prompt.md) |
| **[Exponential Backoff](https://www.google.com/search?q=./exponential-backoff/)** | Algorithmic delay scaling with full jitter to eliminate retry storms | [`prompt/master-prompt.md`](https://www.google.com/search?q=./exponential-backoff/prompt/master-prompt.md) |
| **[Idempotency](https://www.google.com/search?q=./idempotency/)** | Deduplication keys and atomic locks to prevent duplicate state mutations | [`prompt/master-prompt.md`](https://www.google.com/search?q=./idempotency/prompt/master-prompt.md) |
| **[Health Checks](https://www.google.com/search?q=./health-checks/)** | Shallow diagnostic endpoints validating process vitality and dependencies | [`prompt/master-prompt.md`](https://www.google.com/search?q=./health-checks/prompt/master-prompt.md) |
| **[Liveness & Readiness Probes](https://www.google.com/search?q=./liveness-and-readiness-probes/)** | Container lifecycle governance separating restarts from traffic routing | [`prompt/master-prompt.md`](https://www.google.com/search?q=./liveness-and-readiness-probes/prompt/master-prompt.md) |
| **[Failover](https://www.google.com/search?q=./failover/)** | Automated active-passive and active-active leader/traffic switches | [`prompt/master-prompt.md`](https://www.google.com/search?q=./failover/prompt/master-prompt.md) |
| **[Disaster Recovery](https://www.google.com/search?q=./disaster-recovery/)** | Strategic multi-site recovery targets (RPO / RTO) and cold/warm replication | [`prompt/master-prompt.md`](https://www.google.com/search?q=./disaster-recovery/prompt/master-prompt.md) |
| **[Backups](https://www.google.com/search?q=./backups/)** | Point-in-Time Recovery (PITR), immutable storage, and automated restore drills | [`prompt/master-prompt.md`](https://www.google.com/search?q=./backups/prompt/master-prompt.md) |
| **[Chaos Engineering](https://www.google.com/search?q=./chaos-engineering/)** | Proactive fault injection (latency, packet drops, kills) to verify fault tolerance | [`prompt/master-prompt.md`](https://www.google.com/search?q=./chaos-engineering/prompt/master-prompt.md) |
| **[Multi-Region Deployments](https://www.google.com/search?q=./multi-region-deployments/)** | Geographic redundancy, cross-region replication, and split-brain defenses | [`prompt/master-prompt.md`](https://www.google.com/search?q=./multi-region-deployments/prompt/master-prompt.md) |

---

## 🔍 Domain Overview

In distributed computing, **hardware failure, network unreliability, and third-party degradation are mathematical certainties**. The objective of Reliability & Resilience engineering is not to prevent faults from ever occurring, but to ensure that when individual components fail, the system as a whole degrades gracefully rather than suffering catastrophic, platform-wide outages.

This domain establishes the defensive patterns required to:

1. **Contain the Blast Radius:** Preventing localized latency spikes or container crashes from cascading upward into API gateways or core transactional databases.
2. **Handle Transient Faults Safely:** Recovering from intermittent network drops through jittered backoffs and bounded retry budgets without compounding load.
3. **Guarantee Mutation Safety:** Ensuring that retried network operations never result in double billing, inventory duplication, or inconsistent distributed state.
4. **Govern Process Lifecycles:** Decoupling traffic readiness from container restarts to prevent cascading restart loops during high CPU utilization.
5. **Survive Regional Disasters:** Designing cross-zone and cross-region failover paths with verifiable Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO).

---

## ⚖️ Why Reliability & Resilience Engineering Is Critical

A naive software service assumes the network is reliable, latency is zero, bandwidth is infinite, and topologies never change. In production, these false assumptions manifest as structural vulnerabilities:

* **Cascading Domino Failures:** When Service C slows down by 500ms, upstream Service B exhausts its thread pool waiting for responses, which in turn causes API Gateway A to drop all incoming user requests.
* **The Retry Storm (Amplification Attack):** When 1,000 requests experience a transient timeout, naive retry loops immediately fire 3,000 additional requests into an already struggling service, turning a minor slowdown into a total outage.
* **Distributed Mutation Corruption:** When a payment or database write times out at the network transport layer, the client cannot tell if the server executed the write before dropping the connection. Retrying without idempotency keys produces double charges and phantom records.
* **Flapping Liveness Probe Restarts:** When container liveness probes execute heavy database queries or deep health checks, momentary CPU spikes cause probes to time out, triggering orchestrators to kill healthy containers and worsening cluster overload.

---

## 💥 Real-World Case Studies & Production Outages

### 1. The Cascading Retry Storm Outage

* **Failure Scenario:** A core payment authentication service experienced a momentary database lock contention, causing P99 latency to rise from 50ms to 1,200ms.
* **Root Cause:** Upstream microservices had client timeouts set to 500ms with a hardcoded immediate 3-retry policy (no backoff, no jitter). Every single user request generated 4 concurrent queries against the struggling service.
* **Impact:** Incoming traffic amplified from 2,000 RPS to 8,000 RPS in under 10 seconds. The database connection pool saturated, worker threads hung, and the entire checkout flow across 12 downstream services collapsed for 90 minutes.
* **Systemic Fix:** Implemented Circuit Breakers (failing fast when error rate exceeds 50% over 10s) and enforced Exponential Backoff with Full Jitter and strict Retry Budgets (capping retries to $\le 10\%$ of total service traffic).

---

### 2. The Non-Idempotent Billing Duplicate Catastrophe

* **Failure Scenario:** During a Black Friday flash sale, users submitting checkout forms experienced intermittent HTTP 504 Gateway Timeouts from the reverse proxy.
* **Root Cause:** The checkout API endpoint executed the credit card transaction synchronously before updating the internal order state. When the edge proxy timed out before receiving the backend response, users repeatedly clicked "Submit Order", and client SDKs automatically retried the POST request.
* **Impact:** Over 14,000 customers were charged between 2 to 5 times for a single cart checkout, forcing the company to process over $1.8M in refunds, dispute chargeback penalties, and issue public apologies.
* **Systemic Fix:** Enforced deterministic `Idempotency-Key` headers on all mutating POST requests, using atomic Redis locks with a 24-hour result-caching window to guarantee that duplicate request payloads return the cached original response without re-executing payment transactions.

---

### 3. The Flapping Liveness Probe CrashLoop Avalanche

* **Failure Scenario:** A containerized search microservice experienced a sudden $3\times$ surge in search queries following a product launch.
* **Root Cause:** The Kubernetes `livenessProbe` was configured to ping an internal `/healthz` endpoint that performed a live search query against Elasticsearch. Under heavy CPU load, the search query took 6 seconds to respond, exceeding the probe's 5-second timeout.
* **Impact:** Kubernetes marked the pods as dead and issued `SIGKILL` signals to healthy, working containers. Traffic immediately shifted to the remaining surviving pods, instantly overloading them and triggering an avalanche that placed 100% of the cluster into `CrashLoopBackOff`.
* **Systemic Fix:** Separated probe responsibilities: `livenessProbe` was simplified to a lightweight in-memory socket ping (verifying only process runtime health), while `readinessProbe` was configured to govern traffic routing without triggering destructive pod restarts.

---

## 🛠️ Navigating This Domain

Every sub-concept inside this directory contains:

1. **A Technical Deep-Dive (`README.md`):** Detailed architectural mechanics, mathematical formulas (e.g., Full Jitter backoff algorithms, Circuit Breaker state machines), and concrete trade-off analyses.
2. **A Production Master Prompt (`prompt/master-prompt.md`):** A standardized 3-stage prompt (**Audit ➔ Plan ➔ Test**) to evaluate existing codebases for resilience blindspots, architect robust fallbacks, and generate automated chaos/fault-injection test suites.