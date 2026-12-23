[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/latency.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/latency.md)

# Latency

> The time from sending a request to getting the answer.

## In plain words

Baku to Ganja takes 4 hours by road. A bigger car does not change that. To be faster you either move closer or make fewer trips.

## How it works

1. Time has parts: road + queue + work + road back.
2. Rough numbers: memory 0.0001 ms; SSD 0.1 ms; same data centre 0.5 ms; Baku–Frankfurt about 60–80 ms; Baku–USA 150 ms+.
3. The biggest gain is usually fewer trips.
4. Up to 100 ms feels instant; after 1 second attention drifts.

## Real scenario

A page takes 1.4 seconds although each request takes only 70 ms. The reason: 18 requests go one after another. Combined into one API there is 1 trip and the page opens in 150 ms, on the same server.

## When you need it

- **You need it:** a user is waiting
- **Not yet:** a report that runs at night.

## What AI gets wrong here

- It saves microseconds inside the code and misses 15 calls to a distant database.
- It writes independent `await`s in sequence instead of `Promise.all`.
- It measures on its own machine, where there is no network.

## Checklist

- [ ] You know the time of the main action part by part
- [ ] Server and database are in the same region
- [ ] Measured from where real users are

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): break one slow user action into steps (DNS, connection, server, each query, outside calls, download, rendering) with measured times
2. PLAN (wait for my approval): propose the three changes with the largest gain, preferring fewer or parallel round trips and closer data
3. TEST: measure the same action from the same place before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Latency vs Throughput – System Design Essentials](https://www.youtube.com/watch?v=84ZLMbHefJI) — Be A Better Dev, 20:51 (EN)

**Related topics:** [Throughput](throughput.md) · [p99 latency](p99-latency.md) · [CDN](../01-traffic-and-scalability/cdn.md) · [Query optimization](../05-databases-and-data/query-optimization.md)

---

← [Clock skew](clock-skew.md) · [Networking and protocols](README.md) · [Throughput](throughput.md) →
