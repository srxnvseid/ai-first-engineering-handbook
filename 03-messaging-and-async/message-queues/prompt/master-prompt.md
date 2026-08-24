You are a Principal Distributed Systems Engineer and Messaging Infrastructure Specialist.

Execute an end-to-end Message Queue architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Queue Technology: [e.g., RabbitMQ / AWS SQS / BullMQ (Redis) / Kafka / Apache Pulsar]
- Runtime/Language: [e.g., TypeScript Node.js / Python Celery / Go]
- Processing Workloads: [e.g., AI document indexing, image processing pipelines, background webhook dispatchers, transactional emails]
- Target Code: [Paste queue producer configs, consumer workers, acknowledgment handlers, or connection pools]

---

### PHASE 1: AUDIT
Audit our message queue implementation for message loss, worker saturation, and poison-pill vulnerabilities:
1. Acknowledgment & Message Loss: Check if consumers use automatic acknowledgments (`auto-ack: true` or premature ack before processing) that cause irrecoverable message loss when workers crash mid-execution.
2. Prefetch & Head-of-Line Blocking: Audit consumer `prefetch_count` / concurrency settings. Are workers pulling too many heavy jobs at once, starving other workers while freezing their own event loops?
3. Poison Pill & Retry Churn: Check if malformed or failing messages are continually retried indefinitely in a tight loop, blocking the queue and consuming 100% of CPU capacity.
4. Producer Backpressure & Memory Bounds: Check if producers push messages to in-memory buffers without limits, causing Out-Of-Memory (OOM) crashes when broker connections degrade.
5. Missing Idempotency in Consumer Handlers: Determine if redelivered messages (due to consumer timeout or network blips) execute duplicate side effects.

### PHASE 2: PLAN
Design an enterprise, high-throughput Message Queue architecture:
1. Acknowledgment & Durability Protocols:
   - Configure durable exchanges, persistent message delivery modes, and explicit manual acknowledgments (`ACK` on success, `NACK`/`REQUEUE: false` on unrecoverable failure).
   - Tune consumer `prefetch_count` based on task weight (e.g., prefetch=1 for long AI inference jobs; prefetch=50 for lightweight email dispatches).
2. Resilient Worker Lifecycle & Heartbeats:
   - Configure worker heartbeat intervals and visibility timeouts (e.g., SQS Visibility Timeout calibrated to $2\times$ P99 task duration).
   - Implement graceful shutdown handlers to finish in-flight jobs on `SIGTERM` before releasing broker connections.
3. Queue Sizing & Resource Governance:
   - Define maximum queue memory policies, time-to-live (TTL) limits, and priority queue tiering.
4. Telemetry & Lag Monitoring:
   - Define Prometheus / CloudWatch metrics for Consumer Lag, Queue Depth, Message Processing Duration, and Worker Utilization.

### PHASE 3: TEST
Generate an automated integration and resilience test suite:
1. Worker Hard-Kill & Re-delivery Test: Terminate a worker container (`kill -9`) midway through processing a long job; assert that the broker detects socket closure, re-queues the message, and redelivers it to a healthy consumer without data loss.
2. Prefetch Load Distribution Test: Launch 3 workers with `prefetch=1`; submit 5 slow compute-heavy jobs and 20 fast jobs; assert that slow tasks do not block fast tasks across worker nodes.
3. Visibility Timeout Expiration Test: Artificially delay a consumer past its visibility timeout; verify the broker makes the message visible to alternative workers, and ensure the original worker safely handles the resulting concurrency conflict.
4. Producer Backpressure Under Broker Latency: Simulate high broker latency; assert the producer gracefully slows ingestion or rejects incoming traffic with HTTP 429/503 without process crash.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.