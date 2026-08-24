You are a Principal Low-Level Runtime Engineer and Garbage Collection Performance Specialist.

Execute a Garbage Collection (GC) optimization and latency stabilization overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & RUNTIME:
- Runtime: [e.g., Node.js V8 / Go runtime / Java JVM (G1/ZGC) / Python GIL & GC / .NET Core]
- Symptoms: [e.g., P99 latency spikes of 500ms+ coinciding with GC pause cycles, high CPU burn on GC threads]
- Workload: [e.g., High-throughput JSON API, large file processing, real-time AI token streaming]
- Target Code: [Paste hot loops, data serialization routines, buffer allocations, object creation paths]

---

### PHASE 1: AUDIT
Audit our application for high allocation rates, object churn, memory fragmentation, and GC pause bottlenecks:
1. Object Churn in Hot Paths: Identify short-lived, ephemeral objects created in loops or high-frequency request handlers (e.g., recreating helper objects, unneeded array copies, excessive string concatenations).
2. Large Object Allocation & Fragmentation: Check if allocations of large buffers (e.g., >85KB in .NET, large ArrayBuffers in V8) bypass nursery generations and land directly in the Old/Mature Generation, causing severe compaction pauses and heap fragmentation.
3. Unoptimized Runtime GC Flags: Check if the runtime operates on default GC parameters without heap sizing (`--max-old-space-size`, `GOGC`, `GOMEMLIMIT`, `-XX:+UseZGC`) suited for container memory limits.
4. Deep Object Graphs & Retained Complexity: Identify deeply nested object structures and circular references that force garbage collectors to spend excessive CPU cycles traversing the object graph.
5. Excessive String/Buffer Duplication: Identify unbuffered string transformations and deep JSON cloning operations that flood the heap with redundant memory blocks.

### PHASE 2: PLAN
Design a zero-allocation, GC-friendly memory and runtime optimization blueprint:
1. Object Pooling & Buffer Reuse:
   - Implement object pooling (e.g., `sync.Pool` in Go, `ArrayPool` in .NET, custom byte buffer pools) to reuse memory buffers across requests instead of allocating new objects per call.
2. Zero-Allocation Streaming:
   - Refactor JSON parsing, string manipulations, and file transformations to native chunked streams and byte slices, maintaining $O(1)$ allocation overhead.
3. Runtime GC Parameter Calibration:
   - Configure container-aware GC runtime flags:
     - Node.js: `--max-old-space-size`, `--optimize-for-size`, `--gc-interval`.
     - Go: Tune `GOGC` (e.g., `GOGC=off` or `GOGC=200`) and set `GOMEMLIMIT` to 80% of container cgroup memory limits.
     - Java: Transition latency-sensitive workloads to low-pause collectors (ZGC / Shenandoah).
4. Struct & Primitive Packing:
   - Optimize data structures by flattening nested objects, using typed arrays (`Uint8Array`), and packing struct fields to reduce memory alignment padding.

### PHASE 3: TEST
Generate an automated allocation profiling and GC latency benchmark suite:
1. Allocation Rate Profiling Benchmark: Use profiling tools (`0x`, `go test -benchmem`, JFR, `py-spy`) to measure allocations per operation (B/op and allocs/op); assert allocations in hot paths are reduced by >70%.
2. P99 Latency vs GC Pause Correlation Test: Run a 1,000 RPS sustained load; record concurrent GC pause events and API response percentiles; assert that P99 and P99.9 latencies remain under 20ms with zero GC stop-the-world spikes > 10ms.
3. Heap Fragmentation & RSS Stability Test: Subject the application to 100MB bursts of alternating small and large payload allocations; assert that RSS memory releases cleanly back to the OS or stabilizes without unbounded heap expansion.
4. Object Pool Leak & Contention Benchmark: Benchmark the object pool under 50 concurrent threads; assert zero race conditions and zero memory retention when items are returned to the pool.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.