[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/throughput.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/throughput.md)

# Throughput

> How much work a system does in a period: requests per second, tokens per minute.

## In plain words

The length of the road is latency; the number of lanes is throughput. Adding lanes does not shorten the road but lets more cars through.

## How it works

1. A simple formula (Little's law): work in progress = requests per second × time per job.
2. The narrowest part sets the speed of the whole system.
3. Above 70–80% load, queues and delays grow sharply.
4. Batching raises throughput but delays a single job a little.

## Real scenario

An AI summary takes 20 seconds and 60 documents arrive per minute. 1 × 20 = 20 workers are needed at once. The team starts with 5, and the queue grows by 2,700 documents an hour. The sum takes a minute to do.

## When you need it

- **You need it:** for batch work, queues and load tests
- **Not yet:** a site with few users.

## What AI gets wrong here

- It promises "10,000 requests a second" and ignores the database's 60 connections.
- It forgets the model provider's tokens-per-minute limit.
- It plans for average load, not the peak hour.

## Checklist

- [ ] The narrowest part is known
- [ ] There is at least a 2x margin at peak
- [ ] Outside API limits are written down

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Throughput" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the current maximum per part (app, database, queue workers, model limits, outside APIs) and the part that fills first
2. PLAN (wait for my approval): compute needed capacity as rate x duration with a margin and propose batching or parallel work at that part only
3. TEST: raise load in steps until errors or delay grow and record the real limit

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Latency Numbers Programmer Should Know: Crash Course System Design #1](https://www.youtube.com/watch?v=FqR5vESuKe0) — ByteByteGo, 6:22 (EN)

**Related topics:** [Latency](latency.md) · [Capacity planning](../../02-architecture/capacity-planning.md) · [Backpressure](../01-traffic-and-scalability/backpressure.md)

---

← [Latency](latency.md) · [Networking and protocols](README.md) · [p99 latency](p99-latency.md) →
