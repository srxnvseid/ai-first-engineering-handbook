[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/replication.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/replication.md)

# Replication

> Keeping a constantly updated copy of the database on several servers.

## In plain words

One student takes notes and the neighbour copies them. If the first notebook is lost, the second remains. The question is: does the first student wait after each sentence until the friend has copied it?

## How it works

1. The primary writes changes to a log (WAL in Postgres).
2. Replicas read the log and repeat it.
3. **Asynchronous:** the primary does not wait; it is fast, but the last seconds can be lost in a crash.
4. **Synchronous:** the primary waits for at least one replica; nothing is lost, writes are slower.

## Real scenario

A bank app uses an asynchronous replica. The primary burns while the replica is 2 seconds behind: 40 confirmed transfers vanish. For money tables, synchronous mode adds a few milliseconds per write and avoids this.

## When you need it

- **You need it:** you must continue quickly after a database failure, or split reads
- **Not yet:** a small project: a managed database and backups are enough.

## What AI gets wrong here

- It presents replication as a replacement for backups.
- It does not say that asynchronous mode can lose data.
- It forgets that a dead replica makes the log pile up and fill the primary's disk.

## Checklist

- [ ] You know whether it is synchronous
- [ ] Lag is monitored
- [ ] There is an alert for a full disk

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Replication" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the current copies, whether replication is synchronous, the lag, and what is lost if the primary dies now
2. PLAN (wait for my approval): choose sync or async per need, monitoring and the promotion steps
3. TEST: kill the primary under writes in staging and count confirmed writes that are missing

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [All Types of Database Replication Discussed](https://www.youtube.com/watch?v=aE2UPg3Ckck) — Hussein Nasser, 19:01 (EN)

**Related topics:** [Read replicas](read-replicas.md) · [Failover](../02-reliability-and-resilience/failover.md) · [CAP theorem](cap-theorem.md) · [Backups](../02-reliability-and-resilience/backups.md)

---

← [Partitioning](partitioning.md) · [Databases and data](README.md) · [CAP theorem](cap-theorem.md) →
