[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/deadlocks.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/deadlocks.md)

# Deadlocks

> Two jobs wait for each other and neither ever finishes.

## In plain words

Two cars meet head-on in a narrow alley. Each says "you back up first". If neither moves, both stay there.

## How it works

1. The first transaction holds row X and waits for Y.
2. The second holds Y and waits for X.
3. Postgres notices in about 1 second and cancels one with error `40P01`.
4. The fix: everyone locks rows in the same order.

```mermaid
flowchart LR
A[Transfer 1] -->|holds| X[(Account X)]
A -.->|waits| Y[(Account Y)]
B[Transfer 2] -->|holds| Y
B -.->|waits| X
```

### Code example

```sql
begin;
-- always lock rows in the same order, whoever sends to whom
select id from accounts where id in ($1, $2) order by id for update;
update accounts set balance = balance - $3 where id = $1;
update accounts set balance = balance + $3 where id = $2;
commit;
```

## Real scenario

Aysel sends money to Kamran while Kamran sends money to Aysel. The code locks the sender first and then the receiver, so the order is opposite. 10–15 transfers a day end in "unknown error". Always starting with the smaller ID ends the problem.

## When you need it

- **You need it:** one transaction changes several rows
- **Not yet:** each request touches only one row.

## What AI gets wrong here

- It does not retry `40P01` and shows the user a "500".
- It calls an outside API while the transaction is open and holds locks for seconds.
- It takes rows in random order in bulk updates.

## Checklist

- [ ] Rows are always locked in the same order
- [ ] Transactions are short
- [ ] `40P01` is retried automatically

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Deadlocks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find transactions that lock several rows or tables and compare their order, and find slow work inside transactions
2. PLAN (wait for my approval): propose one fixed lock order, shorter transactions, lock_timeout and a retry for error 40P01
3. TEST: run opposite transfers in parallel 100 times and expect no lost money and no stuck request

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [All Postgres Locks Explained – A Deep Dive](https://www.youtube.com/watch?v=URwmzTeuHdk) — Hussein Nasser, 48:23 (EN)

**Related topics:** [Pessimistic locking](pessimistic-locking.md) · [Race conditions](race-conditions.md) · [Timeouts](../02-reliability-and-resilience/timeouts.md) · [Retries](../02-reliability-and-resilience/retries.md)

---

← [Race conditions](race-conditions.md) · [Concurrency and memory](README.md) · [Thread safety](thread-safety.md) →
