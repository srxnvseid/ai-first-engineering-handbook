[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/p99-latency.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/p99-latency.md)

# p99 latency

> The number that shows how long the slowest 1% of requests take.

## In plain words

In a class 99 pupils finish an exam in 1 hour and one in 5. The average is "1 hour 2 minutes" and hides the problem. p99 says "someone suffers for 5 hours".

## How it works

1. Requests are sorted by speed.
2. p50 is the middle; 95 of 100 are faster than p95; 99 are faster than p99.
3. If a page makes 20 requests, about 18% of users meet at least one p99.
4. You cannot average p99s of servers: histograms must be merged.

```mermaid
xychart-beta
title "Response time, ms"
x-axis ["p50", "average", "p95", "p99"]
y-axis "ms" 0 --> 4000
bar [90, 210, 700, 3800]
```

## Real scenario

The average is 210 ms and everyone is happy. p99 is 3.8 seconds. Who is that 1%? The customers with the most orders, because their lists are long. The most valuable customers get the worst service.

## When you need it

- **You need it:** you have enough requests (thousands a day)
- **Not yet:** 50 requests a day: look at each slow one.

## What AI gets wrong here

- It shows only the average.
- It averages the p99 of 10 servers.
- In a load test it measures only successful answers and leaves out timeouts.

## Checklist

- [ ] The dashboard has p50, p95 and p99
- [ ] You know who the slow 1% are
- [ ] Timed-out requests are counted too

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "p99 latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find dashboards and targets that use averages, and collect p50, p95 and p99 per route and per user group
2. PLAN (wait for my approval): explain what the slowest 1% have in common (big accounts, cold starts, locks, a country) and propose one fix
3. TEST: compare p99 for the same traffic a week before and a week after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Percentile Tail Latency Explained (95%, 99%) Monitor Backend performance with this metric](https://www.youtube.com/watch?v=3JdQOExKtUY) — Hussein Nasser, 6:15 (EN)

**Related topics:** [Tail latency](tail-latency.md) · [Metrics](../07-observability-and-operations/metrics.md) · [SLIs](../07-observability-and-operations/slis.md) · [Latency](latency.md)

---

← [Throughput](throughput.md) · [Networking and protocols](README.md) · [Tail latency](tail-latency.md) →
