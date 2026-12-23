[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/read-replicas.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/read-replicas.md)

# Read replicas

> Sending read queries to copies of the main database.

## In plain words

An author writes one book and the library has 10 copies. Readers use the copies and do not disturb the author. A new chapter reaches the copies a little later.

## How it works

1. All writes go to the primary.
2. Changes flow to the replicas, usually with under a second of delay.
3. Lists, search and reports read from a replica.
4. A screen that shows what was just saved reads from the primary.

## Real scenario

An accountant opens a heavy report every morning and the site is slow for 2 minutes. The report moves to a replica: the site feels nothing, and nobody minds a report that is one second old.

## When you need it

- **You need it:** reads far outnumber writes, or reports slow the site
- **Not yet:** indexes and caching are not done yet: they are cheaper.

## What AI gets wrong here

- A user edits their profile and the page reads the old one from a replica.
- It reads payments and balances from a replica.
- It calls a replica a backup: a wrong `DELETE` reaches it within a second.

## Checklist

- [ ] Lag is measured and has an alert
- [ ] Reads right after a write use the primary
- [ ] There is a separate backup

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Read replicas" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure the read/write share, replica lag and reads that must see a just-made write
2. PLAN (wait for my approval): choose which queries go to the replica and how a user reads their own change
3. TEST: delay the replica by 10 seconds in staging and check that critical screens still show correct data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Database Replication & Sharding Explained](https://www.youtube.com/watch?v=jLEp1XI_L6Q) — Hayk Simonyan, 6:53 (EN)

**Related topics:** [Replication](replication.md) · [Eventual consistency](eventual-consistency.md) · [Caching](../01-traffic-and-scalability/caching.md)

---

← [Connection pooling](connection-pooling.md) · [Databases and data](README.md) · [Sharding](sharding.md) →
