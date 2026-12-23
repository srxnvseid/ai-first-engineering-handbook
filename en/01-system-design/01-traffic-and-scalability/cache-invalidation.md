[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/cache-invalidation.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/cache-invalidation.md)

# Cache invalidation

> Removing or refreshing the old copy in the cache when the source changes.

## In plain words

You wrote a friend's number on a note. They change it, and your note still has the old one. Either you throw the note away from time to time (TTL), or your friend tells you "it changed" (a delete event).

## How it works

1. **By time (TTL):** the entry disappears after a while. The simplest way.
2. **Delete on write:** update the database, then delete the matching key.
3. **By tag:** one command clears every page tagged `product:42`.
4. **Versioned name:** like `app.3f9a.css`. When the file changes, so does the name, and nothing needs deleting.

```mermaid
flowchart LR
A[Admin changes a price] --> D[(Database)]
D --> X[delete key product:42]
X --> N[Next request loads the new one]
```

## Real scenario

An admin lowers a phone from 1,200 to 999 AZN. The product page shows the new price and the search page the old one, because it uses another key. A customer sees two prices and writes to support. With both pages tagged `product:42`, one purge fixes both.

## When you need it

- **You need it:** showing old data does harm: prices, permissions, statuses
- **Not yet:** a few minutes of delay is fine: just use a short TTL.

## What AI gets wrong here

- It clears the cache first and writes the database second. A request in between puts the old value back.
- It deletes one key and forgets other pages that show the same data.
- It does not clear the cache when a permission is removed, so the person still gets in.

## Checklist

- [ ] For every cached value you can answer "when is it removed?"
- [ ] The database is written first, then the key is deleted
- [ ] Even if the delete fails, the TTL removes old data

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Cache invalidation" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list each cached value, every place that changes its source, and the updates that do not clear the cache
2. PLAN (wait for my approval): choose TTL, delete-on-write or tags per value, and the order of database write and cache delete
3. TEST: change a record and measure how long the old value is visible on every page that shows it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Caching Pitfalls Every Developer Should Know](https://www.youtube.com/watch?v=wh98s0XhMmQ) — ByteByteGo, 6:41 (EN)

**Related topics:** [Caching](caching.md) · [CDN](cdn.md) · [Eventual consistency](../05-databases-and-data/eventual-consistency.md) · [Pub/Sub](../03-messaging-and-async/pub-sub.md)

---

← [Edge caching](edge-caching.md) · [Traffic and scalability](README.md) · [Autoscaling](autoscaling.md) →
