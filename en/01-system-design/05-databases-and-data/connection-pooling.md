[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/connection-pooling.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/connection-pooling.md)

# Connection pooling

> Keeping database connections ready and reusing them instead of opening a new one each time.

## In plain words

A hotel has 20 towels that are washed and reused. Buying a new one for each guest would fill the store room. The pool is those 20 towels.

## How it works

1. In Postgres each connection takes memory and their number is limited (about 60–100 on a small server).
2. A pool keeps a few open.
3. A request takes one, does its work and gives it back.
4. In serverless a separate helper does this: PgBouncer, Supavisor, Hyperdrive.

```mermaid
flowchart LR
F1[Function 1] & F2[Function 2] & F3[Function 500] --> P[Pooler: 20]
P --> D[(Postgres)]
```

## Real scenario

A Next.js site runs serverless. After an ad 500 functions start, each wants its own connection, and you get `too many connections`. Changing the address to the pooler port (6543 on Supabase) takes a minute.

## When you need it

- **You need it:** you have serverless, several servers or many workers
- **Not yet:** one server with the library's own pool.

## What AI gets wrong here

- It creates a new database client on every request.
- It uses session features (`LISTEN`, session locks) in transaction mode.
- When the limit is hit it makes the pool bigger, though the cause is connections never released.

## Checklist

- [ ] Servers × pool size is below the database limit
- [ ] Serverless code connects to the pooler
- [ ] Waiting for a connection has a time limit

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Connection pooling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): count maximum connections, pool size per instance and maximum instances, and find code that creates a client per request or never releases it
2. PLAN (wait for my approval): choose pooler mode, pool size and timeouts so that instances x pool stays below the database limit
3. TEST: open twice the expected users and expect waiting, not "too many connections"

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Connection Pooling in PostgresSQL with NodeJS (Performance Numbers)](https://www.youtube.com/watch?v=GTeCtIoV2Tw) — Hussein Nasser, 12:01 (EN)

**Related topics:** [Serverless limits](../10-cost-and-serverless/serverless-limits.md) · [Timeouts](../02-reliability-and-resilience/timeouts.md) · [Autoscaling](../01-traffic-and-scalability/autoscaling.md)

---

← [Query optimization](query-optimization.md) · [Databases and data](README.md) · [Read replicas](read-replicas.md) →
