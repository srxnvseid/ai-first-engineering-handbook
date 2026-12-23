[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/idempotency.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/idempotency.md)

# Idempotency

> The same action sent several times has the effect of one.

## In plain words

You press the lift button five times and the lift comes once. "Add 10 manat to the account" is different: five presses make 50. Idempotency turns the second press into the first.

## How it works

1. The client creates a unique key per attempt, such as a UUID.
2. The server stores it in a unique column.
3. When the same key arrives again, nothing is executed and the earlier answer is returned.
4. If the payment provider has its own key field, pass it on too.

```mermaid
sequenceDiagram
participant C as Client
participant S as Server
C->>S: POST /pay (key: a1b2)
S-->>C: answer lost
C->>S: POST /pay (key: a1b2)
S-->>C: same result, no second charge
```

### Code example

```sql
create table payments (
  id              bigint generated always as identity primary key,
  idempotency_key text not null unique,
  order_id        bigint not null,
  amount          numeric(12,2) not null
);

-- the second identical request inserts nothing and returns no row
insert into payments (idempotency_key, order_id, amount)
values ($1, $2, $3)
on conflict (idempotency_key) do nothing
returning id;
```

## Real scenario

A customer pays 80 AZN on the metro and the connection drops. The app shows "error" and they tap again. Without a key: two charges and an angry call. With one, the server recognises the second request and answers "already paid".

## When you need it

- **You need it:** for payments, orders, credits, emails and incoming webhooks
- **Not yet:** for read-only requests: they are idempotent already.

## What AI gets wrong here

- It checks with `SELECT` and then does `INSERT`. Two parallel requests pass the check together. You need a unique constraint.
- It creates a new key on every tap, so a repeat is never recognised.
- It forgets that webhooks can arrive more than once.

## Checklist

- [ ] The database has a unique constraint
- [ ] The key is created at the start of the attempt and does not change on retry
- [ ] Two parallel requests give one result

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Idempotency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every action that must not happen twice (payment, order, email, credit, webhook) and what stops a duplicate today
2. PLAN (wait for my approval): choose where the key is created, the unique constraint, what is stored and for how long
3. TEST: send the same request twice in parallel and once more later, and expect one row, one charge and the same answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Build a robust Payments service using Idempotency Keys](https://www.youtube.com/watch?v=m6DtqSb1BDM) — Arpit Bhayani, 16:36 (EN)

**Related topics:** [Retries](retries.md) · [Webhooks](../03-messaging-and-async/webhooks.md) · [Message queues](../03-messaging-and-async/message-queues.md) · [Race conditions](../04-concurrency-and-memory/race-conditions.md)

---

← [Exponential backoff](exponential-backoff.md) · [Reliability and resilience](README.md) · [Health checks](health-checks.md) →
