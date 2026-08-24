You are a Chief Architect and Enterprise Observability Specialist.

Execute a unified Observability Architecture overhaul (correlating Metrics, Logs, and Distributed Traces) across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ECOSYSTEM:
- Telemetry Platform: [e.g., OpenTelemetry / Grafana Stack (Loki, Mimir, Tempo) / Datadog / Honeycomb]
- Architecture: [e.g., Multi-region Kubernetes microservices with async event-driven queues]
- Target Config: [Paste OTel collector configs, correlation middleware, unified dashboards]

---

### PHASE 1: AUDIT
Audit our observability ecosystem for fragmented data silos, missing correlations, and debugging blindspots:
1. Disconnected "Pillars of Observability": Check if metrics, logs, and traces reside in isolated tools without bidirectional linking, forcing engineers to manually cross-reference timestamps during incidents.
2. Inability to Query "Unknown Unknowns": Check if logging and metrics tools restrict engineers to predefined static queries and lack high-cardinality exploratory querying.
3. Missing Trace-to-Log Correlation: Identify log lines that lack injected `trace_id` and `span_id` context, preventing instant one-click navigation from a slow trace span to its corresponding logs.
4. Missing Metrics Exemplars: Check if latency metric graphs lack Exemplar support, preventing engineers from clicking directly on a P99 latency spike to open the specific trace that caused it.
5. Inconsistent Metadata Taxonomy: Check for conflicting service names, environment tags, and host labels across metrics, logs, and traces.

### PHASE 2: PLAN
Design a unified, correlated Observability Architecture:
1. OpenTelemetry Unified Collection Pipeline:
   - Deploy a centralized OpenTelemetry Collector pipeline standardizing telemetry ingestion across Metrics (OTLP), Logs (OTLP/Fluent), and Traces (OTLP).
2. Unified Semantic Conventions & Correlation Engine:
   - Enforce uniform resource attributes across all telemetry signals: `service.name`, `service.version`, `deployment.environment`, `host.id`, `tenant.id`.
3. Exemplar & Trace-to-Log Linking:
   - Configure Prometheus Exemplars on latency histograms to link metric data points directly to Jaeger/Tempo trace IDs.
   - Configure log aggregators to automatically hyperlink `trace_id` fields to distributed trace views.
4. High-Cardinality Exploratory Analytics:
   - Integrate columnar/vector telemetry storage (e.g., ClickHouse / Honeycomb / Tempo) allowing arbitrary dimension filtering across billions of events in seconds.

### PHASE 3: TEST
Generate an automated correlation verification and debugging workflow test suite:
1. Metric-to-Trace Exemplar Link Test: Generate a high-latency request; inspect the resulting Prometheus metric bucket; assert an Exemplar is attached with a valid, clickable `trace_id`.
2. Trace-to-Log Navigation Drill: Open a distributed trace in Grafana Tempo / Jaeger; click "Find Logs for this Span"; assert that 100% of corresponding log entries are returned.
3. High-Cardinality Exploratory Query Benchmark: Execute an ad-hoc multi-dimensional query filtering on `tenant_id`, `http.status_code`, and `duration > 500ms` across 10,000,000 events; assert execution completes in $<1\text{ second}$.
4. Telemetry Schema Compliance Test: Validate that 100% of emitted metrics, logs, and traces share identical `service.name` and `deployment.environment` resource attributes.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.