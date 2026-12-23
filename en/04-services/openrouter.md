[Azərbaycanca](../../az/04-services/openrouter.md) · **English** · [Русский](../../ru/04-services/openrouter.md)

# Getting started with OpenRouter

> Use models from different companies with one account and one key, and switch when one is down.

## Steps

1. [openrouter.ai](https://openrouter.ai) → create an account.
2. **Keys → Create key** → set a **credit limit** (for example $5).
3. Try the free models: their names end in `:free`. 50 requests a day.
4. Copy the model name from the [list](https://openrouter.ai/models).

```ts
// Same request shape as OpenAI; the first model that works answers
const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    models: ["~anthropic/claude-sonnet-latest", process.env.FALLBACK_MODEL],   // main, then fallback
    messages: [{ role: "user", content: "Salam!" }],
  }),
});
const data = await res.json();
console.log(data.model, data.choices[0].message.content);
```

## When it fits

| Good for | Not for |
| --- | --- |
| Comparing models | Heavy use of one model: the direct API is 5.5% cheaper |
| A fallback model | A provider's newest special features |
| Cheap models for coding agents | Very private data: one more company is in the middle |

- [ ] You checked the training data setting.
- [ ] The fallback supports the same tools and format.

- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
