[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/blue-green-deployments.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/blue-green-deployments.md)

# Blue-green deployments

> Keeping two identical environments, preparing the new one and moving traffic at once.

## In plain words

A theatre has two stages. The play runs on the first while new scenery is built on the second. When it is ready the lights move there. If the scenery falls, they move straight back.

## How it works

1. Blue is live; the new version goes to green.
2. Green is tested in the real environment and warmed up.
3. One switch sends traffic to green.
4. Blue is kept ready for a while, so going back takes seconds.

```mermaid
flowchart LR
U[Users] --> R{Router}
R -->|100%| B[Blue v1]
R -.->|when ready| G[Green v2]
B & G --> D[(Database)]
```

## Real scenario

On Vercel every release has its own address and the domain just points to it. After a mistake, "Instant Rollback" returns to the old release in seconds. That is blue-green ready-made. The main condition: the new version must not change the database in a way the old one cannot read.

## When you need it

- **You need it:** downtime is not allowed and a full way back matters
- **Not yet:** paying for two environments is too much: use a rolling release.

## What AI gets wrong here

- It forgets that both versions share the database.
- It does not warm up the cache, so the first minute is slow.
- It deletes the old environment at once.

## Checklist

- [ ] Switching back has been tested
- [ ] The database fits both versions
- [ ] Background workers do not run twice

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Blue-green deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe how a release switches traffic today and what both versions share (database, cache, queues)
2. PLAN (wait for my approval): plan the two environments, the checks before switching, warm-up and the way back
3. TEST: switch both ways under load and expect no failed requests and no data the old version cannot read

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Related topics:** [Canary releases](canary-releases.md) · [Rollbacks](rollbacks.md) · [Database migrations](../05-databases-and-data/database-migrations.md)

---

← [Feature flags](feature-flags.md) · [Deployment and CI/CD](README.md) · [Canary releases](canary-releases.md) →
