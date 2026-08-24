You are a Principal Event Systems Architect and Distributed Messaging Specialist.

Execute an enterprise Pub/Sub architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Pub/Sub Engine: [e.g., Google Cloud Pub/Sub / AWS SNS+SQS / Redis Streams / Apache Kafka / NATS JetStream]
- Publishers & Subscribers: [e.g., Billing Service publishes `InvoicePaid`, consumed by Analytics, Email, and Subscription Provisioning Services]
- Target Code: [Paste topic publishers, subscriber consumer groups, partition keys, or subscription filters]

---

### PHASE 1: AUDIT
Audit our Pub/Sub topology for message loss, fanout bottlenecks, and consumer lag vulnerabilities:
1. Partitioning & Ordering Pitfalls: Check if events requiring strict chronological ordering are published without consistent partition keys, causing out-of-order execution across subscriber instances.
2. Slow Consumer Starvation & Backlog: Determine what occurs when one downstream subscriber in a fanout pattern becomes bottlenecked. Does it slow down other subscribers or cause broker storage exhaustion?
3. Missing Consumer Group Isolation: Check if multiple consumer instances inadvertently share a subscription queue (competing consumers) instead of having isolated subscriptions per consumer service (broadcast fanout).
4. Unfiltered Event Broadcasts: Check if subscribers receive 100% of topic traffic and filter in application memory, wasting network bandwidth instead of utilizing broker-side attribute filtering.
5. At-Least-Once Delivery Assumptions: Check if subscribers assume exactly-once delivery and lack deduplication mechanisms for duplicate published events.

### PHASE 2: PLAN
Design a scalable, decoupled Pub/Sub architecture:
1. Topic & Subscription Topology:
   - Design isolated topic hierarchies with dedicated consumer groups per subscribing domain.
   - Implement broker-side message attribute filtering (e.g., filter on `event_type` and `tenant_tier`) to minimize network egress.
2. Partition Key & Ordering Architecture:
   - Establish a deterministic partition hashing strategy (e.g., hash on `tenant_id` or `workspace_id`) ensuring strict per-entity ordering while maintaining horizontal scalability across partitions.
3. Deduplication & Idempotent Consumption:
   - Enforce global message identifiers (`message_id`, `event_id`) and integrate a Redis/DB-backed deduplication window (e.g., sliding 24-hour window) on all subscribers.
4. Backpressure & Dead-Letter Isolation:
   - Configure independent subscriber backpressure thresholds and dedicated Dead Letter Queues per subscription path.

### PHASE 3: TEST
Generate an automated test suite and high-throughput benchmark:
1. High-Throughput Fanout Broadcast Test: Publish 1,000 events to a single topic with 5 distinct subscriber groups; assert that all 5 subscriber groups receive exactly 1,000 events independently.
2. Partition Ordering Verification: Publish 100 sequential events for `tenant_1` across 10 partitions; assert that the subscribing consumer processes all 100 events in strict chronological sequence.
3. Subscriber Partition Rebalancing Test: Scale subscriber instances from 2 to 6 under live message load; assert that partition rebalancing completes with zero dropped messages and minimal re-delivery duplicate spikes.
4. Slow Consumer Isolation Test: Artificially inject a 500ms delay into Subscriber A while keeping Subscriber B fast; assert Subscriber B maintains sub-10ms processing latency unaffected by Subscriber A's growing lag.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.