[Azərbaycanca](../../az/02-architecture/choose-a-stack.md) · **English** · [Русский](../../ru/02-architecture/choose-a-stack.md)

# Choosing a stack

> Choosing languages, databases and services by requirements, not by fashion.

## In plain words

You go to the market by bicycle and move house by truck. You do not need the strongest vehicle, you need the right one, and one you can drive.

## How it works

1. Start from what you know: one new thing per project is enough.
2. Choose boring and widely used: AI knows it better and answers are easy to find.
3. Check the price today and at 10x load.
4. Check the exit: can you take your data and leave?
5. Try the riskiest part for a day.

```mermaid
flowchart TB
Q1{ Is content fixed? } -->|yes| A[Static site, $0]
Q1 -->|no| Q2{ Accounts and data? }
Q2 -->|yes| B[Next.js + Supabase]
B --> Q3{ Long jobs or GPU? }
Q3 -->|yes| C[+ queue / container]
Q3 -->|no| D[That is enough]
```

## Real scenario

One person builds a language learning app. AI suggests Kubernetes, Kafka and Go. They choose Next.js, Supabase and Cloudflare R2: $0 in the first month and a release in 3 weeks. At 5,000 users it costs about $45 and nothing has to change.

## When you need it

- **You need it:** for a new project or when replacing a service
- **Not yet:** your current stack works: leave it.

## What AI gets wrong here

- It suggests the old version it saw most in training, not the current one.
- It recommends a service that is closing (InsForge's hosted service closes on 31 March 2027).
- It gives a small project a big company's solution.

## Checklist

- [ ] The reason for the choice is one sentence
- [ ] The date of the last update was checked
- [ ] Data can be exported

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Choosing a stack" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the languages, services and accounts I already have, what I know well, and what the project truly needs
2. PLAN (wait for my approval): compare at most three stacks by time to first release, monthly cost at my numbers, how easy it is to leave, and how well AI tools know it, then recommend one
3. TEST: build the riskiest feature first as a one-day trial on the chosen stack

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [System Design Concepts Course and Interview Prep](https://www.youtube.com/watch?v=F2FmTdLtb_4) — freeCodeCamp.org, 53:38 (EN)

**Related topics:** [Requirements first](requirements-first.md) · [Capacity planning](capacity-planning.md) · [Monolith and microservices](monolith-and-microservices.md)

---

← [Capacity planning](capacity-planning.md) · [Architecture and systems thinking](README.md) · [Monolith and microservices](monolith-and-microservices.md) →
