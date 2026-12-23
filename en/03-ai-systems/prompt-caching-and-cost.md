[Azərbaycanca](../../az/03-ai-systems/prompt-caching-and-cost.md) · **English** · [Русский](../../ru/03-ai-systems/prompt-caching-and-cost.md)

# Prompt caching and AI cost

> Not paying full price for a repeated prompt each time, and keeping the AI bill under control.

## In plain words

A teacher does not read a 300-page book from the start in every lesson. The book lies open and only the new question is read. If you change the first page, the whole book has to be opened again.

## How it works

1. If the **start** of the prompt is the same between requests, the provider remembers it.
2. Tokens read from the cache are many times cheaper than normal input (usually 10 times or more with Claude). The first write costs a little more.
3. If one letter changes, everything after it leaves the cache.
4. Other tools: batch for work that can wait (50% off), shorter answers, a smaller model.

### Code example

```ts
const res = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  system: [
    // stable part first: rules, documents, examples. No dates or user names here!
    { type: "text", text: longInstructions, cache_control: { type: "ephemeral" } },
  ],
  messages: [{ role: "user", content: `Today: ${today}\n${question}` }],  // changing part last
});
console.log(res.usage.cache_read_input_tokens, "read from cache,", res.usage.input_tokens, "full price");
```

## Real scenario

A support bot has 9,000 tokens of instructions and gets 4,000 questions a day. The instructions start with "The time is 14:03", so the cache never works. The date moves to the end. The input cost of the instructions falls from $144 a day to about $10.

## When you need it

- **You need it:** the same long instructions or document are sent again and again
- **Not yet:** short prompts that differ each time.

## What AI gets wrong here

- It puts the date, user name or a random number at the start of the prompt.
- It changes the order of tools in each request.
- It does not check in `usage` that the cache works.

## Checklist

- [ ] The stable part is always first
- [ ] The share read from cache is measured
- [ ] The cost per user and per task is known

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Prompt caching and AI cost" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take one week of AI calls and split the cost into fresh input, cached input, output and retries per feature
2. PLAN (wait for my approval): order the savings: stable text first for caching, shorter history, smaller model where the eval allows, batch for work nobody waits for, output limits
3. TEST: apply the first one and compare cost per completed task, cache share and quality for the same traffic

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Related topics:** [Model routing](model-routing.md) · [Tokens and context](tokens-and-context.md) · [Cost optimization](../01-system-design/10-cost-and-serverless/cost-optimization.md) · [Caching](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Model routing](model-routing.md) · [AI systems](README.md) · [Streaming UX](streaming-ux.md) →
