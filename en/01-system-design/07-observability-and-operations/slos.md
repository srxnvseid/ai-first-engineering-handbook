[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/slos.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/slos.md)

# SLOs

> Writing down in numbers how well a service should work.

## In plain words

A pizza place does not say "fast delivery" but "95% of orders arrive within 40 minutes". That is a promise you can measure. It is not 100%, because rain and traffic happen.

## How it works

1. An **SLI** is the measurement: the share of successful payments.
2. An **SLO** is the target: 99.5% over 30 days.
3. An **SLA** is a contract with a customer, with a penalty if broken.
4. 99.9% allows about 43 minutes of downtime a month, 99.99% about 4.

## Real scenario

A manager says "it must never go down". The team shows prices: 99.9% is possible with today's set-up, 99.99% needs a second region and night shifts and costs 4 times more a month. The manager picks 99.9%.

## When you need it

- **You need it:** a team argues "speed or stability?"
- **Not yet:** the product has no users yet.

## What AI gets wrong here

- It writes 99.999% with no reason.
- It sets the target for a server, not for the user's journey.
- It sets a target without measuring first.

## Checklist

- [ ] The target is based on real measurements
- [ ] The period is written (30 days)
- [ ] It is agreed what happens when it is missed

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "SLOs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the user journeys that matter most and what they achieved over the last 30 days
2. PLAN (wait for my approval): propose one or two SLOs per journey with window, measuring point and owner, slightly below what is really achieved
3. TEST: replay last month's incidents against them and check that painful ones break the target and harmless ones do not

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [SLO vs SLI vs SLA vs Error Budget – Google SRE in Plain English](https://www.youtube.com/watch?v=Akri1BlGp10) — Tech Tutorials with Piyush, 19:15 (EN)

**Related topics:** [SLIs](slis.md) · [Error budgets](error-budgets.md) · [Alerting](alerting.md)

---

← [Alerting](alerting.md) · [Observability and operations](README.md) · [SLIs](slis.md) →
