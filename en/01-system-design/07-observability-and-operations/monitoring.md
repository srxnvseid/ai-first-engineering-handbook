[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/monitoring.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/monitoring.md)

# Monitoring

> Watching a system's important numbers all the time and noticing when they leave the normal range.

## In plain words

A car dashboard: speed, fuel, temperature. It does not show every screw in the engine, but it tells you in time to stop.

## How it works

1. Four main signals: latency, traffic, error rate, saturation.
2. The fifth is business: orders, sign-ups and payments per hour.
3. At most 8 charts on one screen.
4. Checks from outside (uptime) and measurements from inside complete each other.

## Real scenario

Servers are green and there are no errors, but orders fell from 60 an hour to 0: an ad blocker hides the pay button. Only the business number shows it.

## When you need it

- **You need it:** the site has real users
- **Not yet:** a personal experiment.

## What AI gets wrong here

- It builds a dashboard of 40 charts nobody looks at.
- It watches the server but not sales.
- It puts monitoring on the server it watches: both go down together.

## Checklist

- [ ] There are four signals and one business number
- [ ] The dashboard is clear at a glance
- [ ] Monitoring runs somewhere else

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Monitoring" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what is watched today (uptime, errors, latency, traffic, saturation, money flows) and the last three problems nobody noticed
2. PLAN (wait for my approval): propose one dashboard with at most eight charts and the free tools to feed it
3. TEST: cause a small failure and check that it shows within five minutes

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How Prometheus Monitoring works – Prometheus Architecture explained](https://www.youtube.com/watch?v=h4Sl21AKiDg) — TechWorld with Nana, 21:31 (EN)

**Related topics:** [Metrics](metrics.md) · [Alerting](alerting.md) · [Health checks](../02-reliability-and-resilience/health-checks.md) · [Observability](observability.md)

---

[Observability and operations](README.md) · [Logging](logging.md) →
