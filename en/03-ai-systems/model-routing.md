[Azərbaycanca](../../az/03-ai-systems/model-routing.md) · **English** · [Русский](../../ru/03-ai-systems/model-routing.md)

# Model routing

> Choosing the right model for each job and switching when one is down.

![Model routing](../../assets/model-routing.en.svg)

## In plain words

You do not call a truck to deliver an envelope. A courier, a taxi and a truck do different jobs. And when the courier is ill you have a second number.

## How it works

1. **Small model:** classifying, short summaries, extracting fields.
2. **Middle model:** daily code, customer replies.
3. **Strongest model:** hard plans, long agent work.
4. Make it work on a strong model first, then go cheaper with an eval.
5. A gateway (OpenRouter, Cloudflare AI Gateway) gives many models and a fallback behind one key.

## Real scenario

An app calls the strongest model for everything: $1,400 a month. 80% of calls ask "is this comment spam?". They move to a small model ($0.10 instead of $4 per million input tokens). The bill falls to $310 and the eval score does not change.

## When you need it

- **You need it:** AI costs above $50 a month or several different jobs
- **Not yet:** one feature with little use: one model is enough.

## What AI gets wrong here

- It writes old model names from memory: give it the list from the official page.
- It does not check that the fallback supports the same tools and format.
- It changes the model in the middle of a chat and loses the prompt cache.

## Checklist

- [ ] The model for each job was chosen with an eval
- [ ] The fallback was tested
- [ ] The model name is in one place in the code

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Model routing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list my AI calls with purpose, model, monthly volume, tokens, cost, waiting time and what a mistake would cost
2. PLAN (wait for my approval): propose the cheapest model that passes the eval for each call, one fallback, and where a gateway helps
3. TEST: run the eval per call on two or three models and show quality, cost per 1,000 calls and p95 time in one table

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)

**Related topics:** [Prompt caching and AI cost](prompt-caching-and-cost.md) · [Evals](evals.md) · [Circuit breakers](../01-system-design/02-reliability-and-resilience/circuit-breakers.md) · [API gateways](../01-system-design/01-traffic-and-scalability/api-gateways.md)

---

← [Prompt injection](prompt-injection.md) · [AI systems](README.md) · [Prompt caching and AI cost](prompt-caching-and-cost.md) →
