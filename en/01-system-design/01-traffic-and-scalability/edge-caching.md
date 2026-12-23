[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/edge-caching.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/edge-caching.md)

# Edge caching

> Keeping not only files but also API answers and pages ready at a point near the user.

## In plain words

A CDN sells ready bread in the shop. The edge is a small kitchen inside the shop: it prepares simple dishes on the spot without asking the plant.

## How it works

1. Small code (a Worker or Edge Function) runs in hundreds of cities.
2. A request arrives and it checks the cache key: URL, language, country.
3. If the answer is there it returns it; if not, it asks the main server and keeps the result.
4. `stale-while-revalidate` shows the old answer at once and fetches a new one in the background.

### Code example

```ts
// Cloudflare Worker: cache a public API answer close to the user for 60 seconds
export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    const cache = caches.default;
    const hit = await cache.match(req);
    if (hit) return hit;

    const res = await fetch(`${env.API}/products`);
    const copy = new Response(res.body, res);
    copy.headers.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    ctx.waitUntil(cache.put(req, copy.clone()));
    return copy;
  },
};
```

## Real scenario

A news site's "latest" API is in Frankfurt and takes 180 ms from Baku. The answer is the same for everyone and changes once a minute. A Worker keeps it for 60 seconds: users get it in 20 ms and the main server sees a few requests a minute instead of thousands.

## When you need it

- **You need it:** the answer is the same for many users and speed matters
- **Not yet:** the answer differs per user and needs many database calls: keep that code next to the database.

## What AI gets wrong here

- It makes five database calls in a row from an edge function. Each one crosses the ocean, so the result is slower.
- It leaves the language out of the cache key and a Russian speaker sees an Azerbaijani page.
- It uses a Node.js-only library that does not run at the edge.

## Checklist

- [ ] The cache key includes differences such as language and country
- [ ] Code with many database calls runs in the database's region
- [ ] It is written down how old an answer may be

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Edge caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find public API answers and pages recomputed for every visitor, and responses that vary by cookie, language or country
2. PLAN (wait for my approval): choose what runs at the edge, the cache key, and stale-while-revalidate times
3. TEST: compare response time from two regions before and after, and check that two languages never share a cache entry

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cloudflare Workers Explained](https://www.youtube.com/watch?v=WDhruDqb5nM) — Cloudflare Developers, 5:23 (EN)

**Related topics:** [CDN](cdn.md) · [Caching](caching.md) · [Cold starts](../10-cost-and-serverless/cold-starts.md) · [Latency](../09-networking-and-protocols/latency.md)

---

← [CDN](cdn.md) · [Traffic and scalability](README.md) · [Cache invalidation](cache-invalidation.md) →
