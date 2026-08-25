# 🚦 Domain 01: Traffic & Scalability

> **The architectural layer responsible for governing request ingress, distributing workloads across compute clusters, optimizing data access paths, and dynamically adapting platform capacity to demand.**

---

## 📑 Table of Contents

| Concept | Architectural Role | Prompt Blueprint |
| --- | --- | --- |
| **[Rate Limiting](https://www.google.com/search?q=./rate-limiting/)** | Ingress throttling, abuse prevention, and token-aware tiering | [`prompt/master-prompt.md`](https://www.google.com/search?q=./rate-limiting/prompt/master-prompt.md) |
| **[Caching](https://www.google.com/search?q=./caching/)** | In-memory latency reduction and compute offloading | [`prompt/master-prompt.md`](https://www.google.com/search?q=./caching/prompt/master-prompt.md) |
| **[Load Balancing](https://www.google.com/search?q=./load-balancing/)** | Layer 4 & Layer 7 traffic routing and connection distribution | [`prompt/master-prompt.md`](https://www.google.com/search?q=./load-balancing/prompt/master-prompt.md) |
| **[Reverse Proxies](https://www.google.com/search?q=./reverse-proxies/)** | Perimeter termination, SSL offloading, and request buffering | [`prompt/master-prompt.md`](https://www.google.com/search?q=./reverse-proxies/prompt/master-prompt.md) |
| **[API Gateways](https://www.google.com/search?q=./api-gateways/)** | Centralized auth, routing, protocol mediation, and rate metering | [`prompt/master-prompt.md`](https://www.google.com/search?q=./api-gateways/prompt/master-prompt.md) |
| **[CDN](https://www.google.com/search?q=./cdn/)** | Global Anycast static asset distribution and edge termination | [`prompt/master-prompt.md`](https://www.google.com/search?q=./cdn/prompt/master-prompt.md) |
| **[Edge Caching](https://www.google.com/search?q=./edge-caching/)** | Programmable compute and dynamic content caching at the network edge | [`prompt/master-prompt.md`](https://www.google.com/search?q=./edge-caching/prompt/master-prompt.md) |
| **[Cache Invalidation](https://www.google.com/search?q=./cache-invalidation/)** | Consistency maintenance, TTL governance, and surrogate-key purging | [`prompt/master-prompt.md`](https://www.google.com/search?q=./cache-invalidation/prompt/master-prompt.md) |
| **[Autoscaling](https://www.google.com/search?q=./autoscaling/)** | Metric-driven dynamic resource provisioning (HPA / KEDA) | [`prompt/master-prompt.md`](https://www.google.com/search?q=./autoscaling/prompt/master-prompt.md) |
| **[Horizontal Scaling](https://www.google.com/search?q=./horizontal-scaling/)** | Stateless scale-out compute replication across nodes | [`prompt/master-prompt.md`](https://www.google.com/search?q=./horizontal-scaling/prompt/master-prompt.md) |
| **[Vertical Scaling](https://www.google.com/search?q=./vertical-scaling/)** | In-place hardware and compute resource expansion | [`prompt/master-prompt.md`](https://www.google.com/search?q=./vertical-scaling/prompt/master-prompt.md) |
| **[Backpressure](https://www.google.com/search?q=./backpressure/)** | Ingress flow control, queue dampening, and graceful load shedding | [`prompt/master-prompt.md`](https://www.google.com/search?q=./backpressure/prompt/master-prompt.md) |

---

## 🔍 Domain Overview

Traffic & Scalability is the first line of defense and efficiency in distributed software engineering. In modern computing, a system rarely fails because its core business logic is wrong; it fails because the **volume, velocity, or concurrency of incoming requests overwhelms underlying resources** (CPU, memory buffers, open file descriptors, network bandwidth, or database connection pools).

This domain encompasses the architectural patterns required to:

1. **Control Perimeter Ingress:** Decoupling client access from internal compute through API gateways, reverse proxies, and Anycast CDNs.
2. **Eliminate Redundant Compute:** Implementing multi-tiered caching hierarchies (L1 in-process, L2 distributed Redis, L3 Edge) with deterministic invalidation protocols.
3. **Distribute Workload:** Load balancing across stateless compute nodes using least-connection, round-robin, and consistent hashing algorithms.
4. **Govern Capacity & Flow:** Scaling infrastructure dynamically based on actionable saturation metrics (queue lag, concurrency) while applying backpressure and load shedding to prevent total collapse during surges.

---

## ⚖️ Why Traffic & Scalability Engineering Is Critical

Building an application that functions in isolation under 10 concurrent requests is straightforward. Operating that same system under 10,000 concurrent requests across multiple availability zones exposes structural failure modes:

* **The Fallacy of Statelessness:** Without externalized state and distributed synchronization, auto-scaled instances cannot share session data, resulting in inconsistent client experiences and memory spikes.
* **The Thundering Herd Effect:** When millions of requests bypass missing or misconfigured cache tiers, read requests hit the persistence layer simultaneously, creating database connection starvation and complete service outage.
* **Financial Denial-of-Service (FDoS):** In platforms leveraging downstream AI or third-party APIs, unthrottled access allows bad actors or accidental client loops to burn thousands of dollars in unmetered compute within hours.
* **Asymmetric Compute Starvation:** Unbounded request sizes or computationally expensive endpoints starve CPU threads, blocking lightweight, high-frequency operations.

---

## 💥 Real-World Case Studies & Production Outages

### 1. The Cache Invalidation Thundering Herd Outage

* **Failure Scenario:** A high-traffic social platform deployed an update that expired global homepage cache keys simultaneously at midnight UTC.
* **Root Cause:** A hardcoded TTL (Time-to-Live) with no randomized expiration jitter caused hundreds of thousands of concurrent users to query the primary database cluster in the exact same millisecond window.
* **Impact:** The primary relational database saturated its connection pool within 3 seconds, CPU reached 100%, and read-replicas diverged, resulting in a 45-minute total platform blackout.
* **Systemic Fix:** Implemented probabilistic early expiration (XFetch algorithm) combined with distributed single-flight mutexes (preventing duplicate backend lookups for the identical cache key) and jittered TTLs.

---

### 2. The Runaway Loop & Financial Exhaustion (FDoS)

* **Failure Scenario:** An AI customer service platform built a webhook receiver that triggered an LLM generation on every incoming client message.
* **Root Cause:** An enterprise client configured an automated email auto-responder that communicated with the platform's bot, triggering an infinite recursive ping-pong conversation loop without rate limits.
* **Impact:** Over 18 hours, the system processed over 400,000 long-context LLM requests, generating over $28,000 in third-party API bills and exhausting serverless concurrency limits for all other tenants.
* **Systemic Fix:** Deployed token-aware rate limiting at the API Gateway layer using Redis sliding window counters, enforcing dual-axis rate limits (Max 60 requests/minute and Max 50,000 tokens/minute per tenant).

---

### 3. The Unbounded Worker Queue Memory Crash

* **Failure Scenario:** An asynchronous video transcoding service used a message queue to accept user-uploaded media files for background processing.
* **Root Cause:** During a marketing campaign, ingestion traffic spiked $10\times$. Background worker nodes ingested tasks without bounded prefetch limits or backpressure mechanisms, attempting to download and buffer hundreds of gigabyte-scale videos in parallel into worker RAM.
* **Impact:** Worker pods suffered repeated Linux Out-of-Memory (OOM) killer terminations. Terminated tasks were requeued automatically, causing an endless restart loop and freezing all video pipelines for 6 hours.
* **Systemic Fix:** Configured consumer-driven backpressure with strict channel prefetch limits (`prefetch=2`), bounded in-memory queues, and metric-based autoscaling (KEDA scaling on queue backlog depth rather than CPU utilization).

---

## 🛠️ Navigating This Domain

Every sub-concept inside this folder contains:

1. **A Technical Deep-Dive (`README.md`):** Explaining the mental models, architectural trade-offs (e.g., In-Memory vs Distributed Redis, Horizontal vs Vertical scaling), and algorithmic implementations.
2. **A Production Master Prompt (`prompt/master-prompt.md`):** A ready-to-use 3-stage prompt (**Audit ➔ Plan ➔ Test**) to audit and harden that specific layer in your own codebase using AI coding assistants.