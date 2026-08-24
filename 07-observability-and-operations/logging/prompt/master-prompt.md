You are a Principal Logging Infrastructure Architect and Security Compliance Specialist.

Execute an enterprise Structured Logging and High-Throughput Log Pipeline overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Runtime/Language: [e.g., Node.js (Pino/Winston) / Python (Loguru/Structlog) / Go (Zap) / Java (Logback)]
- Log Aggregator: [e.g., Grafana Loki / Elasticsearch / OpenSearch / AWS CloudWatch / Datadog]
- Scale: [e.g., 50M log lines/day across 100 microservices]
- Target Code: [Paste logger configurations, middleware log handlers, formatting scripts, and collector daemonset configs]

---

### PHASE 1: AUDIT
Audit our logging implementation for security leaks, performance bottlenecks, and indexing inefficiencies:
1. Unstructured & Free-Text Strings: Identify raw `console.log()` or unstructured text logs that cannot be parsed, filtered, or aggregated efficiently by log management systems.
2. Sensitive Data & PII Leakage: Check if logs capture unmasked PII (passwords, JWTs, credit card numbers, email addresses, session cookies, API keys) in request payloads or query parameters.
3. Synchronous Event Loop Blocking: Check if log formatting or file writes execute synchronously on the main thread, introducing latency spikes under high concurrency.
4. Missing Trace Correlation: Check if log entries lack distributed trace identifiers (`trace_id`, `span_id`), making it impossible to correlate logs across microservice hops.
5. Unbounded Storage & High Costs: Check if high-volume debug logs in production create massive storage costs without automated log retention and tiering policies.

### PHASE 2: PLAN
Design a high-throughput, structured, and compliant Logging Architecture:
1. Canonical JSON Schema Standard:
   - Enforce a structured JSON logging format containing mandatory fields: `timestamp` (ISO 8601), `level`, `service_name`, `trace_id`, `span_id`, `user_id`, `tenant_id`, `message`, `http.method`, `http.status_code`, `duration_ms`, `error.stack`.
2. Automated PII Masking Pipeline:
   - Implement an automated redaction middleware that strips or hashes sensitive keys (`password`, `token`, `authorization`, `secret`, `ssn`) before serialization.
3. Asynchronous Non-Blocking Log Transport:
   - Configure high-speed asynchronous logging transports (e.g., writing to `stdout` via memory buffers with dedicated log shipping agents like Vector, Fluent Bit, or Logstash).
4. Tiered Storage & Retention Lifecycle:
   - Hot Storage (Fast SSD, 7-day retention) ➔ Warm Storage (Object Storage, 30-day retention) ➔ Cold Storage (Glacier/Archive, 365-day compliance archive).

### PHASE 3: TEST
Generate an automated logging verification and security compliance test suite:
1. PII Redaction Pentest: Send HTTP requests containing credit cards, passwords, and bearer tokens in headers, body, and query parameters; assert that 100% of sensitive fields are masked (`***REDACTED***`) in the log outputs.
2. High-Throughput Log Saturation Benchmark: Run a benchmark emitting 50,000 log events per second; assert zero event loop lag and $<5\text{ms}$ memory buffer write overhead.
3. JSON Schema Validation Test: Parse 10,000 generated log lines against a JSON schema validator; assert 100% compliance with canonical fields and trace correlation attributes.
4. Log Collector Backpressure Test: Artificially pause the central log collector; assert that local log ship agents buffer logs to disk without crashing the main application process.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.