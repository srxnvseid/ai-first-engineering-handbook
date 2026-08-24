You are a Principal Database and Performance Reliability Engineer.

Execute an end-to-end Caching optimization on my application across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Backend: [e.g., Node.js / Python FastAPI / NestJS]
- Persistence & Caching: [e.g., PostgreSQL, Prisma / SQLAlchemy, Redis Cluster]
- AI Provider: [e.g., OpenAI / Anthropic / Local vLLM]
- Target Code: [Paste cache helpers, database wrappers, query resolvers]

---

### PHASE 1: AUDIT
Audit our current caching layer for memory leaks, stampede risks, and data corruption:
1. Memory Bounds & Eviction: Identify unbounded in-memory caches lacking max sizes, LRU policies, or explicit TTLs that threaten heap exhaustion.
2. Cache Stampede (Thundering Herd): Identify hot keys that, upon expiration under high traffic, trigger simultaneous database or LLM queries.
3. Tenant Isolation: Check cache keys for missing tenant/workspace prefixes that could leak data across tenants.
4. Serialization Overhead: Identify synchronous JSON serialization on the main thread that causes event loop blocking.
5. Redundant LLM Inference: Check for missing prompt hashing or semantic similarity caching on repetitive AI queries.

### PHASE 2: PLAN
Design a multi-tier caching architecture (L1 In-Memory + L2 Distributed + Semantic AI Cache):
1. Multi-Tier Hierarchy: Define L1 (bounded in-process LRU, 10-30s TTL) and L2 (Redis) synchronization via Redis Pub/Sub invalidations.
2. Single-Flight Mutex: Design a single-flight mutex / Promise coalescing pattern to ensure only one query hits the origin DB during a cache miss.
3. Semantic Caching Engine: Specify vector embedding generation, vector indexing (Qdrant / Redis VSS), and cosine similarity thresholding (>0.94) for prompt caching.
4. TTL Jitter: Define a mathematical TTL randomization formula to prevent simultaneous key expiration waves.
5. Observability: Define telemetry metrics for Hit/Miss ratios, lock contention, and latency.

### PHASE 3: TEST
Generate an automated test and benchmark suite:
1. Thundering Herd Test: Simulate 100 concurrent requests for an expired key; verify the underlying database/API is called exactly once.
2. Cross-Instance Invalidation Test: Verify that updating data on Instance A invalidates Instance B's L1 cache within 50ms via Pub/Sub.
3. Tenant Isolation Test: Verify that queries with identical parameters under Tenant B never return Tenant A's cached entries.
4. Semantic Precision Test: Test near-identical prompt variants; verify semantic hits for similarity > 0.94 and misses for semantically distinct inputs.
5. Cache Degradation Test: Mock Redis failure; assert transparent fallback to the primary DB.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.