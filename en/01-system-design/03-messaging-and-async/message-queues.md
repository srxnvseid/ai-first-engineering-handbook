[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/message-queues.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/message-queues.md)

# Message queues

> A list where tasks wait in line and workers take them one by one.

## In plain words

In a restaurant the waiter writes your order on a slip and pins it in the kitchen. They do not stand there until the food is cooked. The cook takes slips in order. A queue is that board of slips.

## How it works

1. The app writes a task to the queue and returns `202 Accepted` at once.
2. A worker takes it and confirms (ack) when done.
3. If the worker dies halfway, there is no ack and the task goes to another one.
4. So a task can arrive twice: the work must be idempotent.

```mermaid
flowchart LR
U[Upload] --> A[API: 202]
A --> Q[[Queue]]
Q --> W1[Worker 1]
Q --> W2[Worker 2]
W1 & W2 --> D[(Result)]
```

### Code example

```ts
// Cloudflare Queues: the API answers at once, the worker does the slow part
export default {
  async fetch(req: Request, env: Env) {
    const { fileId } = await req.json<{ fileId: string }>();
    await env.JOBS.send({ fileId });
    return Response.json({ status: "queued", fileId }, { status: 202 });
  },
  async queue(batch: MessageBatch<{ fileId: string }>, env: Env) {
    for (const msg of batch.messages) {
      try {
        await summarise(msg.body.fileId, env); // must be safe to run twice
        msg.ack();
      } catch {
        msg.retry({ delaySeconds: 30 });
      }
    }
  },
};
```

## Real scenario

A user uploads an 80-page contract and the AI summary takes 90 seconds. Done inside the request, the server cuts it at 60 seconds and the user sees an error. With a queue the site says "accepted" in 100 ms and sends a notice when it is ready.

## When you need it

- **You need it:** the work takes more than 2–3 seconds or load comes in waves
- **Not yet:** the user needs the result now and the work is fast.

## What AI gets wrong here

- It ignores that a message can arrive twice.
- It puts the whole file in the queue instead of an ID.
- It suggests Kafka for a small project: a Postgres table, Cloudflare Queues or Inngest is enough.

## Checklist

- [ ] Processing a message twice does no harm
- [ ] The message holds an ID, not the file
- [ ] Queue length is monitored

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Message queues" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find slow work done inside user requests (email, AI, files, reports) and existing queue consumers that are not safe to run twice
2. PLAN (wait for my approval): choose the queue, message shape, retry count, visibility time and how the user sees progress
3. TEST: kill a worker in the middle of a job and expect it to finish once on another worker

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is a MESSAGE QUEUE and Where is it used?](https://www.youtube.com/watch?v=oUJbuFMyBDk) — Gaurav Sen, 9:59 (EN)

**Related topics:** [Dead letter queues](dead-letter-queues.md) · [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Backpressure](../01-traffic-and-scalability/backpressure.md) · [Pub/Sub](pub-sub.md)

---

[Messaging and async](README.md) · [Pub/Sub](pub-sub.md) →
