[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/chaos-engineering.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/chaos-engineering.md)

# Chaos engineering

> Breaking the system on purpose, under control, to find weak spots before users do.

## In plain words

Schools hold fire drills. There is no real fire, but the drill is what shows that the exit door is locked.

## How it works

1. Write a hypothesis: "If Redis stops, the site is slower but works."
2. Cause one failure on a small scale: stop a service or add delay.
3. The stop condition and the person in charge are known beforehand.
4. If the result differs from the hypothesis, open a task to fix it.

## Real scenario

A team is sure the site works without its cache. In staging they switch Redis off and the login page fails: sessions were stored there too. Better to learn this on a Wednesday afternoon than on campaign night.

## When you need it

- **You need it:** you have fallback mechanisms and want to be sure they work
- **Not yet:** you have no monitoring or backups yet: build those first.

## What AI gets wrong here

- It suggests starting in production.
- It writes no stop condition.
- It breaks several things at once, so the cause is unclear.

## Checklist

- [ ] A hypothesis and stop condition are written
- [ ] The first run is not in production
- [ ] Findings became tasks

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Chaos engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the assumptions we make about failures ("if Redis is down, the site still works") and mark the ones never tested
2. PLAN (wait for my approval): design one small experiment with a hypothesis, limited scope, stop condition and owner
3. TEST: run it in staging first and compare the result with the hypothesis

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Chaos Monkey?](https://www.youtube.com/watch?v=hubE-wqGSzU) — Reliability Engineering, 5:31 (EN)

**Related topics:** [Circuit breakers](circuit-breakers.md) · [Failover](failover.md) · [Observability](../07-observability-and-operations/observability.md) · [Production incidents](../07-observability-and-operations/production-incidents.md)

---

← [Backups](backups.md) · [Reliability and resilience](README.md) · [Multi-region deployments](multi-region-deployments.md) →
