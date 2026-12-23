[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/production-incidents.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/production-incidents.md)

# Production incidents

> Who does what, and in what order, when the live system is hurting users.

## In plain words

In a fire one person rescues, one calls 112 and one warns the neighbours. If everyone carries buckets, nobody calls.

## How it works

1. Decide how serious it is: does it touch everyone or a few?
2. One person leads, one does the technical work, one communicates.
3. The first goal is to stop the harm: roll back, switch off, move to a backup.
4. Users get a short update every 30 minutes.

```mermaid
flowchart LR
A[Notice] --> B[Assign roles] --> C[Stop the impact] --> D[Find the cause] --> E[Postmortem]
```

## Real scenario

The site is down. Four people change production at once, nobody knows whose fix helped and no one writes to customers. Next time, with a one-page guide, 45 minutes of chaos become 12 minutes of work.

## When you need it

- **You need it:** you have live users, even if the team is one person
- **Not yet:** a bug in development.

## What AI gets wrong here

- It looks for the cause first although rolling back takes 2 minutes.
- It suggests untested SQL on the live database.
- It takes the first error in the log as the cause.

## Checklist

- [ ] Everyone knows the one-page plan
- [ ] The status page is on a separate service
- [ ] Every change is written down with its time

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Production incidents" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check that there is a severity scale, a contact list, a status page and rollback steps, and what was missing last time
2. PLAN (wait for my approval): write a one-page incident guide with roles, first ten minutes and message templates
3. TEST: run a 30-minute practice with an invented outage and note where people got stuck

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Incident Management in SRE Explained (Google SRE Book)](https://www.youtube.com/watch?v=NUmOZ3nnS7I) — Tech Tutorials with Piyush, 18:58 (EN)

**Related topics:** [Rollbacks](../06-deployment-and-cicd/rollbacks.md) · [On-call](on-call.md) · [Postmortems](postmortems.md) · [Alerting](alerting.md)

---

← [Observability](observability.md) · [Observability and operations](README.md) · [On-call](on-call.md) →
