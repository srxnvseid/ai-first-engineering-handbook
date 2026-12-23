[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/vertical-scaling.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/vertical-scaling.md)

# Vertical scaling

> Giving the same server more CPU, memory or disk without changing the design.

## In plain words

Your small car no longer fits the cargo. Instead of hiring a second driver you buy a bigger car. It is simple, but even the biggest car has a limit, and if it breaks the work stops.

## How it works

1. First measure which resource runs out: CPU, RAM, disk or connections.
2. Pick one size up in the dashboard.
3. The server usually restarts for a few minutes.
4. The code does not change, which is why it is a good first step.

## Real scenario

Your Supabase project runs on Micro (1 GB RAM, $10 a month) and queries take 2 seconds in the evening. Small (2 GB, $15) keeps most tables in memory and the time falls to 200 ms. That is far cheaper than two weeks of architecture work.

## When you need it

- **You need it:** the database is slowing down and you are far from the largest size
- **Not yet:** the problem is a missing index: a bigger server only hides it.

## What AI gets wrong here

- It suggests microservices and Kubernetes when one size up would do.
- It ignores the restart and changes the size at the busiest hour.
- It does not mention that Postgres or Node settings stay at old values after adding RAM.

## Checklist

- [ ] You know in numbers which resource runs out
- [ ] The change happens in a quiet hour
- [ ] You know the price of the next size

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Vertical scaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): collect CPU, memory, disk and connection use at peak and find the resource that runs out first
2. PLAN (wait for my approval): compare the next server size with fixing the slowest three queries, including price
3. TEST: repeat the same load before and after the change and compare p95 latency

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — ByteByteGo, 9:20 (EN)

**Related topics:** [Horizontal scaling](horizontal-scaling.md) · [Query optimization](../05-databases-and-data/query-optimization.md) · [Cost optimization](../10-cost-and-serverless/cost-optimization.md) · [Capacity planning](../../02-architecture/capacity-planning.md)

---

← [Horizontal scaling](horizontal-scaling.md) · [Traffic and scalability](README.md) · [Backpressure](backpressure.md) →
