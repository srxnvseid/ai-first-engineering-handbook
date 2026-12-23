[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/caching.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/caching.md)

# Caching

> Keeping a result close by so you do not compute it again every time.

## In plain words

You do not go to the shop for sugar every time you drink tea; you keep a jar in the kitchen. A cache is that jar: you take the result from nearby instead of going to the database. The catch is that what is in the jar can go stale.

## How it works

1. The app checks the cache first. If the value is there, it returns at once (cache hit).
2. If not (cache miss), it reads the database and stores the result with an expiry time (TTL).
3. When the time is up the entry disappears and the next request brings a fresh one.
4. Caches exist at several levels: browser, CDN, Redis, the app's own memory.

```mermaid
sequenceDiagram
participant A as App
participant R as Redis
participant D as Database
A->>R: get product:42
R-->>A: miss
A->>D: SELECT ...
D-->>A: row
A->>R: set product:42 (TTL 5 min)
Note over A,R: Next requests skip the database
```

### Code example

```ts
async function getProduct(id: string) {
  const key = `product:${id}`;
  const hit = await redis.get<Product>(key);
  if (hit) return hit;

  const product = await db.product.findUnique({ where: { id } });
  const ttl = 300 + Math.floor(Math.random() * 60); // jitter: keys do not expire together
  await redis.set(key, product, { ex: ttl });
  return product;
}
```

## Real scenario

A shop's home page runs 8 SQL queries per visit and takes 600 ms. On sale day 5,000 people a minute open it, which means 40,000 queries. Caching the product list for 60 seconds drops that to about 8 queries a minute, and the page opens in 40 ms.

## When you need it

- **You need it:** the same data is read often, changes rarely, and being a few seconds old is fine
- **Not yet:** the data differs every time or must be exact, like a balance or stock count.

## What AI gets wrong here

- It leaves the user ID out of the key, so one person's orders appear for someone else.
- It sets no TTL and the cache grows for months.
- It gives every key the same lifetime, so they all expire together and the database takes the hit.

## Checklist

- [ ] Every key has a TTL
- [ ] Keys for personal data include the user ID
- [ ] If Redis is down, the app reads the database and keeps working
- [ ] You can see the hit rate

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find slow or repeated reads, caches with no expiry or size limit, and keys that miss the user or tenant ID
2. PLAN (wait for my approval): choose what to cache, the TTL with jitter, and how one request at a time refills a hot key
3. TEST: expire a hot key under 100 parallel requests and expect one database query, and check that user B never sees user A's data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cache Systems Every Developer Should Know](https://www.youtube.com/watch?v=dGAgxozNWFE) — ByteByteGo, 5:48 (EN)

**Related topics:** [Cache invalidation](cache-invalidation.md) · [CDN](cdn.md) · [Edge caching](edge-caching.md) · [Prompt caching and AI cost](../../03-ai-systems/prompt-caching-and-cost.md)

---

← [Rate limiting](rate-limiting.md) · [Traffic and scalability](README.md) · [Load balancing](load-balancing.md) →
