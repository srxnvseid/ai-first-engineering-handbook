[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/postmortems.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/postmortems.md)

# Postmortems

> Writing down what you learned after an incident, without looking for someone to blame.

## In plain words

When an air accident is investigated the question is not "who made the mistake?" but "why did the system allow it?" That is why flying is safe.

## How it works

1. The timeline is written from facts.
2. Impact is in numbers: how many people, how long, how much money.
3. "Why was this possible?" is asked several times.
4. There are at most 5 actions, each with an owner and a date.

### Code example

```markdown
## 12 March: checkout down for 38 minutes
**Impact:** 214 failed payments, about 9,600 AZN delayed
**Timeline:** 14:02 release → 14:09 first complaint → 14:31 rollback → 14:40 normal
**Why it was possible:** the migration renamed a column still used by the old version
**What helped / what slowed us:** quick rollback / no alert on failed payments
**Actions:** alert on payment errors (Leyla, 15 March) · expand-contract rule in CI (Rauf, 20 March)
```

## Real scenario

A developer drops a table in the live database by mistake. If the answer is "be careful", someone else does it 3 months later. The analysis shows that test and live addresses differ by one letter and everyone may delete. Two changes close it for good.

## When you need it

- **You need it:** for every incident that hurt users or nearly did
- **Not yet:** for a small bug with no impact.

## What AI gets wrong here

- It writes "human error" as the cause and stops there.
- It invents a timeline without citing logs.
- It lists 20 actions and none is done.

## Checklist

- [ ] The text accuses nobody by name
- [ ] Every action has an owner and a date
- [ ] It is reviewed after a month

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Postmortems" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the last incident and rebuild the timeline from logs, releases and messages, separating facts from guesses
2. PLAN (wait for my approval): write a blameless report with impact, contributing causes and at most five actions with owner and date
3. TEST: after a month check which actions are done and whether the same problem could happen again

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Blameless Postmortem Culture In Software Engineering](https://www.youtube.com/watch?v=Fv0nwb1Qn6A) — Clément Mihailescu, 9:23 (EN)

**Related topics:** [Production incidents](production-incidents.md) · [Error budgets](error-budgets.md) · [On-call](on-call.md)

---

← [On-call](on-call.md) · [Observability and operations](README.md)
