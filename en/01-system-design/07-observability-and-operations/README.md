[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/README.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/README.md)

# Observability and operations

> Seeing what happens in the live system and answering problems calmly and by rules.

In production the system is out of your sight. "A customer complained" is the worst way to learn of a problem.

The minimum set: Sentry (errors), one uptime monitor, structured logs and a one-page "what to do" note. Add the rest when you need it.

```mermaid
flowchart LR
A[App] --> M[Metrics: how much?]
A --> L[Logs: what happened?]
A --> T[Traces: where?]
M --> AL[Alert]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Monitoring](monitoring.md) | Watching a system's important numbers all the time and noticing when they leave the normal range. |
| 2 | [Logging](logging.md) | Writing what happens in the system as records you can search. |
| 3 | [Distributed tracing](distributed-tracing.md) | Seeing one request's path through every service and how long each step took. |
| 4 | [Metrics](metrics.md) | Numbers collected over time: counts, rates, sizes. |
| 5 | [Alerting](alerting.md) | Telling the right person at the right time that something is wrong. |
| 6 | [SLOs](slos.md) | Writing down in numbers how well a service should work. |
| 7 | [SLIs](slis.md) | An exact measurement that shows whether users got good service. |
| 8 | [Error budgets](error-budgets.md) | The share of failure an SLO allows, and the rule for spending it. |
| 9 | [Observability](observability.md) | Being able to understand what happens inside a system from outside, without writing new code. |
| 10 | [Production incidents](production-incidents.md) | Who does what, and in what order, when the live system is hurting users. |
| 11 | [On-call](on-call.md) | Knowing beforehand who answers when something breaks at a given time. |
| 12 | [Postmortems](postmortems.md) | Writing down what you learned after an incident, without looking for someone to blame. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The label explosion

A user ID is added to a metric as a label, 2 million separate charts appear and monitoring collapses. **Fix:** IDs go to logs; metrics get only a few values.

### The average lies

The average response is 120 ms, but one user in 100 waits 9 seconds. **Fix:** look at p95 and p99, not the average.

### 40 calls a night

The phone rings when CPU passes 80% though users feel nothing. The person on call mutes it and misses the real problem. **Fix:** alert on what users feel.

---

[Home](../../../README.en.md)
