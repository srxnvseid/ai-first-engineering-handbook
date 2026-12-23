[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/retries.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/retries.md)

# Retries

> Sending a request again after a temporary failure.

## In plain words

You call a friend and the line is busy. You try again in a minute. But if you hear "this number does not exist", calling a hundred times will not help.

## How it works

1. Look at the error: a timeout, `429` or `5xx` may be temporary; `400`, `401` and `404` are not fixed by repeating.
2. The pause grows between attempts.
3. The number of attempts is limited, usually to 3.
4. If a write is repeated, it must be idempotent.

```mermaid
flowchart LR
A[Error] --> Q{ Temporary? }
Q -->|timeout, 429, 5xx| R[Wait and retry]
Q -->|400, 401, 404| S[Stop]
```

## Real scenario

The API that sends order emails returns a one-second `503` a few times a day. With no retries, 30 customers a day get no receipt. Three attempts with pauses of 1, 2 and 4 seconds bring that to zero.

## When you need it

- **You need it:** you read over the network or make idempotent writes
- **Not yet:** doing it twice does harm and there is no idempotency key.

## What AI gets wrong here

- It retries every error, even a wrong password.
- It adds 3 attempts in the SDK, the service and the queue: 3 × 3 × 3 = 27 requests.
- It ignores the `Retry-After` header.

## Checklist

- [ ] Only temporary errors are retried
- [ ] Retries happen in one layer only
- [ ] If the last attempt fails, the task is not lost

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Retries" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find calls that never retry, retry forever, retry on 4xx, or retry in several layers at once
2. PLAN (wait for my approval): choose which errors to retry, how many times and in which single layer
3. TEST: return two 503 answers then a 200 and expect success with exactly three calls, and one call only for a 400

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Retry Strategies: Exponential Backoff & Jitter Explained](https://www.youtube.com/watch?v=NByH-cau97A) — CodeLucky, 4:28 (EN)

**Related topics:** [Exponential backoff](exponential-backoff.md) · [Idempotency](idempotency.md) · [Circuit breakers](circuit-breakers.md) · [Dead letter queues](../03-messaging-and-async/dead-letter-queues.md)

---

← [Timeouts](timeouts.md) · [Reliability and resilience](README.md) · [Exponential backoff](exponential-backoff.md) →
