[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/sharding.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/sharding.md)

# Sharding

> Splitting data across several separate databases.

## In plain words

One clinic cannot serve a whole city, so each district gets its own. Every patient goes to theirs. But to answer "how many patients are there in the city?" you must call all of them.

## How it works

1. You choose a shard key, such as the customer ID.
2. The key says which database to use.
3. Each database carries part of the load.
4. `JOIN` and transactions across them become hard, and going back is almost impossible.

```mermaid
flowchart LR
A[App] --> R{ customer ID }
R -->|0-99| S1[(Shard 1)]
R -->|100-199| S2[(Shard 2)]
R -->|200-299| S3[(Shard 3)]
```

## Real scenario

A startup builds 8 shards in year one because "we will grow". It has 3,000 customers. Every report becomes 8 queries and every migration runs 8 times. Two developers spend half a year on it, when one $100-a-month database would have done.

## When you need it

- **You need it:** you have terabytes and one server cannot keep up with writes
- **Not yet:** in almost every project: first indexes, archiving, a bigger server, partitions.

## What AI gets wrong here

- It suggests sharding at an early stage.
- It picks a date as the key, so all new writes hit one shard.
- It forgets that one huge customer can fill a shard alone.

## Checklist

- [ ] All simpler options were tried
- [ ] The key spreads load evenly
- [ ] There is a way to move a customer between shards

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Sharding" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check whether one database is really at its limit after indexes, archiving, partitioning and a larger server
2. PLAN (wait for my approval): if so, choose the shard key, how to move one tenant, and queries that cross shards
3. TEST: load two shards unevenly and rehearse moving a customer with no data loss

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is DATABASE SHARDING?](https://www.youtube.com/watch?v=5faMjKuB9bc) — Gaurav Sen, 8:56 (EN)

**Related topics:** [Partitioning](partitioning.md) · [Read replicas](read-replicas.md) · [Vertical scaling](../01-traffic-and-scalability/vertical-scaling.md) · [Distributed transactions](../03-messaging-and-async/distributed-transactions.md)

---

← [Read replicas](read-replicas.md) · [Databases and data](README.md) · [Partitioning](partitioning.md) →
