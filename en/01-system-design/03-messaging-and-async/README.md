[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/README.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/README.md)

# Messaging and async

> Doing heavy work in the background without making the user wait, and passing news between services.

The user presses a button and expects an answer now. Processing a video, an AI report or 1,000 emails takes minutes. The solution is simple: say "accepted", work in the background, and tell them when it is ready.

Here you find queues, events, webhooks, live connections and scheduled jobs.

```mermaid
flowchart LR
A[App] -->|task| Q[[Queue]] --> W[Worker]
W --> E[Email] & I[AI] & P[PDF]
W -. 3x fail .-> D[[DLQ]]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Message queues](message-queues.md) | A list where tasks wait in line and workers take them one by one. |
| 2 | [Pub/Sub](pub-sub.md) | Announcing an event once so everyone interested hears it. |
| 3 | [Event-driven architecture](event-driven-architecture.md) | Services react to events instead of calling each other directly. |
| 4 | [Distributed transactions](distributed-transactions.md) | A change across several systems either happens everywhere or nowhere. |
| 5 | [Saga pattern](saga-pattern.md) | Splitting a long operation into small steps, each with its own undo step. |
| 6 | [Dead letter queues](dead-letter-queues.md) | A separate place for messages that could not be processed after several tries. |
| 7 | [Webhooks](webhooks.md) | Another service calls your address when something happens. |
| 8 | [WebSockets](websockets.md) | A connection that stays open between browser and server, where either side can write at any time. |
| 9 | [Long polling](long-polling.md) | The server holds the request open until there is news. |
| 10 | [Server-sent events (SSE)](server-sent-events.md) | The server sends a series of updates to the browser over one open connection. |
| 11 | [Cron jobs](cron-jobs.md) | A task that starts by itself at a set time. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The half-finished order

The app saves an order, then sends a message to the warehouse. The server dies in between: the order exists but the warehouse does not know. **Fix:** an outbox, meaning the message is saved in the same transaction as the order and sent afterwards.

### The poison message that blocked the queue

One broken JSON crashes the worker, returns to the queue and crashes it again. 200,000 messages pile up. **Fix:** a dead letter queue after 3 attempts.

### Salaries paid twice

A cron job starts on two servers at once. **Fix:** a lock plus a unique key per pay period.

---

[Home](../../../README.en.md)
