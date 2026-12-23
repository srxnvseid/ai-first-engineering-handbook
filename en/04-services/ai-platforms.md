[Azərbaycanca](../../az/04-services/ai-platforms.md) · **English** · [Русский](../../ru/04-services/ai-platforms.md)

# AI platforms

> Where to get a model, what it costs and how to start.

## Model prices

US dollars per 1 million tokens (input / output). 23 December 2026.

| Level | Anthropic | OpenAI | Google |
| --- | --- | --- | --- |
| Strongest | Claude Fable 5.2: 8 / 40 | gpt-6.3-astra: 8 / 40 | Gemini 4 Carbon: 4 / 20 |
| Strong | Claude Opus 5.6: 4 / 20 | gpt-6.2-sol: 2 / 10 | Gemini 4 Neon: 3 / 15 |
| Everyday | Claude Sonnet 5.6: 2 / 10 | gpt-6.1-terra: 1 / 5 | Gemini 4 Hydrogen: 1.5 / 7.5 |
| Cheap and fast | Claude Haiku 5.5: 0.10 / 0.50 ¹ | gpt-6-luna: 0.10 / 0.50 | Gemini 3.8 Flash: 0.75 / 3.75 ² |

¹ For prompts up to 100,000 tokens. ² The intro price ends on 31 December 2026, then 1.5 / 7.5. Models change fast: always take the list from the official page. [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [OpenAI](https://platform.openai.com/docs/pricing) · [Google](https://ai.google.dev/gemini-api/docs/pricing)

## Platforms

| Platform | What it is | Free | Paid | SDK |
| --- | --- | --- | --- | --- |
| [Claude](https://platform.claude.com) | Strong at code and agents | No free API plan, from $5 | Chat: Pro $20 ($17 yearly), Max $100 | 2026-12-22 |
| [OpenAI](https://platform.openai.com) | GPT models, Codex | ChatGPT Free | Business $20/person (yearly) | 2026-12-23 |
| [Google AI Studio](https://aistudio.google.com) | Try Gemini and get an API key | Yes, for Flash models | by usage | 2026-12-18 |
| [OpenRouter](openrouter.md) | Hundreds of models, one key | 25+ free models, 50 requests a day | 5.5% fee on credits | 2026-12-23 |
| [Hugging Face](huggingface-space.md) | Open models, datasets, demos | The Hub is free | PRO $9 | 2026-12-14 |
| [Groq](https://groq.com) | Open models, very fast | yes, with limits | per token | 2026-08-26 |
| [fal](https://fal.ai) | Image, video, audio models | – | by usage | 2026-11-14 |
| [Replicate](https://replicate.com) | Any open model as an API | – | by usage | 2025-11-17 |
| [Together AI](https://www.together.ai) | Open models, fine-tuning | – | per token | – |
| [Ollama](https://ollama.com) | Models on your computer | completely free | cloud Pro $20 | 2026-09-29 |

## For enterprises

The same models are also sold with a cloud contract, regional storage and one invoice: **Amazon Bedrock**, **Google Cloud** (Gemini Enterprise Agent Platform, formerly Vertex AI) and **Microsoft Foundry**. For a small team the provider's own API is simpler. Move to a cloud when a contract requires it, data must stay in a region, or you have cloud credits.

## First call in 5 minutes

```ts
// npm install @anthropic-ai/sdk     key goes to ANTHROPIC_API_KEY, never to browser code
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const message = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: "What is RAG? Explain in 3 sentences." }],
});
for (const block of message.content) if (block.type === "text") console.log(block.text);
```

- [ ] A monthly spending limit is set.
- [ ] You read the provider's data rules. On free plans your text may be used for training.
- [ ] The model name is in one place in the code. → [Model routing](../03-ai-systems/model-routing.md)

- ▶ [Google AI Studio for Beginners](https://www.youtube.com/watch?v=IHOJUJjZbzc) — Google Cloud Tech, 2:34 (EN)
- ▶ [What Is Hugging Face and How To Use It](https://www.youtube.com/watch?v=3kRB2TXewus) — Angel Poon, 8:19 (EN)
- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
