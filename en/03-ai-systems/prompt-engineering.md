[Azərbaycanca](../../az/03-ai-systems/prompt-engineering.md) · **English** · [Русский](../../ru/03-ai-systems/prompt-engineering.md)

# Prompt engineering

> Telling the model clearly what you want, with which facts and in what form.

## In plain words

You do not tell a new employee "deal with customers". You show the goal, the rules, two good examples and where to write. A prompt is an instruction for the first day at work.

## How it works

1. **Goal:** what is the result for?
2. **Facts:** what the model does not know.
3. **Rules:** few, concrete, with a reason.
4. **Examples:** 2–3 good answers beat a long explanation.
5. **Format:** length, language, fields.
6. Then test on real examples and change one thing at a time.

### Code example

```text
ROLE      You answer customers of an online shoe shop.
GOAL      Decide if the message is about delivery, size, refund or other, then draft a reply.
CONTEXT   Refunds are possible for 14 days. Delivery in Baku takes 1 day, regions 2-4 days.
RULES     Use only the facts above. If something is missing, ask one question.
          Never promise a discount.
EXAMPLE   "Where is my order 5512?" -> delivery -> "Your order left today and arrives tomorrow."
FORMAT    category on line 1, reply in the customer's language, at most 60 words.
MESSAGE   """{{customer_message}}"""
```

## Real scenario

The prompt "write a product description" gives a different, advert-like text each time. You add the goal (the buyer is sure about the size), 3 facts, 1 example and "under 60 words". Descriptions for 200 products are ready in an evening, almost without edits.

## When you need it

- **You need it:** you have the same job done again and again
- **Not yet:** a one-time question: just ask in plain words.

## What AI gets wrong here

- It fills the prompt with "ALWAYS" and "NEVER" in capitals: with newer models this often hurts.
- The example contradicts the rule, and the model copies the example.
- It mixes user text with instructions.

## Checklist

- [ ] The prompt is in a file and has a version
- [ ] It was tested on at least 20 real examples
- [ ] User text is clearly marked

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Prompt engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the prompts in my project and mark missing goals, vague words, contradicting rules, examples that do not match the rules and user text mixed with instructions
2. PLAN (wait for my approval): rewrite the weakest one with goal, facts, rules, two or three examples and a format
3. TEST: run old and new versions on 20 real inputs, including five hard ones, and show the results side by side

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Google's 9 Hour AI Prompt Engineering Course In 20 Minutes](https://www.youtube.com/watch?v=p09yRj47kNM) — Tina Huang, 20:17 (EN)

**Related topics:** [Context engineering](context-engineering.md) · [Structured output](structured-output.md) · [Evals](evals.md)

---

← [Tokens and context](tokens-and-context.md) · [AI systems](README.md) · [Context engineering](context-engineering.md) →
