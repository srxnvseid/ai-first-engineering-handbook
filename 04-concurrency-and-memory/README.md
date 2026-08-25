# 🧵 Domain 04: Concurrency & Memory

> **The architectural discipline of governing simultaneous state access, enforcing thread safety, preventing memory leaks, and orchestrating distributed synchronization without deadlocks or race conditions.**

---

## 📑 Table of Contents

| Concept | Architectural Role | Prompt Blueprint |
| --- | --- | --- |
| **[Race Conditions](https://www.google.com/search?q=./race-conditions/)** | Eliminating Time-of-Check to Time-of-Use (TOCTOU) hazards and non-atomic state mutations | [`prompt/master-prompt.md`](https://www.google.com/search?q=./race-conditions/prompt/master-prompt.md) |
| **[Deadlocks](https://www.google.com/search?q=./deadlocks/)** | Circular dependency prevention, lock ordering enforcement, and lock-timeout detection | [`prompt/master-prompt.md`](https://www.google.com/search?q=./deadlocks/prompt/master-prompt.md) |
| **[Thread Safety](https://www.google.com/search?q=./thread-safety/)** | Synchronization primitives, immutability, and thread-safe data structures | [`prompt/master-prompt.md`](https://www.google.com/search?q=./thread-safety/prompt/master-prompt.md) |
| **[Memory Leaks](https://www.google.com/search?q=./memory-leaks/)** | Detached closure identification, listener lifecycle cleanup, and heap leak profiling | [`prompt/master-prompt.md`](https://www.google.com/search?q=./memory-leaks/prompt/master-prompt.md) |
| **[Garbage Collection](https://www.google.com/search?q=./garbage-collection/)** | Heap allocation tuning, object reuse, and Stop-the-World pause time reduction | [`prompt/master-prompt.md`](https://www.google.com/search?q=./garbage-collection/prompt/master-prompt.md) |
| **[Optimistic Locking](https://www.google.com/search?q=./optimistic-locking/)** | Version-token and CAS (Compare-And-Swap) concurrency for low-contention paths | [`prompt/master-prompt.md`](https://www.google.com/search?q=./optimistic-locking/prompt/master-prompt.md) |
| **[Pessimistic Locking](https://www.google.com/search?q=./pessimistic-locking/)** | Serialized row-level mutual exclusion (`FOR UPDATE`) for high-contention transactions | [`prompt/master-prompt.md`](https://www.google.com/search?q=./pessimistic-locking/prompt/master-prompt.md) |
| **[Distributed Locks](https://www.google.com/search?q=./distributed-locks/)** | Multi-node mutual exclusion (Redlock / etcd) with monotonic fencing token protection | [`prompt/master-prompt.md`](https://www.google.com/search?q=./distributed-locks/prompt/master-prompt.md) |
| **[Leader Election](https://www.google.com/search?q=./leader-election/)** | Single-coordinator cluster orchestration, heartbeat leases, and split-brain prevention | [`prompt/master-prompt.md`](https://www.google.com/search?q=./leader-election/prompt/master-prompt.md) |

---

## 🔍 Domain Overview

In modern multi-core, distributed architectures, software rarely executes in a purely linear, single-threaded fashion. Applications handle thousands of concurrent requests, background threads process queue items in parallel, and distributed instances access shared databases simultaneously.

Concurrency and Memory Management governs the delicate boundaries where **asynchronous operations overlap in time and compete for shared physical resources**:

1. **Atomic State Synchronization:** Ensuring that shared state (e.g., account balances, inventory counts, session tokens) cannot be corrupted by overlapping read-modify-write cycles.
2. **Deterministic Locking Hierarchies:** Applying synchronization locks without triggering circular lock dependencies (deadlocks) or starving lower-priority threads.
3. **Memory Lifecycle Governance:** Managing runtime memory buffers, event listeners, and object graphs to prevent memory leaks and unpredictable Stop-the-World Garbage Collection (GC) pauses.
4. **Distributed Coordination:** Scaling synchronization across multiple physical servers using distributed lock managers (DLM) and leader election protocols protected by fencing mechanisms.

---

## ⚖️ Why Concurrency & Memory Engineering Is Critical

Concurrency and memory bugs are among the most dangerous in software engineering because they are **non-deterministic**—they rarely surface during unit tests with single users, but appear under peak production load:

* **The Illusion of Sequential Execution:** A developer checks `if (balance >= price)` and then executes `balance -= price`. Under 50 concurrent requests, all 50 threads pass the `if` check simultaneously before any balance is deducted, resulting in massive overdrafts.
* **Deadlock Stalls:** When Transaction 1 locks Row A and requests Row B, while Transaction 2 locks Row B and requests Row A, both worker threads freeze indefinitely. If connection pools exhaust, the entire database stops responding.
* **Silent Heap Degradation:** A missing `removeListener()` or an unbounded in-memory cache slowly consumes heap memory over days. As available memory shrinks, the Garbage Collector consumes 100% of CPU attempting to reclaim space, causing massive P99 latency spikes before triggering an Out-of-Memory (OOM) crash.
* **Distributed Lock Split-Brain:** If a distributed lock manager grants a lock with a 10-second TTL, but a Garbage Collection pause freezes the client for 12 seconds, the client resumes execution assuming it still owns the lock—corrupting shared state that was simultaneously granted to another node.

---

## 💥 Real-World Case Studies & Production Outages

### 1. The Flash-Sale Inventory Over-Allocation Race Condition

* **Failure Scenario:** An e-commerce platform launched a limited flash sale with 500 units of a flagship product, which sold out in 3 seconds.
* **Root Cause:** The checkout handler read the inventory count from PostgreSQL into application memory (`SELECT stock FROM items WHERE id = 1`), verified `stock > 0` in Node.js, and then updated the database (`UPDATE items SET stock = stock - 1`). Under 8,000 concurrent checkout requests, hundreds of threads read the same non-zero stock value simultaneously before writes completed.
* **Impact:** The platform confirmed 1,420 completed purchases for an item with only 500 available physical units, resulting in $340,000 in unfulfilled orders, thousands of order cancellations, and severe brand damage.
* **Systemic Fix:** Replaced the two-step read-modify-write pattern with atomic database-level constraints: `UPDATE items SET stock = stock - 1 WHERE id = 1 AND stock > 0`, ensuring inventory decrimentation is strictly atomic within the database storage engine.

---

### 2. The Distributed Lock GC-Pause Storage Corruption

* **Failure Scenario:** A distributed video-rendering pipeline used a Redis-based distributed lock to coordinate exclusive access to a shared object-storage output directory.
* **Root Cause:** Worker Node 1 acquired the lock with a 15-second TTL and began writing video frames. A major JVM Full Garbage Collection pause froze Worker Node 1's execution for 18 seconds. Meanwhile, the lock TTL expired, and Worker Node 2 acquired the lock and began writing. When Worker Node 1 unfroze, it continued writing its remaining chunks, assuming it still owned the lock.
* **Impact:** Both nodes wrote interleaved, conflicting binary chunks to the same file path, corrupting over 12,000 processed video files and requiring a total compute rerun.
* **Systemic Fix:** Implemented **Monotonic Fencing Tokens**: every time a distributed lock is acquired, the lock service issues an incrementing token number ($epoch=101, 102, \dots$). The storage layer verifies and rejects any write presenting a fencing token lower than the highest token processed so far.

---

### 3. The Unbounded Event Listener Memory Leak Avalanche

* **Failure Scenario:** A real-time collaboration whiteboard platform began experiencing server crashes every 48 hours in production.
* **Root Cause:** On every WebSocket connection, the backend attached a custom event listener to a global internal notification bus (`pubsub.on('user:action', handler)`). When clients disconnected, the application closed the socket but failed to deregister the listener from the long-lived `pubsub` singleton.
* **Impact:** Millions of detached closure references accumulated in the V8 heap, capturing socket context and user metadata. After 48 hours of normal traffic, heap usage exceeded the 4GB memory ceiling, triggering violent GC thrashing (CPU $>95\%$) and crashing worker pods in an avalanche of Linux OOM kills.
* **Systemic Fix:** Implemented automated lifecycle disposal patterns using `AbortSignal` and explicit cleanup hooks in WebSocket `close` handlers, supplemented by automated leak-detection regression tests in CI using heap snapshots.

---

## 🛠️ Navigating This Domain

Every sub-concept inside this directory contains:

1. **A Technical Deep-Dive (`README.md`):** Complete algorithmic breakdowns (CAS algorithms, Peterson's algorithm, Raft leader election, Redlock mathematical proofs), hardware memory models, and trade-off matrices.
2. **A Production Master Prompt (`prompt/master-prompt.md`):** A standardized 3-stage prompt (**Audit ➔ Plan ➔ Test**) to detect race conditions in your existing codebase, architect safe synchronization models, and generate high-concurrency load and race-condition regression tests.