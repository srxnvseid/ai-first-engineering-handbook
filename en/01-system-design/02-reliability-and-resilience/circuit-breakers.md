[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/circuit-breakers.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/circuit-breakers.md)

# Circuit breakers

> Pausing calls to a failing service and giving a fallback answer at once.

## In plain words

Like the breaker in your home: on a short circuit it cuts the power so the house does not burn. Later you check, and if the problem is gone you switch it back on.

## How it works

1. **Closed:** all is normal and requests pass.
2. **Open:** errors in a row passed the limit. No request is sent; the fallback is returned at once.
3. **Half-open:** after a while one trial request goes through. If it works, the breaker closes.

```mermaid
stateDiagram-v2
Closed --> Open: 5 errors in a row
Open --> HalfOpen: after 30 s
HalfOpen --> Closed: trial works
HalfOpen --> Open: trial fails
```

## Real scenario

Your AI assistant depends on one model provider. It goes down and every request waits 60 seconds. 200 users hold 200 open connections and the rest of the site freezes too. A breaker opens after 5 errors: requests go straight to another model, and the main one is tried once a minute.

## When you need it

- **You need it:** you call outside services a lot: payments, AI, SMS
- **Not yet:** you make a few outside calls a day: a timeout and one retry are enough.

## What AI gets wrong here

- It writes no fallback for the open state, so the user just sees "500".
- It counts 400-type errors (the user's mistake) and switches off a working service.
- It does not mention that each server keeps its own state.

## Checklist

- [ ] Every outside service has a fallback
- [ ] Only timeouts and 5xx are counted
- [ ] You get an alert when a breaker opens

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Circuit breakers" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every outside dependency (payments, AI, SMS, email) and what the user sees when each one fails or hangs
2. PLAN (wait for my approval): choose the error threshold, open time and fallback per dependency
3. TEST: block one dependency on purpose and expect a fast fallback, then restore it and expect automatic recovery

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [11 Understanding the circuit breaker pattern - Spring Boot Microservices Level 2](https://www.youtube.com/watch?v=mJ8JSach2P4) — Java Brains, 7:12 (EN)

**Related topics:** [Timeouts](timeouts.md) · [Retries](retries.md) · [Failover](failover.md) · [Model routing](../../03-ai-systems/model-routing.md)

---

[Reliability and resilience](README.md) · [Timeouts](timeouts.md) →
