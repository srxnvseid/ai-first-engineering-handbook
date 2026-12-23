[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/event-driven-architecture.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/event-driven-architecture.md)

# Event-driven architecture

> Services react to events instead of calling each other directly.

## In plain words

In an orchestra the conductor shows every note. In football the players react to the ball and do not wait for an order before each pass. An event-driven system is like football.

## How it works

1. A service does its work and announces what happened: `order.created`.
2. Others do what they need.
3. So that the event is not lost, it is written to an `outbox` table in the same transaction as the change.
4. Data matches everywhere a little later, not at the same instant.

### Code example

```sql
-- Outbox: the order and the event are saved together or not at all
begin;
insert into orders (id, user_id, total) values ($1, $2, $3);
insert into outbox (event_type, payload)
values ('order.created', jsonb_build_object('order_id', $1, 'total', $3));
commit;
-- a small worker reads outbox, publishes the event, then marks the row as sent
```

## Real scenario

On a course platform a payment must open the course, send a receipt and record the teacher's share. In version one all of it is in one function, and a receipt error stops the course from opening. With events each step runs and retries on its own.

## When you need it

- **You need it:** you have separate teams or steps that must not depend on each other
- **Not yet:** the app is small: a flow visible in one function is easier to understand.

## What AI gets wrong here

- It writes to the database and then publishes, ignoring a crash in between (no outbox).
- It turns everything into events until nobody can answer "why did this happen?"
- It changes an event's shape and breaks older subscribers.

## Checklist

- [ ] Important events go through an outbox
- [ ] Every event has an owner and a version
- [ ] One order can be followed end to end by ID

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Event-driven architecture" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): map which modules call each other, find writes that are followed by a publish outside the transaction, and events with no owner or version
2. PLAN (wait for my approval): choose the few events worth having, their schema, the outbox and how to trace a flow
3. TEST: stop the broker, create an order, start it again and expect the event to arrive once processed

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Event-Driven Architecture (EDA)?](https://www.youtube.com/watch?v=o2HJCGcYwoU) — IBM Technology, 12:10 (EN)

**Related topics:** [Pub/Sub](pub-sub.md) · [Saga pattern](saga-pattern.md) · [Eventual consistency](../05-databases-and-data/eventual-consistency.md) · [Distributed tracing](../07-observability-and-operations/distributed-tracing.md)

---

← [Pub/Sub](pub-sub.md) · [Messaging and async](README.md) · [Distributed transactions](distributed-transactions.md) →
