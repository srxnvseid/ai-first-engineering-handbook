[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/README.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/README.md)

# Reliability and resilience

> The rules that keep the whole system up when one part breaks.

Every external service will fail one day: payments, SMS, the AI model, the database. The question is not "will it break?" but "what will the user see when it does?"

Here you learn to limit waiting, retry properly, prevent double payments and bring data back.

```mermaid
flowchart LR
A[Request] --> T[Timeout] --> R[Retry + backoff] --> CB[Circuit breaker] --> F[Fallback]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Circuit breakers](circuit-breakers.md) | Pausing calls to a failing service and giving a fallback answer at once. |
| 2 | [Timeouts](timeouts.md) | Deciding in advance how long you are willing to wait for an answer. |
| 3 | [Retries](retries.md) | Sending a request again after a temporary failure. |
| 4 | [Exponential backoff](exponential-backoff.md) | Waiting longer after each failed attempt and adding a random part. |
| 5 | [Idempotency](idempotency.md) | The same action sent several times has the effect of one. |
| 6 | [Health checks](health-checks.md) | A small address that says the service works, and a system that calls it regularly. |
| 7 | [Liveness and readiness probes](liveness-and-readiness-probes.md) | Two questions from Kubernetes: "Is the process alive?" and "Can it work right now?" |
| 8 | [Failover](failover.md) | Moving work to a ready standby when the main part stops. |
| 9 | [Disaster recovery](disaster-recovery.md) | A written plan for how, and how fast, you bring the system back after the worst day. |
| 10 | [Backups](backups.md) | A copy of your data that lives elsewhere and can really be restored. |
| 11 | [Chaos engineering](chaos-engineering.md) | Breaking the system on purpose, under control, to find weak spots before users do. |
| 12 | [Multi-region deployments](multi-region-deployments.md) | Running the system in several places in the world, for speed, resilience or law. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The retry storm

The payment service slows down by 2 seconds. Every mobile app retries 3 times at once, load grows fourfold and the service collapses. **Fix:** growing random pauses plus a circuit breaker.

### Two charges for one order

The connection drops, the customer taps "Pay" again and the card is charged twice. **Fix:** one idempotency key per payment attempt.

### The cluster that switched itself off

The liveness check also calls the database. When it slows for 10 seconds, Kubernetes restarts every healthy server. **Fix:** liveness checks only the process itself.

---

[Home](../../../README.en.md)
