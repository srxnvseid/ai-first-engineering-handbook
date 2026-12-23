[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/on-call.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/on-call.md)

# On-call

> Knowing beforehand who answers when something breaks at a given time.

## In plain words

A night pharmacy: the door says which one is open. Not everyone stays awake every night, but there is always someone.

## How it works

1. There is a rota, usually by week.
2. If the person on duty does not answer in 15 minutes, the alert goes to a second person.
3. Every alert has a short guide (runbook).
4. At the end of the week, notes are handed to the next person.

## Real scenario

Of two founders only one knows the server. For 5 months they have no free evening and burn out. They write a 6-step guide for each problem and the second founder joins the rota. With those guides they solve 80% of cases.

## When you need it

- **You need it:** users depend on the service outside working hours
- **Not yet:** a night outage does no harm: look in the morning and say so openly.

## What AI gets wrong here

- It turns every error into a night call.
- Its runbook says "investigate the problem" instead of an exact command.
- It gives the person on duty no access.

## Checklist

- [ ] At least two people share the duty
- [ ] Every alert has a guide
- [ ] There is a rest rule after a night call

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "On-call" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure pages per week, night pages, time to answer and pages with no action, and check whether one person carries most of them
2. PLAN (wait for my approval): propose a rotation, a second contact, a handover note and rest rules
3. TEST: send a test page at an agreed time and check that it is answered, and escalated when it is not

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [On Call in Software Engineering - Explained – Rohan Prasad](https://www.youtube.com/watch?v=Lm-ijklvD0Y) — Rohan Prasad, 9:45 (EN)

**Related topics:** [Alerting](alerting.md) · [Production incidents](production-incidents.md) · [Postmortems](postmortems.md)

---

← [Production incidents](production-incidents.md) · [Observability and operations](README.md) · [Postmortems](postmortems.md) →
