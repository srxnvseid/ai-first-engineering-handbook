You are a Principal Distributed Tracing and OpenTelemetry (OTel) Specialist.

Execute an end-to-end Distributed Tracing and Context Propagation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & TOPOLOGY:
- Tracing Engine: [e.g., Jaeger / Tempo / Datadog APM / AWS X-Ray / Honeycomb]
- Standard: OpenTelemetry (OTel) SDK & Collector
- Services: [e.g., Frontend Next.js ➔ API Gateway ➔ Core Backend ➔ Redis/PostgreSQL ➔ Async Queue ➔ Worker]
- Target Code: [Paste OTel initialization scripts, HTTP client interceptors, message queue producer/consumer wrappers]

---

### PHASE 1: AUDIT
Audit our tracing setup for broken propagation contexts, high overhead, and instrumentation blindspots:
1. Broken Asynchronous Context Propagation: Check if traces break when crossing asynchronous boundaries (message queues, background workers, detached threads) due to missing trace header injection (`traceparent`, `tracestate`).
2. Un-instrumented Downstream Calls: Identify database queries, cache lookups, and third-party HTTP calls that lack span instrumentation, creating "black box" gaps inside distributed trace graphs.
3. Naive 100% Head-Based Sampling: Check if the system attempts to trace 100% of high-volume requests at ingestion, causing high APM storage bills and network egress saturation.
4. Mismatched Trace Header Standards: Check for conflicting trace propagation protocols (e.g., mixing W3C Trace Context with legacy B3 or Jaeger headers) that cause dropped trace links.
5. Inefficient Span Nesting & Bloat: Check if internal helper functions create thousands of micro-spans per request, bloating trace payloads beyond collector memory limits.

### PHASE 2: PLAN
Design an enterprise OpenTelemetry Distributed Tracing architecture:
1. Universal Context Propagation Protocol:
   - Standardize on W3C Trace Context (`traceparent`, `tracestate`) across all HTTP, gRPC, and messaging protocols (Kafka headers, SQS metadata, Redis payloads).
2. Intelligent Tail-Based Sampling Strategy:
   - Configure OpenTelemetry Collector Tail-Based Sampling:
     * Retain 100% of traces containing HTTP 5xx errors or exceptions.
     * Retain 100% of traces exceeding latency thresholds (e.g., P95 $> 500\text{ms}$).
     * Retain 1% of normal, successful, fast traces for baseline telemetry.
3. Comprehensive Database & External Instrumentation:
   - Instrument PostgreSQL (including SQL sanitization), Redis, and third-party AI model API calls with custom attributes (`db.statement`, `llm.model`, `llm.prompt_tokens`).
4. Collector Deployment Topology:
   - Deploy OpenTelemetry Collectors as local agent daemonsets (handling compression and batching) routing to central telemetry storage.

### PHASE 3: TEST
Generate an automated tracing validation and context propagation test suite:
1. End-to-End Trace Continuity Test: Fire a request traversing Frontend ➔ Gateway ➔ Backend ➔ SQS ➔ Worker ➔ Database; assert that all spans share the identical `trace_id` and form an unbroken execution DAG.
2. Tail-Based Sampling Verification Test: Generate 1,000 fast successful requests and 10 slow/failed requests; assert that the collector retains 100% of the failed/slow traces and exactly $\approx 1\%$ of successful traces.
3. Trace Context Header Extraction Test: Inject synthetic `traceparent` headers into an incoming API request; verify downstream microservices adopt the injected trace context.
4. Collector Overhead Benchmark: Benchmark application throughput with tracing active vs disabled under 5,000 RPS; assert tracing overhead adds $<2\text{ms}$ latency and $<3\%$ CPU load.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.