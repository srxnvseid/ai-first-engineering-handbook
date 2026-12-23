[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/serverless-limits.md) · **English** · [Русский](../../../ru/01-system-design/10-cost-and-serverless/serverless-limits.md)

# Serverless limits

> Limits of a serverless function: time, memory, size and connections.

## In plain words

A taxi is great for short trips. To move house you need a truck: however good the taxi is, the sofa does not fit.

## How it works

1. **Time:** a function is cut after a set number of seconds.
2. **Size:** the request body and package are limited (the body is about 4.5 MB on Vercel).
3. **State:** memory and disk may be gone on the next call.
4. **Parallelism:** thousands of copies can choke the database. Limits change often; check the official page.

```mermaid
flowchart TB
Q{ How long is the job? } -->|seconds| F[Serverless]
Q -->|minutes| W[Queue / workflow]
Q -->|hours, GPU| C[Container or server]
```

## Real scenario

A user uploads a 60 MB video and the API returns `413`. AI tries to raise the limit, but it cannot be raised. The right way: the browser uploads straight to R2 with a signed link, and the function only receives the address and queues the job.

## When you need it

- **You need it:** you have files, video, long AI jobs or live connections
- **Not yet:** short API answers: serverless is ideal.

## What AI gets wrong here

- It runs a long AI job inside one request.
- It passes file contents through the function instead of a direct upload.
- It saves a result in `/tmp` and looks for it in the next request.

## Checklist

- [ ] The longest job is under half the limit or in a queue
- [ ] Large files go straight to storage
- [ ] Parallel copies are capped

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Serverless limits" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list functions with their run time, memory, body size, temporary files, open connections and parallel copies, and compare each with the current official limits of the platform
2. PLAN (wait for my approval): move long or stateful work to a queue, workflow or container and set a cap on parallel copies
3. TEST: run the largest realistic input and check that it finishes or fails with a clear message

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Serverless was a big mistake... says Amazon](https://www.youtube.com/watch?v=qQk94CjRvIs) — Fireship, 3:48 (EN)

**Related topics:** [Cold starts](cold-starts.md) · [Message queues](../03-messaging-and-async/message-queues.md) · [Cost optimization](cost-optimization.md) · [Connection pooling](../05-databases-and-data/connection-pooling.md)

---

← [Cold starts](cold-starts.md) · [Cost and serverless](README.md)
