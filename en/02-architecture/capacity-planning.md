[Azərbaycanca](../../az/02-architecture/capacity-planning.md) · **English** · [Русский](../../ru/02-architecture/capacity-planning.md)

# Capacity planning

> Estimating on paper how much load, storage and money a system will need.

## In plain words

200 guests are coming to a wedding. You do not know exactly how much they will eat, but "200 people, 2 slices each" saves you from the mistake between 10 cakes and 100.

## How it works

1. Turn daily users into daily requests.
2. Divide by 86,400 for the average per second.
3. Multiply by 3–10 for the peak.
4. Do the same for storage, traffic and AI tokens.
5. Compare with plan limits: what fills first?

### Code example

```text
Daily users            20,000
Requests per user      30            -> 600,000 a day
Average                600,000 / 86,400 s       = 7 per second
Peak (x5)                                       = 35 per second
Database size          2 KB x 50,000 new rows   = 100 MB a day, 36 GB a year
Traffic                600,000 x 50 KB          = 30 GB a day, 900 GB a month
AI                     5,000 chats x 6,000 tokens in, 500 out a day
                       = 30M in + 2.5M out      -> at $2 / $10 per 1M: $85 a day
```

## Real scenario

The sum above shows that the server is not a problem (the smallest one handles 35 requests a second), but AI costs $85 a day, $2,550 a month. So spend your time on prompt caching and a smaller model, not on servers. It took 5 minutes to find out.

## When you need it

- **You need it:** at the start, before an advert, when choosing a plan
- **Not yet:** a test with 10 users.

## What AI gets wrong here

- It designs for "millions of users" when you said 200.
- It mixes up bytes and bits, KB and MB: ask it to show each step.
- It forgets the cost of AI tokens.

## Checklist

- [ ] Average and peak load are written down
- [ ] You know which limit fills first
- [ ] The monthly cost of one user is calculated

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Capacity planning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the user numbers and calculate average and peak requests, database growth, traffic and AI tokens per day and month, showing every step
2. PLAN (wait for my approval): compare each result with the current limits and prices of my services and mark what breaks first at 2x and 10x
3. TEST: load test the part that breaks first and compare the real limit with the estimate

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Back-Of-The-Envelope Estimation / Capacity Planning](https://www.youtube.com/watch?v=UC5xf8FbdJc) — ByteByteGo, 8:32 (EN)

**Related topics:** [Throughput](../01-system-design/09-networking-and-protocols/throughput.md) · [Cost optimization](../01-system-design/10-cost-and-serverless/cost-optimization.md) · [Requirements first](requirements-first.md) · [Vertical scaling](../01-system-design/01-traffic-and-scalability/vertical-scaling.md)

---

← [Requirements first](requirements-first.md) · [Architecture and systems thinking](README.md) · [Choosing a stack](choose-a-stack.md) →
