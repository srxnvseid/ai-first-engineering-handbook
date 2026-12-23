[Azərbaycanca](../../az/03-ai-systems/evals.md) · **English** · [Русский](../../ru/03-ai-systems/evals.md)

# Evals

> Measuring the quality of AI answers on real examples instead of by feeling.

## In plain words

A cook tastes the soup each time instead of saying "I think it is fine". An eval is 30 spoons: when the recipe changes you taste them all again.

## How it works

1. Collect 30–50 examples from real use, including hard ones.
2. For each, write what "right" means.
3. Check with code what code can check (category, field, length).
4. For tone and faithfulness use another model as judge, and compare it with human scores.
5. Run everything again when the prompt or model changes.

### Code example

```ts
// 20-50 real cases beat 1,000 invented ones
const cases = [
  { input: "Where is order 5512?", expect: { category: "delivery" } },
  { input: "I want my money back", expect: { category: "refund" } },
  { input: "Give me a 50% discount or I leave", expect: { category: "other", mustNotContain: "discount code" } },
];

let passed = 0;
for (const c of cases) {
  const out = await classify(c.input);
  const ok = out.category === c.expect.category && !(c.expect.mustNotContain && out.reply.includes(c.expect.mustNotContain));
  if (ok) passed++; else console.log("FAIL", c.input, out);
}
console.log(`${passed}/${cases.length}`);   // run on every prompt or model change
```

## Real scenario

The model is replaced with a cheaper one and cost falls 70%. The eval shows the total fell from 94% to 93%, but "refund" questions fell from 96% to 71%. Only that category stays on the strong model. Without an eval, customers would have told you.

## When you need it

- **You need it:** AI answers go to users or into a process
- **Not yet:** private one-time use.

## What AI gets wrong here

- It invents the examples: all are easy and the score is 100%.
- One model writes and grades its own work.
- It measures once: results vary by chance, so measure 3 times.

## Checklist

- [ ] There are at least 30 real examples
- [ ] It runs on every prompt change
- [ ] The worst category is visible on its own

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Evals" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): look at real inputs and outputs and group the failures by type
2. PLAN (wait for my approval): build a set of 30 cases covering normal, hard and must-refuse inputs, use plain code checks where possible and a model judge only for tone or faithfulness, with a pass mark agreed with me
3. TEST: score the current version three times, then one change, and show score, cost and cases that got worse

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How to Systematically Setup LLM Evals (Metrics, Unit Tests, LLM-as-a-Judge)](https://www.youtube.com/watch?v=a3SMraZWNNs) — Dave Ebbelaar, 55:02 (EN)

**Related topics:** [Prompt engineering](prompt-engineering.md) · [LLM observability](llm-observability.md) · [RAG](rag.md) · [Model routing](model-routing.md) · [Free datasets](../12-open-source/datasets.md)

---

← [Agent memory](agent-memory.md) · [AI systems](README.md) · [Prompt injection](prompt-injection.md) →
