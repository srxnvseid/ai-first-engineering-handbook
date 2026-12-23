[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/backpressure.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/backpressure.md)

# Backpressure

> Slowing down or refusing new work when the system cannot keep up, instead of quietly crashing.

## In plain words

The kitchen makes 5 orders a minute while the till accepts 50. Tickets pile up and everyone waits an hour. A smart cashier says, "We are full, come back in 20 minutes." That is backpressure.

## How it works

1. Each stage has a limit: how many jobs at once, how many places in the queue.
2. When it is full, the sender pauses or gets a `503`.
3. Less important work is dropped and important work is kept (load shedding).
4. Memory stays flat, and accepted work finishes on time.

```mermaid
flowchart LR
P[Uploads: 100/s] --> Q[Queue, max 500]
Q --> W[Worker: 2 at a time]
Q -. full .-> X[503: try later]
```

### Code example

```ts
import pLimit from "p-limit";

const limit = pLimit(2);            // at most 2 heavy jobs at once
const MAX_WAITING = 500;

export async function enqueue(job: Job) {
  if (limit.pendingCount >= MAX_WAITING) {
    throw new HttpError(503, "Busy, please retry", { "Retry-After": "30" });
  }
  return limit(() => processVideo(job));
}
```

## Real scenario

An app summarises uploaded PDFs with AI. A university uploads 4,000 at once. The code opens them all with `Promise.all`, memory passes 8 GB, the server dies and the jobs are lost. With 5 files at a time and a queue it takes 40 minutes, but nothing is lost and other users browse normally.

## When you need it

- **You need it:** users can send large files, bulk imports or many AI tasks
- **Not yet:** each request is small and fast; a rate limit is enough.

## What AI gets wrong here

- It writes `Promise.all(files.map(...))`. Fine for 10 files, fatal for 4,000.
- It sets no queue size, so the problem moves from memory to the queue.
- It tells the user nothing when full; the page just spins.

## Checklist

- [ ] Every queue has a maximum
- [ ] The number of heavy jobs running at once is limited
- [ ] When full, the user sees a clear message

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Backpressure" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find unbounded queues, arrays and Promise.all over user input, and consumers with no prefetch or concurrency limit
2. PLAN (wait for my approval): set a limit for each stage, what happens when it is full (wait, reject, drop) and what the user sees
3. TEST: send ten times normal load and expect stable memory and clear 503 answers instead of a crash

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Backpressure in Software Development simply explained](https://www.youtube.com/watch?v=3DTSIlj72Qs) — Software Developer Diaries, 8:36 (EN)

**Related topics:** [Message queues](../03-messaging-and-async/message-queues.md) · [Rate limiting](rate-limiting.md) · [Memory leaks](../04-concurrency-and-memory/memory-leaks.md) · [Autoscaling](autoscaling.md)

---

← [Vertical scaling](vertical-scaling.md) · [Traffic and scalability](README.md)
