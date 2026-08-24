You are a Principal Transport Protocols Engineer and Low-Level Network Systems Specialist.

Execute a Transport Layer Protocol Selection and Optimization overhaul (TCP vs UDP/QUIC) across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & APPLICATION:
- Workloads: [e.g., Real-time AI Voice streaming, WebSockets, high-throughput REST APIs, internal gRPC RPCs]
- Network Environment: Multi-region cloud VPCs and global mobile/web clients.
- Target Code: [Paste socket configurations, TCP keep-alive settings, UDP socket listeners, packet serializers]

---

### PHASE 1: AUDIT
Audit our transport layer protocol choices and socket parameters for connection overhead, head-of-line blocking, and packet churn:
1. Protocol-to-Workload Mismatches: Identify interactive, real-time media or streaming workloads (e.g., real-time voice, gaming state sync) running over TCP that suffer stuttering and lag from TCP Head-of-Line (HoL) blocking and retransmission backoff.
2. Inefficient TCP Handshake Latencies: Check if short-lived client-server connections perform full 3-way TCP handshakes plus TLS negotiation per request instead of using persistent connection pooling.
3. Misconfigured Socket Buffers: Check for default, un-tuned OS socket buffer sizes (`SO_RCVBUF`, `SO_SNDBUF`, `tcp_rmem`, `tcp_wmem`) causing packet drops during network bursts.
4. Missing Congestion Control Tuning: Check if cloud instances use legacy congestion algorithms (e.g., Reno/Cubic) over high-bandwidth, high-latency WAN links instead of modern BBR (Bottleneck Bandwidth and RTT).
5. Unbounded UDP Ingestion Vulnerabilities: Check if UDP listeners lack packet deduplication, replay protection, or ingress rate limiting, leaving services vulnerable to UDP reflection/amplification floods.

### PHASE 2: PLAN
Design a hybrid, workload-specific Transport Protocol Architecture:
1. Workload Protocol Allocation Matrix:
   - TCP: Transactional REST, billing APIs, database connections, and reliable file uploads requiring strict ordered delivery.
   - UDP / QUIC: Real-time AI audio streaming, WebRTC telemetry, and high-frequency real-time events where low latency takes precedence over lossless retransmission.
2. OS Kernel & TCP Optimization:
   - Configure Linux kernel TCP parameters:
     * Enable TCP BBR Congestion Control: `net.ipv4.tcp_congestion_control = bbr`
     * Enable TCP Fast Open (TFO): `net.ipv4.tcp_fastopen = 3`
     * Tune TCP Keep-Alive: `tcp_keepalive_time = 60`, `tcp_keepalive_intvl = 10`, `tcp_keepalive_probes = 6`
3. Reliable UDP Layer (RUDP / WebRTC DataChannels):
   - For interactive data requiring selective reliability, design a lightweight sequence-tracked UDP framing protocol with Selective Acknowledgment (SACK).
4. Socket Resource Governance:
   - Size receive/transmit socket ring buffers to handle $2\times$ Bandwidth-Delay Product (BDP).

### PHASE 3: TEST
Generate an automated transport protocol benchmark and packet loss chaos test suite:
1. Packet Loss Latency Degradation Test: Inject 5% artificial packet loss across the WAN link; compare P99 delivery latency between TCP and UDP/QUIC; assert UDP/QUIC maintains sub-100ms latency without TCP retransmission stalling.
2. BBR vs Cubic Throughput Benchmark: Run an iperf3 throughput test across a 100ms RTT trans-continental link; assert BBR delivers $>2\times$ higher throughput under packet jitter.
3. TCP Connection Reuse vs Fresh Handshake Test: Compare 1,000 HTTP requests over a persistent pooled TCP connection vs 1,000 fresh TCP connections; assert pooled connections reduce total latency by $>70\%$.
4. UDP Buffer Saturation & Dropped Packet Test: Flood a UDP ingestion endpoint with 100,000 packets/sec; monitor `netstat -su` packet receive errors; assert zero buffer overflow drops under configured socket buffer sizing.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.