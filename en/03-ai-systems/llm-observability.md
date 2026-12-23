[Azərbaycanca](../../az/03-ai-systems/llm-observability.md) · **English** · [Русский](../../ru/03-ai-systems/llm-observability.md)

# LLM observability

> Seeing what was sent in each AI call, what came back and what it cost.

## In plain words

An aeroplane's black box. Nobody looks at it when the flight is fine. When something goes wrong it shows every step by the second.

## How it works

1. Each request becomes a trace: search, prompt, model, tools.
2. Tokens, price and time are recorded at each step.
3. User feedback (like / dislike) is linked to the trace.
4. Bad examples go into the eval set. Langfuse, PostHog and Sentry offer this.

```mermaid
flowchart LR
R[Request] --> T[Trace: prompt, model, tools, tokens, cost, time]
T --> D[Dashboard and alerts]
T --> E[Bad cases → eval]
```

## Real scenario

A user writes "the bot told me the wrong price". Without a trace you cannot repeat it. The trace shows that search found the 2024 price list. The problem is not the model but an old file nobody deleted. The fix takes 5 minutes.

## When you need it

- **You need it:** real users have the AI feature
- **Not yet:** only you are testing it.

## What AI gets wrong here

- It logs only the final answer, not the documents found or tool results.
- It sends personal data to a third party without masking.
- It looks at the average cost and misses that one user spends 60%.

## Checklist

- [ ] You can find the reason for any answer
- [ ] There is a daily spending alert
- [ ] Personal data is masked

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "LLM observability" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check what is recorded for each AI call and whether I can answer "why did it say that?" for one chosen user answer
2. PLAN (wait for my approval): propose one trace per request with prompt version, model, tool steps, tokens, cost, time and user feedback, plus personal data masking and spending alerts
3. TEST: pick three bad answers from last week and show that each can be explained from the trace alone

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management](https://www.youtube.com/watch?v=2E8iTvGo9Hs) — Langfuse, 10:10 (EN)

**Related topics:** [Evals](evals.md) · [Distributed tracing](../01-system-design/07-observability-and-operations/distributed-tracing.md) · [Logging](../01-system-design/07-observability-and-operations/logging.md) · [Prompt caching and AI cost](prompt-caching-and-cost.md)

---

← [Local models](local-models.md) · [AI systems](README.md)
