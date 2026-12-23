[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/pub-sub.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/pub-sub.md)

# Pub/Sub

> Announcing an event once so everyone interested hears it.

## In plain words

Like radio: the host speaks once and does not know how many are listening. A new listener just turns the radio on; the host changes nothing.

## How it works

1. The publisher sends a message to a topic.
2. Every subscriber gets its own copy. In a queue, only one worker gets it.
3. Adding a subscriber does not change the publisher's code.
4. Redis Pub/Sub does not store messages: whoever is offline misses them. Google Pub/Sub, Kafka and Redis Streams do store them.

```mermaid
flowchart LR
O[Order created] --> T((Topic))
T --> E[Email]
T --> S[Stock]
T --> A[Analytics]
```

## Real scenario

When an order is created the code calls email, stock and analytics one after another. When analytics hangs, the order hangs. With Pub/Sub the order only says "order created" and the others listen. If analytics is down, sales go on.

## When you need it

- **You need it:** several services react to one event
- **Not yet:** only one place reacts: a normal function call is clearer.

## What AI gets wrong here

- It sends important messages over Redis Pub/Sub and ignores the lost ones.
- It publishes commands ("send email") instead of facts ("order created").
- It relies on subscribers running in a certain order.

## Checklist

- [ ] You know which messages may be lost
- [ ] Event names describe facts
- [ ] One subscriber's error does not block the others

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Pub/Sub" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list events that several parts of the system react to and where they are called directly today
2. PLAN (wait for my approval): choose topics, the event shape, and which subscribers may miss a message
3. TEST: stop one subscriber, publish events, start it again and check whether it catches up as intended

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is the Publisher Subscriber Model?](https://www.youtube.com/watch?v=FMhbR_kQeHw) — Gaurav Sen, 11:25 (EN)

**Related topics:** [Message queues](message-queues.md) · [Event-driven architecture](event-driven-architecture.md) · [WebSockets](websockets.md)

---

← [Message queues](message-queues.md) · [Messaging and async](README.md) · [Event-driven architecture](event-driven-architecture.md) →
