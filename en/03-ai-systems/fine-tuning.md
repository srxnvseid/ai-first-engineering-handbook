[Azərbaycanca](../../az/03-ai-systems/fine-tuning.md) · **English** · [Русский](../../ru/03-ai-systems/fine-tuning.md)

# Fine-tuning

> Training a ready model a little more on your examples to change its style and behaviour.

## In plain words

You hire an experienced cook. You hand over the menu (prompt) and show the store list (RAG). Only if they must learn your house style do you train them beside you for a month (fine-tuning).

## How it works

1. You collect hundreds of "question → ideal answer" pairs.
2. A small added part of the model is trained (LoRA), not all of it.
3. The result is checked on unseen examples.
4. It is a poor way to teach facts: when a fact changes you must retrain, while RAG only changes a document.

```mermaid
flowchart LR
A[Prompt] -->|facts missing| B[RAG]
A -->|format unstable| C[Examples + schema]
C -->|still not enough| D[Fine-tuning]
```

## Real scenario

A company wants to "teach" its catalogue to a model and spends 3 weeks and $2,000. A month later prices change and the model gives the old ones. RAG takes two days. Fine-tuning pays off elsewhere: training a small model for 200,000 short classifications a day.

## When you need it

- **You need it:** a narrow, highly repeated job, a special style, or a boost for a small model
- **Not yet:** facts change or there are fewer than 500 examples.

## What AI gets wrong here

- It says "train the model on your data" when you need RAG.
- It mixes test examples into the training set, and the result looks good.
- It does not say the work must be repeated when a new model comes out.

## Checklist

- [ ] Prompt and RAG were tried first
- [ ] There is a separate test set
- [ ] Retraining has an owner and a budget

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Fine-tuning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): show what a good prompt with examples, a schema and RAG already reach on the eval and what exactly still fails
2. PLAN (wait for my approval): only if the failure is style, format or a narrow repeated task with 500 or more good examples, plan data cleaning, a small LoRA trial, cost and who retrains it
3. TEST: compare the tuned model and the best prompt on cases neither has seen

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [RAG vs Fine-Tuning vs Prompt Engineering: Optimizing AI Models](https://www.youtube.com/watch?v=zYGDpG-pTho) — IBM Technology, 13:10 (EN)

**Related topics:** [RAG](rag.md) · [Evals](evals.md) · [Prompt engineering](prompt-engineering.md) · [Local models](local-models.md) · [Free datasets](../12-open-source/datasets.md)

---

← [Streaming UX](streaming-ux.md) · [AI systems](README.md) · [Inference serving](inference-serving.md) →
