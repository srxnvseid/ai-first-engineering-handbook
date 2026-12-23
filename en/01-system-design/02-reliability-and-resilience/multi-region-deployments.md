[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/multi-region-deployments.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/multi-region-deployments.md)

# Multi-region deployments

> Running the system in several places in the world, for speed, resilience or law.

## In plain words

You have one branch in Baku and a customer from Ganja travels 4 hours. You open a branch there. The trip is short now, but the stock of two warehouses must match.

## How it works

1. **Active-passive:** one region works, the other waits.
2. **Active-active:** both work, and reconciling writes becomes hard.
3. DNS or anycast sends users to the nearest region.
4. Data needs tens to hundreds of milliseconds between continents.

```mermaid
flowchart LR
U1[Baku] --> EU[EU region]
U2[New York] --> US[US region]
EU <-->|replication, 90 ms| US
```

## Real scenario

A startup goes "global" and puts the app in 3 regions while the database stays in Frankfurt. The US server makes 6 calls to Frankfurt per page and the site is slower than before. Static files on a CDN and one region would have been faster and three times cheaper.

## When you need it

- **You need it:** users are on several continents, or losing one region is unacceptable
- **Not yet:** most users are in one region: use one region plus a CDN.

## What AI gets wrong here

- It copies the app and ignores where the database is.
- It proposes active-active without saying what happens when the same row changes in two regions.
- It leaves out the price of traffic between regions.

## Checklist

- [ ] It is clear where the database is and who writes
- [ ] Cross-region traffic is priced
- [ ] Losing one region has been tested

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Multi-region deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure where users are, latency per region, and which data must stay in a given country
2. PLAN (wait for my approval): compare one region plus CDN, read replicas abroad, and full multi-region by cost and complexity
3. TEST: simulate losing one region and record what still works and which writes are lost or in conflict

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [This is why you need multi region deployments](https://www.youtube.com/watch?v=A4qFcKt0Fgo) — Web Dev Cody, 6:42 (EN)

**Related topics:** [Replication](../05-databases-and-data/replication.md) · [CAP theorem](../05-databases-and-data/cap-theorem.md) · [Latency](../09-networking-and-protocols/latency.md) · [Failover](failover.md)

---

← [Chaos engineering](chaos-engineering.md) · [Reliability and resilience](README.md)
