[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/saga-pattern.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/saga-pattern.md)

# Saga pattern

> Splitting a long operation into small steps, each with its own undo step.

## In plain words

You plan a trip: ticket, hotel, car. There is no car. You cannot turn back time, but you can cancel the hotel and return the ticket. A saga is the list of those cancel steps.

## How it works

1. Each step is saved in its own system.
2. When a step fails, the opposite action runs for the earlier ones: payment → refund.
3. **Orchestration:** one coordinator calls the steps (easy to follow). **Choreography:** services react to events.
4. Steps that cannot be undone (email, SMS) come last.

```mermaid
flowchart LR
A[Room] --> B[Payment] --> C[Transfer]
C -. fails .-> D[Refund] --> E[Free the room]
```

## Real scenario

An AI agent books a trip: the flight is bought but no hotel is found. Without a saga the customer keeps a useless ticket. With one the agent cancels it and asks "shall we change the date?" Inngest, Trigger.dev and Temporal keep this state for you.

## When you need it

- **You need it:** an operation passes through several services and takes minutes or days
- **Not yet:** everything is in one database.

## What AI gets wrong here

- It forgets that the undo step can fail too.
- It keeps state in memory, so a crash leaves the saga half done.
- It tells the customer "done" before the last step.

## Checklist

- [ ] Every step has an idempotent opposite
- [ ] State is stored in a database
- [ ] A stuck saga sends an alert

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Saga pattern" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe each multi-step flow and its undo step, and mark steps that cannot be undone
2. PLAN (wait for my approval): choose orchestration or events, the state table, timeouts and the order that puts irreversible steps last
3. TEST: fail each step in turn and check the final state after compensation

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Saga Pattern – Distributed Transactions – Microservices](https://www.youtube.com/watch?v=d2z78guUR4g) — ByteMonk, 17:18 (EN)

**Related topics:** [Distributed transactions](distributed-transactions.md) · [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Event-driven architecture](event-driven-architecture.md) · [AI agents](../../03-ai-systems/agents.md)

---

← [Distributed transactions](distributed-transactions.md) · [Messaging and async](README.md) · [Dead letter queues](dead-letter-queues.md) →
