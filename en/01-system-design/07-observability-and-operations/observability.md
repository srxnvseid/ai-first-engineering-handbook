[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/observability.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/observability.md)

# Observability

> Being able to understand what happens inside a system from outside, without writing new code.

## In plain words

Monitoring says "there is a fever". Observability gives the doctor blood tests, an X-ray and a history to find the cause, even of an illness never seen before.

## How it works

1. Three sources come together: metrics, logs, traces.
2. A shared ID (`trace_id`, `request_id`) connects them.
3. You can ask new questions: "only on iOS 18, only from Ganja, only with big carts?"
4. Sentry + PostHog + logs are enough for a small team.

## Real scenario

The complaint is "sometimes the site does not work". Monitoring is all green. Splitting events by browser, country and cart size shows the error only in carts with more than 40 items: the URL gets too long.

## When you need it

- **You need it:** bugs are complex and the cause is unclear
- **Not yet:** a simple site: error tracking and uptime are enough.

## What AI gets wrong here

- It treats buying a tool as observability while the fields stay empty.
- It sets up three tools with no shared ID.
- It collects everything and the bill is higher than the server.

## Checklist

- [ ] One click leads from alert to trace and from trace to log
- [ ] Every event has version, country and device
- [ ] A monthly cost limit is set

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Observability" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the last three hard-to-explain problems and list which question could not be answered from existing data
2. PLAN (wait for my approval): propose the smallest additions (fields, IDs, traces) that would answer them and what to stop collecting
3. TEST: let someone who did not write the code find a planted fault using only the tools, and time it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Observability vs. APM vs. Monitoring](https://www.youtube.com/watch?v=CAQ_a2-9UOI) — IBM Technology, 9:41 (EN)

**Related topics:** [Monitoring](monitoring.md) · [Logging](logging.md) · [Metrics](metrics.md) · [Distributed tracing](distributed-tracing.md)

---

← [Error budgets](error-budgets.md) · [Observability and operations](README.md) · [Production incidents](production-incidents.md) →
