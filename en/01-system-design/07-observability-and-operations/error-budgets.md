[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/error-budgets.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/error-budgets.md)

# Error budgets

> The share of failure an SLO allows, and the rule for spending it.

## In plain words

Monthly pocket money: 100 manat. If you spent 90 by the 5th, you are careful until the end of the month. If money is left, you can take a risk.

## How it works

1. With an SLO of 99.9% the budget is 0.1%: about 43 minutes a month.
2. Every error and outage is taken from it.
3. While budget is left you ship features fast.
4. When it is gone, only reliability work is done for a while.

## Real scenario

Sales wants features, engineers say "stop", and they argue every week. With a budget rule a number decides: on the 12th, 80% of the budget is gone, so this week slow queries are fixed.

## When you need it

- **You need it:** you have an SLO and argue about release speed
- **Not yet:** the team is 1–2 people.

## What AI gets wrong here

- It computes the budget but not what happens when it runs out.
- It calls an unused budget a success: maybe you are too careful.
- It looks only at the end of the month.

## Checklist

- [ ] The rule is one page and management agrees
- [ ] Fast burning triggers an alert
- [ ] It changed at least one decision in the last two months

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Error budgets" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compute the budget for each SLO, what used it in the last 30 days, and what the team does today when it runs out
2. PLAN (wait for my approval): write a one-page policy with burn-rate alerts and what is paused at which level
3. TEST: replay the last two months and check that the policy would have changed the right decisions

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [SLO vs SLI vs SLA vs Error Budget – Google SRE in Plain English](https://www.youtube.com/watch?v=Akri1BlGp10) — Tech Tutorials with Piyush, 19:15 (EN)

**Related topics:** [SLOs](slos.md) · [Canary releases](../06-deployment-and-cicd/canary-releases.md) · [Postmortems](postmortems.md)

---

← [SLIs](slis.md) · [Observability and operations](README.md) · [Observability](observability.md) →
