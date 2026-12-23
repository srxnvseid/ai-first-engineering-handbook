[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/eventual-consistency.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/eventual-consistency.md)

# Eventual consistency

> Copies become the same not at once, but a little later.

## In plain words

Not everyone hears about a friend's wedding in the same minute. By evening they all know. In between, someone may speak with old information.

## How it works

1. A write lands in one place and is confirmed at once.
2. The change spreads to the other copies: cache, search index, replica.
3. In between, different answers are possible.
4. The app must know this and show it honestly.

## Real scenario

A seller adds a listing but does not see it in search because the index updates every 5 seconds. They add it again. The fix is not technical: say "Published, it will appear in search within a minute" and show it in their own list at once.

## When you need it

- **You need it:** for counts, feeds, search and statistics
- **Not yet:** for balances, the last item in stock, access rights.

## What AI gets wrong here

- It reads right after writing, gets the old value and calls it a bug.
- It does not say how long the delay can be.
- It writes no repair job, so after a lost event the copy stays wrong forever.

## Checklist

- [ ] Each copy has an allowed delay
- [ ] Users see their own change at once
- [ ] A nightly job reconciles data

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Eventual consistency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list places where data is copied (cache, replica, search index, counters, other services) and how long each can be behind
2. PLAN (wait for my approval): set an allowed delay for each, a way to show it honestly, and a repair job
3. TEST: delay each copy on purpose and check that nothing breaks and that it catches up

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Eventual Consistency? – System Design](https://www.youtube.com/watch?v=rpqsSkTIdAw) — the roadmap, 5:04 (EN)

**Related topics:** [CAP theorem](cap-theorem.md) · [Read replicas](read-replicas.md) · [Cache invalidation](../01-traffic-and-scalability/cache-invalidation.md) · [Event-driven architecture](../03-messaging-and-async/event-driven-architecture.md)

---

← [CAP theorem](cap-theorem.md) · [Databases and data](README.md) · [Database migrations](database-migrations.md) →
