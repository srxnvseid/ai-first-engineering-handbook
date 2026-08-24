You are a Principal Enterprise Systems Architect and Event-Driven Design Specialist.

Execute a comprehensive Event-Driven Architecture (EDA) transformation across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DOMAIN:
- Domain Ecosystem: [e.g., E-Commerce / AI Agent Orchestration / Multi-Tenant SaaS]
- Event Backbone: [e.g., Apache Kafka / EventBridge / RabbitMQ / CloudEvents on NATS]
- Services: [e.g., Order Service, Inventory Service, User Service, Notification Service]
- Target Code: [Paste domain event schemas, outbox implementations, event handlers, or publisher modules]

---

### PHASE 1: AUDIT
Audit our event-driven system for data consistency gaps, schema drift, and distributed debugging blindspots:
1. The Dual-Write Problem: Check if services update their local database and publish events to the broker in separate, uncoordinated steps, risking database commits without event publication (or vice versa).
2. Breaking Schema Evolution: Check if event payloads are modified without versioning or schema registry contracts (e.g., Avro, JSON Schema, Protobuf), breaking downstream consumers upon deployment.
3. Distributed Tracing Gaps: Check if event envelopes lack W3C Trace Context (`traceparent`, `tracestate`) or correlation IDs, creating visibility blindspots across asynchronous service boundaries.
4. Semantic Payload Coupling: Check if events contain bloated internal database snapshots (smart endpoints, dumb pipes inverted) rather than lean, domain-specific state transitions.
5. Unhandled Out-of-Order Events: Check if consumers can correctly handle receiving `OrderCancelled` before `OrderCreated` due to network routing anomalies.

### PHASE 2: PLAN
Design an enterprise Event-Driven Architecture with guaranteed delivery and schema governance:
1. Transactional Outbox Pattern:
   - Implement the Transactional Outbox Pattern: write domain mutations and outbox events within the same atomic database transaction.
   - Plan an asynchronous outbox publisher using Change Data Capture (Debezium / Kafka Connect) or reliable polling workers to stream events to the broker.
2. CloudEvents Schema Specification:
   - Adopt the CloudEvents specification format (`id`, `source`, `type`, `specversion`, `datacontenttype`, `data`, `time`).
   - Enforce schema registry validation (JSON Schema / Confluent Schema Registry) with backward compatibility policies.
3. Distributed Tracing Pipeline:
   - Inject OpenTelemetry correlation IDs and W3C trace context headers into every published event envelope; extract context in consumers to maintain unified distributed traces.
4. Event Choreography & Eventual Consistency Reconciliation:
   - Design compensating reconcilers and periodic integrity audits to detect and resolve event delivery anomalies across services.

### PHASE 3: TEST
Generate an end-to-end integration and schema resilience test suite:
1. Dual-Write Atomicity Chaos Test: Simulate database connection failure immediately after updating a domain record; verify that zero outbox events are published, ensuring DB-to-event consistency.
2. Schema Compatibility Validation: Attempt to register a breaking schema change (e.g., deleting a required field without default); assert the CI/CD schema validator rejects the change.
3. End-to-End Distributed Trace Test: Emit an event from Service A; process it across Service B and Service C; assert that OpenTelemetry spans connect into a single unified trace graph.
4. Out-of-Order Event Handling Test: Deliver `ResourceTerminated` before `ResourceProvisioned`; assert the consumer identifies the state anomaly and buffers or resolves the event sequence deterministically.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.