[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/leader-election.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/leader-election.md)

# Leader election

> Picking one of several equal servers to be in charge, and picking a new one when it dies.

## In plain words

A class elects a representative. When they fall ill, the class votes again. You need more than half the votes to win, so there cannot be two.

## How it works

1. The leader regularly sends "I am here".
2. When the signal stops, the others vote.
3. Whoever gets a majority (2 of 3, 3 of 5) becomes the leader.
4. That is why the number of servers is usually odd. The Raft algorithm, etcd and Consul do this for you.

```mermaid
flowchart TB
L[Node A: leader] -->|heartbeat| B[Node B] & C[Node C]
L -. silent .-> V{ Vote: 2 of 3 }
V --> N[Node B: new leader]
```

## Real scenario

A service has 3 copies but only one should read prices from the exchange. The team writes `if (server === 1)`. When server 1 dies, prices freeze. With a Kubernetes `Lease`, another copy takes over within about 15 seconds.

## When you need it

- **You need it:** exactly one copy must be active and gaps must be short
- **Not yet:** a managed queue or cron does the job.

## What AI gets wrong here

- It starts writing its own election algorithm.
- It builds a majority from 2 servers: lose one and there is no majority.
- It ignores the moment when the old leader is still working.

## Checklist

- [ ] A ready solution is used (Lease, etcd, advisory lock)
- [ ] The old leader learns that it lost its role
- [ ] The switch time is measured

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Leader election" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find components that assume a single active instance and how that is guaranteed
2. PLAN (wait for my approval): choose a managed option (Kubernetes Lease, Postgres advisory lock, managed queue) before any custom algorithm
3. TEST: cut the leader off the network and check that only one leader acts and how long the gap is

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Distributed Consensus - Raft Leader Election – Systems Design Interview 0 to 1 with Ex-Google SWE](https://www.youtube.com/watch?v=Al2JNJBGG30) — Jordan has no life, 8:37 (EN)

**Related topics:** [Distributed locks](distributed-locks.md) · [Network partitions](../09-networking-and-protocols/network-partitions.md) · [Failover](../02-reliability-and-resilience/failover.md)

---

← [Distributed locks](distributed-locks.md) · [Concurrency and memory](README.md)
