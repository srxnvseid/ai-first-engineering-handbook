[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/distributed-transactions.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/distributed-transactions.md)

# Distributed transactions

> A change across several systems either happens everywhere or nowhere.

## In plain words

When you buy a flat, the money and the key must change hands together. Paying and not getting the key is a disaster. One notary in one room makes it easy (one database). Two cities make it hard (two systems).

## How it works

1. Inside one database, `BEGIN … COMMIT` does this for you.
2. Across two systems, such as a database and a payment service, there is no shared `COMMIT`.
3. Two-phase commit (2PC) exists but is slow, and everyone waits when one side is down.
4. In practice people use an outbox and a saga.

## Real scenario

A booking site marks a room as "taken" and then charges the card. The payment is refused, but the room stays taken and empty for 3 days. The fix: the room is "pending" for 15 minutes and frees itself if the payment is not confirmed.

## When you need it

- **You need it:** one action changes two systems: money, stock or bookings
- **Not yet:** everything is in one Postgres database: a normal transaction is enough.

## What AI gets wrong here

- It calls an outside API inside a transaction and locks the database for seconds.
- It writes no path for a failed second step.
- It does not question the microservice split that created the problem.

## Checklist

- [ ] What happens when each step fails is written down
- [ ] No outside calls inside a transaction
- [ ] A clean-up job handles stuck records

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Distributed transactions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find operations that change two systems (database + payment, database + storage, two services) and what remains if the second step fails
2. PLAN (wait for my approval): choose for each: keep it in one database, outbox, or saga with undo steps
3. TEST: fail the second step on purpose and check that the final state is correct or repaired automatically

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Distributed Transactions are Hard (How Two-Phase Commit works)](https://www.youtube.com/watch?v=eltn4x788UM) — Hussein Nasser, 16:24 (EN)

**Related topics:** [Saga pattern](saga-pattern.md) · [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Eventual consistency](../05-databases-and-data/eventual-consistency.md) · [Event-driven architecture](event-driven-architecture.md)

---

← [Event-driven architecture](event-driven-architecture.md) · [Messaging and async](README.md) · [Saga pattern](saga-pattern.md) →
