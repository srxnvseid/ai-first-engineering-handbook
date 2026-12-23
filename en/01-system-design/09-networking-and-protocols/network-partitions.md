[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/network-partitions.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/network-partitions.md)

# Network partitions

> Servers are running but cannot see each other.

## In plain words

Two kitchens take orders for one restaurant and the phone between them is dead. Each thinks the other has closed, and both cook the same order.

## How it works

1. A cable, a setting or a cloud fault breaks the link.
2. Each side thinks the other is down.
3. If both keep writing, data splits into two versions (split brain).
4. A majority rule prevents this: the smaller side stops writing.

## Real scenario

There are 2 database servers and the link breaks for 90 seconds. Both declare themselves primary and accept 200 orders each. When the link returns there are different orders with the same number, and sorting them by hand takes two days. A third "witness" server would make this impossible.

## When you need it

- **You need it:** several servers or regions write
- **Not yet:** one managed database.

## What AI gets wrong here

- It takes "no answer" to mean "the server is down".
- It uses an even number of servers.
- It does not say how conflicts are solved after reconnecting.

## Checklist

- [ ] A majority (quorum) is required
- [ ] You know how each part behaves without the link
- [ ] Reconnecting has been tested

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Network partitions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list pairs of components that must talk and what each does when it cannot reach the other for 1 second, 1 minute and 1 hour
2. PLAN (wait for my approval): choose for each: refuse, serve old data or queue, and how data is reconciled
3. TEST: cut one link in staging, write on both sides, reconnect and look for lost or doubled records

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Network Partitions & Split-Brain Explained for Beginners](https://www.youtube.com/watch?v=Z1c1DihLX1k) — CodeLucky, 5:57 (EN)

**Related topics:** [CAP theorem](../05-databases-and-data/cap-theorem.md) · [Leader election](../04-concurrency-and-memory/leader-election.md) · [Failover](../02-reliability-and-resilience/failover.md)

---

← [gRPC](grpc.md) · [Networking and protocols](README.md) · [Clock skew](clock-skew.md) →
