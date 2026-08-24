You are a Principal Real-Time Systems Architect and WebSocket Infrastructure Engineer.

Execute an enterprise WebSocket architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Tech Stack: [e.g., Node.js `ws` / Socket.io / FastAPI WebSockets / Go Gorilla / Centrifugo]
- Deployment: Multi-instance cluster behind a Load Balancer (AWS ALB / Cloudflare / Nginx).
- Features: [e.g., Collaborative AI workspace, live chat, real-time agent execution telemetry]
- Target Code: [Paste WebSocket gateway handlers, connection managers, authentication hooks, or Pub/Sub adapters]

---

### PHASE 1: AUDIT
Audit our WebSocket implementation for multi-instance scaling bottlenecks, ghost connections, and memory leaks:
1. In-Memory Connection State (Horizontal Scaling Blocker): Check if active socket connections are stored in a local in-memory array/map, preventing users on Server A from communicating with users on Server B.
2. Ghost Connections & Socket Leaks: Check if the server lacks active ping/pong heartbeats. Do dead client sockets (e.g., laptop sleep, abrupt Wi-Fi disconnect) linger indefinitely, exhausting file descriptors and memory?
3. Unauthenticated Long-Lived Connections: Check if authentication is evaluated solely during the initial HTTP upgrade request without periodic re-validation, allowing revoked or expired tokens to stay connected indefinitely.
4. Broadcast Event Loop Blocking: Check if broadcasting a message to 1,000 clients iterates through sockets synchronously on the main thread, freezing server I/O.
5. Ingress Timeout Termination: Check if reverse proxies or load balancers abruptly sever idle WebSocket connections due to misconfigured proxy read timeouts.

### PHASE 2: PLAN
Design a horizontally scalable, fault-tolerant WebSocket cluster:
1. Distributed State & Pub/Sub Adapter:
   - Decouple socket connections from application logic using a distributed Pub/Sub backplane (Redis Streams / Redis Pub/Sub / NATS).
   - Ensure a message published on any instance is routed across the backplane to the specific instance holding the recipient's connection.
2. Heartbeat & Dead-Connection Reaper:
   - Implement strict bidirectional ping/pong heartbeats (e.g., server sends ping every 30s; client must reply with pong within 5s; terminate socket on failure).
3. Rolling Re-Authentication Protocol:
   - Design an in-band re-authentication protocol where clients transmit refreshed JWTs every 15 minutes over the open socket; close connections cleanly if tokens expire without renewal.
4. Ingress Hardening & Buffer Tuning:
   - Configure proxy timeouts (e.g., `proxy_read_timeout 3600s;`), disable proxy buffering, and enable per-message deflate compression.

### PHASE 3: TEST
Generate an automated concurrency and resilience test suite:
1. Multi-Instance Cross-Node Broadcast Test: Connect Client A to Node 1 and Client B to Node 2; publish an event to Client B from Node 1; assert Client B receives the event via the Redis backplane in $<20\text{ms}$.
2. Ghost Connection Reaper Test: Artificially sever client network traffic without sending TCP FIN packets; verify the server detects the missing pong heartbeat and cleans up the socket within 35 seconds.
3. Re-Authentication Expiration Test: Establish a socket connection with a token expiring in 5 seconds; do not send a refresh payload; assert the server closes the connection with code `4401 Unauthorized`.
4. High-Concurrency Connection Soak Benchmark: Use Artillery or k6 to open and maintain 10,000 concurrent WebSocket connections; measure memory usage per socket (assert $<50\text{KB}$/connection) and assert zero event loop lag.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.