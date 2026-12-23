[Azərbaycanca](../../az/03-ai-systems/tokens-and-context.md) · **English** · [Русский](../../ru/03-ai-systems/tokens-and-context.md)

# Tokens and context

> The unit a model reads text in (token) and the amount it can see at once (context).

![Tokens and context](../../assets/context-window.en.svg)

## In plain words

A model is an expert at an interview with a small table. They see only the papers on it. The table can be large, but if it is covered in clutter the important sheet is hard to find.

## How it works

1. Text is cut into pieces: in English 1 token is about 4 letters. The same text in Azerbaijani or Russian usually takes more tokens.
2. **Everything is sent again** in each request: instructions, chat history, documents.
3. Input and output are paid separately, and output costs about 5 times more.
4. When the context is full, old parts are dropped or summarised.

### Code example

```ts
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic();

// Count before you send: the same text costs different tokens in different models
const { input_tokens } = await client.messages.countTokens({
  model: "claude-opus-5-6",
  messages: [{ role: "user", content: documentText }],
});
console.log(input_tokens, "tokens =", ((input_tokens / 1e6) * 4).toFixed(4), "USD in");
```

## Real scenario

A chat bot sends the whole history with every message. By message 40 a request is 60,000 tokens. The cost of a chat grows from $0.02 to $1.50 and the answers get worse. The last 10 messages plus a short summary fix both.

## When you need it

- **You need it:** every project that sends text to a model
- **Not yet:** you only use a chat window: the general idea is enough.

## What AI gets wrong here

- It guesses the number of tokens or counts with another model's counter.
- It puts a whole file or repo in the context because "more is better".
- It assumes the model remembers things between chats.

## Checklist

- [ ] You know the token count of the main request
- [ ] History has a limit
- [ ] Only the needed part of a long document is sent

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Tokens and context" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure for my five most used AI calls how many tokens go to instructions, history, documents, tool results and the answer
2. PLAN (wait for my approval): propose what to drop, shorten or load only when needed, and set a limit per call
3. TEST: run the same 20 real inputs before and after and compare quality, tokens and cost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is a Context Window? Unlocking LLM Secrets](https://www.youtube.com/watch?v=-QVoIxEpFkM) — IBM Technology, 11:31 (EN)

**Related topics:** [Context engineering](context-engineering.md) · [Prompt caching and AI cost](prompt-caching-and-cost.md) · [Model routing](model-routing.md)

---

[AI systems](README.md) · [Prompt engineering](prompt-engineering.md) →
