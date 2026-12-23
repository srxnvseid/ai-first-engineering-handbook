[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/cap-theorem.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/cap-theorem.md)

# CAP theorem

> When servers lose contact, you must choose between correct data and always answering.

## In plain words

Two branches share an account and the phone line is dead. A customer asks for 500 manat. Either you say "no connection, we cannot" (consistency), or you pay and settle later (availability). There is no third way.

## How it works

1. **C (consistency):** everyone sees the latest value.
2. **A (availability):** every request gets an answer.
3. **P (partition tolerance):** the system works even when the network splits.
4. Networks do split, so the real choice is between C and A, made separately for each kind of data.

```mermaid
flowchart TB
N{ The link between servers broke } --> C[CP: return an error, never wrong data]
N --> A[AP: answer, maybe with old data]
```

## Real scenario

A shop's network splits. A product's like count may be old (AP). Selling the last item must be exact or say "try again soon" (CP). One app contains both choices.

## When you need it

- **You need it:** several servers or regions write data
- **Not yet:** you have one Postgres database: the choice is made for you.

## What AI gets wrong here

- It picks one letter for the whole system.
- It proposes a "CA system", as if networks never fail.
- It treats NoSQL as always AP and SQL as always CP.

## Checklist

- [ ] The choice for money and stock is written down
- [ ] You know which data may be old
- [ ] Users see a clear message when the link is down

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "CAP theorem" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the main data types and what the app does today when servers cannot see each other
2. PLAN (wait for my approval): decide for each: refuse the action or accept it and reconcile later
3. TEST: block the link between two nodes and check that each type behaves as decided

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [CAP Theorem Simplified](https://www.youtube.com/watch?v=BHqjEjzAicA) — ByteByteGo, 5:33 (EN)

**Related topics:** [Eventual consistency](eventual-consistency.md) · [Network partitions](../09-networking-and-protocols/network-partitions.md) · [Replication](replication.md)

---

← [Replication](replication.md) · [Databases and data](README.md) · [Eventual consistency](eventual-consistency.md) →
