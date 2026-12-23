[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/rollbacks.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/rollbacks.md)

# Rollbacks

> Quickly returning from a bad release to the last working state.

## In plain words

It is "Ctrl+Z" in a document. But you cannot take back a letter you have posted. Releases are the same: bringing code back is easy, a dropped column is not.

## How it works

1. The exact version of each release is kept.
2. When there is a problem, first go back, then look for the cause.
3. Database changes only add things, so old code keeps working.
4. If a flag can turn it off, that is the fastest way.

## Real scenario

Friday 18:40, the order button stops working after a release. A developer looks for the cause for 50 minutes while sales are lost. Going back on Vercel or with `git revert` takes 1–3 minutes. The cause can be found calmly on Monday.

## When you need it

- **You need it:** in every live project from the first release
- **Not yet:** for actions with no way back (sending email): check beforehand.

## What AI gets wrong here

- During the problem it writes fix after fix instead of going back.
- It reverts code and forgets the migration.
- It ignores that a mobile app cannot be rolled back: you need a server-side switch.

## Checklist

- [ ] The rollback command is written down and takes under 5 minutes
- [ ] The last migration does not break old code
- [ ] Everyone on the team can do it

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Rollbacks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the exact steps and time needed to undo the last release, including database, config, caches and mobile clients
2. PLAN (wait for my approval): choose the default way back per kind of change and who may do it
3. TEST: undo a release in staging, time it and check that data written by the new version is still readable

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Related topics:** [Feature flags](feature-flags.md) · [Database migrations](../05-databases-and-data/database-migrations.md) · [Blue-green deployments](blue-green-deployments.md) · [Production incidents](../07-observability-and-operations/production-incidents.md)

---

← [Rolling deployments](rolling-deployments.md) · [Deployment and CI/CD](README.md) · [Infrastructure as code](infrastructure-as-code.md) →
