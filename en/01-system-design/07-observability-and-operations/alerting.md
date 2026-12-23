[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/alerting.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/alerting.md)

# Alerting

> Telling the right person at the right time that something is wrong.

## In plain words

If the smoke alarm rings every time you make toast, you switch it off, and it is silent in a real fire. An alert is valuable when it is rare and right.

## How it works

1. Alert on what users feel: error rate, slowness, stopped payments.
2. **Urgent:** wakes someone at night and needs action now. **Normal:** looked at in the morning.
3. The text says what happened, how serious it is and the first step.
4. An alert nobody acts on is deleted.

## Real scenario

A channel gets 120 alerts a day and everyone has muted it. A real payment outage is message 121 and goes unseen for 5 hours. The team cuts 34 rules to 5. Now every sound gets attention.

## When you need it

- **You need it:** in a live system, starting with 1–3 important alerts
- **Not yet:** nobody could answer: decide who is on call first.

## What AI gets wrong here

- It alerts on CPU and memory instead of user impact.
- It calls for a one-minute spike.
- The text says only "Error threshold exceeded".

## Checklist

- [ ] Every alert has a clear first step
- [ ] There are few urgent alerts per week
- [ ] The alert channel itself is tested

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Alerting" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every alert with how often it fired in 30 days and what was done, and mark those with no action
2. PLAN (wait for my approval): keep, change or delete each one, and define severity, channel and a short runbook link
3. TEST: trigger each remaining alert on purpose and check that it reaches the right person with enough detail

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [SRE Golden Signals Explained](https://www.youtube.com/watch?v=-U9E1PhrM3o) — IBM Technology, 5:43 (EN)

**Related topics:** [SLOs](slos.md) · [On-call](on-call.md) · [Monitoring](monitoring.md) · [Error budgets](error-budgets.md)

---

← [Metrics](metrics.md) · [Observability and operations](README.md) · [SLOs](slos.md) →
