You are a Staff Multi-Threading and Low-Level Concurrency Engineer.

Execute an end-to-end Thread Safety audit and architecture hardening across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & RUNTIME:
- Runtime/Language: [e.g., Go / C# .NET / Java / Rust / Python Multi-threaded / Multi-worker Node.js]
- Concurrency Model: [e.g., Thread pool, goroutines, async worker threads, background schedulers]
- Target Code: [Paste singleton services, static memory caches, global state managers, collection wrappers]

---

### PHASE 1: AUDIT
Audit our codebase for thread-safety violations, unsafe shared mutability, and reentrancy bugs:
1. Non-Thread-Safe Shared Collections: Identify standard collections (e.g., standard Maps, Dictionaries, Lists, Slices) accessed or modified across multiple threads/goroutines simultaneously without synchronization.
2. Unsafe Singleton & Static State: Check if singleton services, dependency injection containers, or static class members hold mutable state modified during request lifecycles.
3. Thread-Local Storage & Context Leaks: Check if thread-local variables or asynchronous context trackers (`AsyncLocalStorage`, `ThreadLocal`) leak user authentication data across requests reused in thread pools.
4. Visibility & Memory Barrier Flaws: In compiled multi-threaded languages, check for missing memory barriers, volatile modifiers, or atomic wrappers that cause threads to read stale CPU cache values.
5. Non-Reentrant Mutex Deadlocks: Check if recursive functions or reentrant execution paths attempt to acquire non-reentrant locks they already hold.

### PHASE 2: PLAN
Design a robust, thread-safe memory and concurrency architecture:
1. Immutability & Copy-on-Write:
   - Refactor shared data structures to immutable models or Copy-on-Write (CoW) patterns where mutations create new instances, eliminating synchronization overhead for readers.
2. Concurrent Data Structures:
   - Replace standard collections with thread-safe primitives (e.g., `ConcurrentHashMap`, `sync.Map`, thread-safe queues) optimized for high read-to-write ratios.
3. Actor Model & Message Passing:
   - Transition shared mutable state to isolated Actor/CSP patterns (e.g., Go channels, Erlang/Akka-style actors) where a single designated thread owns and mutates the state via message passing.
4. Read-Write Mutex (RWLock) Optimization:
   - Implement Reader-Writer Locks (`RWMutex`) allowing unlimited simultaneous concurrent readers while serializing exclusive writes.

### PHASE 3: TEST
Generate a multi-threaded stress testing and verification suite:
1. Parallel Read/Write Saturation Test: Spin up 100 concurrent threads executing 100,000 mixed reads and writes against the shared component; assert zero race conditions, data corruption, or panic crashes.
2. Memory Sanitizer Pipeline: Provide complete configuration commands for runtime thread sanitizers (e.g., `go test -race`, Clang/GCC `-fsanitize=thread`, Valgrind Helgrind).
3. Thread-Local Isolation Benchmark: Run 1,000 simulated requests across 10 shared worker threads; assert that request context, tenant IDs, and user sessions never bleed into subsequent tasks.
4. RWLock Contention Benchmark: Benchmark throughput under 95% reads / 5% writes; assert linear scalability across available CPU cores compared to standard exclusive mutexes.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.