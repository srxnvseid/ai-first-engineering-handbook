[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/canary-releases.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/canary-releases.md)

# Canary releases

> Giving a new version to a small share of users first and widening it by the numbers.

## In plain words

A cook does not serve a new sauce to the whole hall but to two tables first. If they like it, it goes on the menu. The name comes from miners: the canary felt dangerous gas before anyone else.

## How it works

1. 5% of traffic goes to the new version.
2. Error rate, response time and sales are compared with the old one.
3. If good: 25%, then 100%.
4. If bad, it returns to 0% automatically.

```mermaid
flowchart LR
V[v2] --> A[5%] -->|30 min fine| B[25%] --> C[100%]
A -. more errors .-> R[0%]
```

## Real scenario

A new payment page hides the button on old Android phones. Released to 100%, sales fall by 30% for an hour. With a 5% canary the same problem is found in 20 minutes and touches under 1% of users.

## When you need it

- **You need it:** you have enough traffic and metrics
- **Not yet:** 200 users a day: 5% is ten people and you will see no difference.

## What AI gets wrong here

- It watches only server errors, not sales.
- It moves the same user between versions on each request.
- It draws conclusions from too little traffic.

## Checklist

- [ ] The stop rule is a number
- [ ] A user stays on one version
- [ ] A business metric is watched too

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Canary releases" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check how a bad release is noticed today and how many users it reaches
2. PLAN (wait for my approval): choose rollout steps, the comparison metrics, minimum traffic per step and automatic stop rules
3. TEST: release a version with a 5% error rate in staging and check that the rollout stops by itself

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Related topics:** [Feature flags](feature-flags.md) · [Blue-green deployments](blue-green-deployments.md) · [SLIs](../07-observability-and-operations/slis.md) · [Rollbacks](rollbacks.md)

---

← [Blue-green deployments](blue-green-deployments.md) · [Deployment and CI/CD](README.md) · [Rolling deployments](rolling-deployments.md) →
