[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/cost-optimization.md) · **English** · [Русский](../../../ru/01-system-design/10-cost-and-serverless/cost-optimization.md)

# Cost optimization

> Doing the same work for less money without losing quality.

## In plain words

The water bill has grown. First you find the dripping tap, then you take shorter showers. Saving without measuring means missing the tap.

## How it works

1. **Look:** find the 5 largest lines on the invoice.
2. **Switch off:** unused databases, old test environments, disks.
3. **Shrink:** a server at 10% load, large images, a long AI prompt in every request.
4. **Change:** a yearly plan for constant load; storage with free egress (R2) if traffic is high.

## Real scenario

A small AI app costs $640 a month. The invoice shows $410 for the model, because 12 pages of instructions go with every question. Prompt caching and a small model for simple questions bring $640 down to $190. Nobody notices a difference.

## When you need it

- **You need it:** the bill is above $50 a month or growing fast
- **Not yet:** you are still on free plans: just set limit alerts.

## What AI gets wrong here

- It suggests a two-week migration to save $5.
- It looks only at servers and misses traffic, logs and AI tokens.
- It writes old prices from memory: make it check the official page.

## Checklist

- [ ] Every paid service has a limit or alert
- [ ] You know the monthly cost of one user
- [ ] The invoice is read once a month

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Cost optimization" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the last three invoices and list the five largest lines, what drives each one, unused resources and services with no spending cap
2. PLAN (wait for my approval): propose savings ordered by money saved per hour of work, and the risk of each
3. TEST: apply one saving, then compare cost and speed for a week before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cloud Cost Optimization Strategy Explained – FinOps](https://www.youtube.com/watch?v=B3kC9gBqO88) — Abhishek.Veeramalla, 17:29 (EN)

**Related topics:** [Prompt caching and AI cost](../../03-ai-systems/prompt-caching-and-cost.md) · [Serverless limits](serverless-limits.md) · [Caching](../01-traffic-and-scalability/caching.md) · [Capacity planning](../../02-architecture/capacity-planning.md)

---

[Cost and serverless](README.md) · [Cold starts](cold-starts.md) →
