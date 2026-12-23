[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/distributed-tracing.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/distributed-tracing.md)

# Distributed tracing

> Seeing one request's path through every service and how long each step took.

## In plain words

A parcel tracking number: left the warehouse 10:00, customs 12:30, courier 15:00. You see at once where it was delayed.

## How it works

1. A request gets a trace ID.
2. Each step is a span: start, duration, result.
3. The ID travels to the next service in a header.
4. OpenTelemetry is the standard; Sentry, Grafana, Axiom and Langfuse display it.

```mermaid
flowchart LR
R[Request: 2300 ms] --> A[Auth: 40 ms] --> D[Database: 80 ms] --> L[LLM: 2100 ms] --> S[Save: 60 ms]
```

## Real scenario

An AI assistant sometimes takes 14 seconds. The logs look normal. The trace shows: the model 3 seconds, but the same document search ran 5 times in a row at 2 seconds each. Run in parallel, the total is 5 seconds.

## When you need it

- **You need it:** a request passes more than 3 steps, services or model calls
- **Not yet:** one app and one database: structured logs are enough.

## What AI gets wrong here

- It does not pass the ID through the queue, so the chain breaks.
- It keeps everything and the bill explodes.
- It writes user text and keys into spans.

## Checklist

- [ ] One ID shows the whole path
- [ ] Traces with errors are always kept
- [ ] No personal data is written

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Distributed tracing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check which services pass a trace ID, where the chain breaks (queues, webhooks, model calls) and the sampling rules
2. PLAN (wait for my approval): propose OpenTelemetry set-up, span names, useful fields and sampling that always keeps errors
3. TEST: make one slow request across all parts and find the slow step from the trace alone

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [OpenTelemetry: Simplifying Hybrid Cloud Monitoring](https://www.youtube.com/watch?v=hLvwoow3XTk) — IBM Technology, 5:40 (EN)

**Related topics:** [Logging](logging.md) · [Observability](observability.md) · [Latency](../09-networking-and-protocols/latency.md) · [LLM observability](../../03-ai-systems/llm-observability.md)

---

← [Logging](logging.md) · [Observability and operations](README.md) · [Metrics](metrics.md) →
