[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/autoscaling.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/autoscaling.md)

# Autoscaling

> Adding servers automatically when load grows and removing them when it falls.

## In plain words

A restaurant calls extra waiters on Friday night but not on Monday. Guests do not wait, and the owner does not pay idle staff.

## How it works

1. The system watches a signal: CPU, requests per second or queue length.
2. When it passes the target, a new instance starts.
3. When load falls, it waits a while (cooldown) and stops the extras.
4. The minimum keeps the site alive and the maximum keeps the budget safe.

```mermaid
flowchart LR
M[Metric: queue length] --> R{ Above target? }
R -->|yes| P[+ server]
R -->|no, calm for 5 min| N[- server]
```

## Real scenario

A ticket site needs 2 servers on a normal day. When a concert goes on sale, traffic grows 20 times in 30 seconds, but a new server takes 2 minutes to start. For 2 minutes the site is frozen. The fix: open 20 servers by hand 10 minutes before the sale and let automation handle the rest.

## When you need it

- **You need it:** load changes a lot during the day or you run campaigns
- **Not yet:** you have a few hundred users a day: one small server is cheaper and simpler.

## What AI gets wrong here

- It watches only CPU. A server waiting for an LLM answer uses no CPU but is completely full.
- It sets no maximum, so an attack or an endless loop makes a huge bill.
- It adds servers while the database connection limit stays the same, and the database falls over.

## Checklist

- [ ] A minimum and maximum are set
- [ ] The signal measures the real bottleneck (requests or queue)
- [ ] The maximum server count fits the database connection limit
- [ ] There is a spending alert

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Autoscaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the current scaling signal, missing minimum and maximum, slow start-up and the database connection limit
2. PLAN (wait for my approval): choose the metric (requests or queue length), min, max, cooldown and a monthly spending cap
3. TEST: raise load step by step and record when new instances start serving, then check that the maximum is respected

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Kubernetes Autoscaling: HPA vs. VPA vs. Keda vs. CA vs. Karpenter vs. Fargate](https://www.youtube.com/watch?v=hsJ2qtwoWZw) — Anton Putra, 14:38 (EN)

**Related topics:** [Horizontal scaling](horizontal-scaling.md) · [Cold starts](../10-cost-and-serverless/cold-starts.md) · [Cost optimization](../10-cost-and-serverless/cost-optimization.md) · [Connection pooling](../05-databases-and-data/connection-pooling.md)

---

← [Cache invalidation](cache-invalidation.md) · [Traffic and scalability](README.md) · [Horizontal scaling](horizontal-scaling.md) →
