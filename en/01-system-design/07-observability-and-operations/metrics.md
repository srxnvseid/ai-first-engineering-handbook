[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/metrics.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/metrics.md)

# Metrics

> Numbers collected over time: counts, rates, sizes.

## In plain words

A doctor measures blood pressure daily and writes it down. One reading says little; a month's chart says a lot.

## How it works

1. **Counter:** only goes up (number of orders).
2. **Gauge:** goes up and down (queue length).
3. **Histogram:** a distribution (response time); p95 and p99 come from it.
4. Labels let you split: route, status. A label must have few values.

### Code example

```ts
import { Counter, Histogram } from "prom-client";

const orders = new Counter({ name: "orders_total", help: "Orders", labelNames: ["status"] });
const duration = new Histogram({
  name: "http_duration_seconds", help: "Response time",
  labelNames: ["route", "status"],            // few possible values: good
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],    // userId as a label: never
});
```

## Real scenario

A team cannot say why AI costs rose. The counter `llm_tokens_total` with a `feature` label shows that 70% goes to an automatic summary nobody uses. They switch it off.

## When you need it

- **You need it:** your question is "how much?" and "since when?"
- **Not yet:** "what happened to this user?" is a question for logs.

## What AI gets wrong here

- It uses the user ID as a label and creates millions of series.
- It shows the average time, not p95.
- It collects 200 metrics nobody looks at.

## Checklist

- [ ] Every label has few values
- [ ] Times are measured with histograms
- [ ] Each metric answers a question

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Metrics" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list metrics with their type and labels, and mark labels with many values, averages used instead of percentiles, and metrics nobody uses
2. PLAN (wait for my approval): propose a small set per service (rate, errors, duration) and allowed labels
3. TEST: send known traffic and check that counts and percentiles match what was sent

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How Prometheus Monitoring works – Prometheus Architecture explained](https://www.youtube.com/watch?v=h4Sl21AKiDg) — TechWorld with Nana, 21:31 (EN)

**Related topics:** [Monitoring](monitoring.md) · [SLIs](slis.md) · [p99 latency](../09-networking-and-protocols/p99-latency.md)

---

← [Distributed tracing](distributed-tracing.md) · [Observability and operations](README.md) · [Alerting](alerting.md) →
