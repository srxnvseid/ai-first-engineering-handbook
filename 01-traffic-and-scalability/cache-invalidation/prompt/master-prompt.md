You are a Principal Distributed Systems Engineer.

Execute an event-driven Cache Invalidation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Persistence & Cache: [e.g., PostgreSQL, Prisma / SQLAlchemy, Redis, CDN Edge]
- Data Model: [e.g., Organization -> Workspace -> Project -> AI Workflows]
- Target Code: [Paste database mutation resolvers, event listeners, cache purge utilities]

---

### PHASE 1: AUDIT
Audit our cache invalidation mechanisms for stale reads, over-purging, and race conditions:
1. Coarse-Grained Over-Purging: Check if mutations trigger global cache flushes (`cache.clear()`, `redis.flushdb()`) that wipe unrelated tenant caches.
2. Hierarchical Entity Invalidation Gaps: Check if mutating a parent entity (e.g., Workspace) leaves child entities (e.g., Projects) stale.
3. Mutation-Read Race Conditions: Analyze whether slow database writes allow fast concurrent reads to re-populate the cache with stale data.
4. Short TTL Dependency: Check if low arbitrary TTLs (e.g., 5 seconds) are being used as a substitute for event-driven invalidation.
5. Invalidation Floods: Check if bulk updates trigger hundreds of individual invalidation API calls without debouncing.

### PHASE 2: PLAN
Design an event-driven, tag-based Cache Invalidation framework using Surrogate Keys and Change Data Capture (CDC):
1. Surrogate Key (Tag) Taxonomy: Design a tagging strategy (`org:101`, `workspace:202`) attached to Redis records and emitted via `Surrogate-Key` / `Cache-Tags` headers to the CDN.
2. Event-Driven Pipeline: Plan the pipeline: DB Mutation -> CDC / Prisma Middleware -> Invalidation Bus (Redis Streams / RabbitMQ) -> Redis/CDN Purge Workers.
3. Soft Purging & SWR: Implement soft-purging to serve expired entries as stale fallbacks during background origin revalidations.
4. Mutation Debouncing: Design an invalidation buffer to batch and deduplicate rapid consecutive mutations to the same entity within a 200-500ms window.

### PHASE 3: TEST
Write an automated integration and concurrency test suite:
1. Hierarchical Tag Cascade Test: Cache Organization, Workspace, and Project records; update the Workspace; assert all child Project caches are purged while sibling workspaces remain cached.
2. Concurrent Read-Write Race Test: Fire 50 concurrent database updates alongside 100 simultaneous read requests; assert 100% of subsequent reads return fresh data once writes complete.
3. Invalidation Debounce Test: Emit 30 updates to the same cache tag within 100ms; verify the downstream purge consumer runs exactly once with the batched keys.
4. Soft-Purge Fallback Test: Invalidate a key and simulate a 2-second DB delay; assert requests receive the stale payload with `X-Cache-Status: STALE` during the refresh.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.