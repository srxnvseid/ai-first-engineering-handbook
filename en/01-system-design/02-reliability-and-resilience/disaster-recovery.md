[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/disaster-recovery.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/disaster-recovery.md)

# Disaster recovery

> A written plan for how, and how fast, you bring the system back after the worst day.

## In plain words

If your home caught fire, where are the documents, whom do you call, where do you stay? You think about that beforehand, not during the fire.

## How it works

1. **RTO:** within how many hours must we be back?
2. **RPO:** how many hours of data can we accept losing?
3. The plan lists steps in order: domain, code, database, files, keys.
4. Once or twice a year you practise it in an empty account.

## Real scenario

An AI agent deletes the live database by mistake. The backup is from 03:00 and it is 17:00: 14 hours of orders are gone. No steps are written down, so recovery takes 9 hours. With point-in-time recovery and a one-page plan the loss would be minutes and recovery an hour.

## When you need it

- **You need it:** the business stops when data is lost
- **Not yet:** in a prototype: a daily backup is enough.

## What AI gets wrong here

- It thinks only of the database and forgets files, keys, DNS and the domain account.
- It keeps backups in the same cloud account: if that is closed, they go too.
- It writes a recovery time nobody has measured.

## Checklist

- [ ] RTO and RPO are written as numbers
- [ ] Backups are in a separate account
- [ ] Recovery was practised and timed

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Disaster recovery" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what would be lost if the database, storage, code host, domain or main account disappeared today
2. PLAN (wait for my approval): write a recovery plan with RTO and RPO per system, the order of steps and the owners
3. TEST: rebuild the project in an empty account from backups only, and record the time and every missing piece

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [🔥 The Ultimate Guide to Disaster Recovery: RTO, RPO, & Failover!](https://www.youtube.com/watch?v=OmASCUJEVy8) — ByteMonk, 10:53 (EN)

**Related topics:** [Backups](backups.md) · [Failover](failover.md) · [Multi-region deployments](multi-region-deployments.md) · [Postmortems](../07-observability-and-operations/postmortems.md)

---

← [Failover](failover.md) · [Reliability and resilience](README.md) · [Backups](backups.md) →
