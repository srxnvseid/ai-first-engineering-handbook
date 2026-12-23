[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/failover.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/failover.md)

# Failover

> Moving work to a ready standby when the main part stops.

## In plain words

A singer's microphone dies at a concert and the sound engineer opens the second one at once. That works only if the second microphone was connected and tested beforehand.

## How it works

1. A standby copy is kept up to date (replication).
2. Health checks confirm that the primary is down.
3. The standby is promoted to primary and traffic moves to it.
4. When the old primary returns, it must not act as a second primary.

```mermaid
flowchart LR
App --> M[(Primary)]
M -->|replication| R[(Standby)]
App -. if primary fails .-> R
```

## Real scenario

A shop's database stops. There is a standby, but only a developer on holiday knows the password: 3 hours lost. With a managed high-availability database the switch happens by itself in about a minute.

## When you need it

- **You need it:** an hour of downtime costs more than a standby server
- **Not yet:** in a new project: good backups and a fast restore matter more.

## What AI gets wrong here

- It sets up a standby but never tests the switch.
- It does not say that the last writes may be lost if they did not reach the standby.
- It forgets that the app holds old connections and must reconnect.

## Checklist

- [ ] The switch is practised at least twice a year
- [ ] It is written down how many seconds of data may be lost
- [ ] Access does not depend on one person

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Failover" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list single points of failure (database, region, provider, DNS, one person's account) and who or what switches each one
2. PLAN (wait for my approval): choose manual or automatic failover, the trigger, the expected data loss and how to go back
3. TEST: fail over in staging, time it, and compare lost writes with the target

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Fail-over and High-Availability (Explained by Example)](https://www.youtube.com/watch?v=Zgy1miPsTNs) — Hussein Nasser, 19:21 (EN)

**Related topics:** [Replication](../05-databases-and-data/replication.md) · [Health checks](health-checks.md) · [Disaster recovery](disaster-recovery.md) · [Network partitions](../09-networking-and-protocols/network-partitions.md)

---

← [Liveness and readiness probes](liveness-and-readiness-probes.md) · [Reliability and resilience](README.md) · [Disaster recovery](disaster-recovery.md) →
