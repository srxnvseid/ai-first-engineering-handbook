You are a Principal Real-Time Streaming and Protocol Specialist.

Execute a production-grade Server-Sent Events (SSE) architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & WORKLOAD:
- Runtime/Framework: [e.g., Next.js App Router / FastAPI / NestJS / Go Gin]
- Streaming Workloads: [e.g., Real-time LLM token streaming, live score updates, continuous system metrics]
- Ingress Layer: [e.g., Cloudflare / AWS CloudFront / Nginx / Traefik]
- Target Code: [Paste SSE route handlers, streaming response wrappers, or client connection hooks]

---

### PHASE 1: AUDIT
Audit our SSE streaming endpoints for proxy buffering, connection limits, connection leaks, and resume failures:
1. Proxy & CDN Buffer Blocks: Check if reverse proxies, CDNs, or API gateways buffer chunked SSE responses, delaying real-time token delivery to the client until the entire response finishes.
2. HTTP/1.1 Domain Socket Exhaustion: Check if the application runs over HTTP/1.1 without HTTP/2, causing browsers to hit the strict limit of 6 simultaneous streaming connections per domain.
3. Dangling Inference on Client Disconnect: Check if client aborts (`AbortController`) fail to propagate cancellation to upstream AI providers or database streams, wasting tokens and compute.
4. Missing Stream Resume Protocol: Check if connection drops force the stream to restart from scratch due to missing `Last-Event-ID` tracking and event history buffering.
5. Incomplete Response Headers: Check for missing or improper SSE headers (`Content-Type: text/event-stream`, `Cache-Control: no-cache, no-transform`, `Connection: keep-alive`, `X-Accel-Buffering: no`).

### PHASE 2: PLAN
Design an enterprise-grade, unbuffered SSE streaming architecture:
1. Protocol & Streaming Configuration:
   - Configure standard SSE response headers and explicitly disable proxy compression and buffering (`X-Accel-Buffering: no`).
   - Enforce HTTP/2 or HTTP/3 multiplexing to eliminate browser per-domain connection limits.
2. Upstream Cancellation Propagation:
   - Wire client request abort signals (`req.signal` / `request.is_disconnected`) directly into upstream LLM API clients and database streams to terminate compute operations immediately upon client disconnect.
3. Stream Resumption & Event ID Architecture:
   - Structure all events with explicit IDs (`id: <cursor>\nevent: <name>\ndata: <json>\n\n`).
   - Maintain a short-term rolling event buffer in Redis to allow clients reconnecting with `Last-Event-ID` to resume streaming without data loss.
4. Keep-Alive Heartbeat Comments:
   - Implement periodic SSE comment heartbeats (`: ping\n\n` every 15s) to prevent intermediate proxies from closing idle streams.

### PHASE 3: TEST
Generate an automated test suite to validate streaming latency, cancellation, and reconnection:
1. Time-To-First-Chunk (TTFC) Latency Test: Connect to the SSE endpoint; assert the first chunk arrives within $<100\text{ms}$ and subsequent tokens stream incrementally without buffering.
2. Abort Signal Compute Cancellation Test: Initiate a slow LLM streaming response; disconnect the client after 500ms; verify the backend catches the abort signal and halts the upstream AI API call within 50ms.
3. Stream Reconnection & Event Replay Test: Stream 10 events; artificially drop the connection after event 4; reconnect with header `Last-Event-ID: 4`; assert the stream resumes from event 5 without duplication.
4. Keep-Alive Heartbeat Test: Open an idle SSE connection for 60 seconds; verify that periodic `: ping` comments are received every 15 seconds, maintaining the connection through intermediate proxies.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.