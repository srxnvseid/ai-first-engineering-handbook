**Azərbaycanca** · [English](../../en/04-services/ai-platforms.md) · [Русский](../../ru/04-services/ai-platforms.md)

# AI platformaları

> Modeli kimdən almaq, neçəyə və necə başlamaq.

## Model qiymətləri

1 milyon token üçün dollar (giriş / çıxış). 23 dekabr 2026.

| Səviyyə | Anthropic | OpenAI | Google |
| --- | --- | --- | --- |
| Ən güclü | Claude Fable 5.2: 8 / 40 | gpt-6.3-astra: 8 / 40 | Gemini 4 Carbon: 4 / 20 |
| Güclü | Claude Opus 5.6: 4 / 20 | gpt-6.2-sol: 2 / 10 | Gemini 4 Neon: 3 / 15 |
| Gündəlik | Claude Sonnet 5.6: 2 / 10 | gpt-6.1-terra: 1 / 5 | Gemini 4 Hydrogen: 1.5 / 7.5 |
| Ucuz və sürətli | Claude Haiku 5.5: 0.10 / 0.50 ¹ | gpt-6-luna: 0.10 / 0.50 | Gemini 3.8 Flash: 0.75 / 3.75 ² |

¹ 100 000 tokenə qədər promptlar üçün. ² Tanışlıq qiyməti 31 dekabr 2026-da bitir, sonra 1,5 / 7,5. Modellər tez dəyişir: siyahını həmişə rəsmi səhifədən götürün. [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [OpenAI](https://platform.openai.com/docs/pricing) · [Google](https://ai.google.dev/gemini-api/docs/pricing)

## Platformalar

| Platforma | Nədir | Pulsuz | Ödənişli | SDK |
| --- | --- | --- | --- | --- |
| [Claude](https://platform.claude.com) | Kod və agent işində güclü | API üçün pulsuz plan yoxdur, ən azı $5 | Çat: Pro $20 (illik $17), Max $100 | 2026-12-22 |
| [OpenAI](https://platform.openai.com) | GPT modelləri, Codex | ChatGPT Free | Business $20/nəfər (illik) | 2026-12-23 |
| [Google AI Studio](https://aistudio.google.com) | Gemini-ni sınamaq və API açarı | Flash modelləri üçün var | istifadəyə görə | 2026-12-18 |
| [OpenRouter](openrouter.md) | Bir açarla yüzlərlə model | 25+ pulsuz model, gündə 50 sorğu | kreditə 5,5% haqq | 2026-12-23 |
| [Hugging Face](huggingface-space.md) | Açıq modellər, verilənlər, demolar | Hub pulsuzdur | PRO $9 | 2026-12-14 |
| [Groq](https://groq.com) | Açıq modellər, çox sürətli | limitlə var | tokenə görə | 2026-08-26 |
| [fal](https://fal.ai) | Şəkil, video, səs modelləri | – | istifadəyə görə | 2026-11-14 |
| [Replicate](https://replicate.com) | İstənilən açıq model API kimi | – | istifadəyə görə | 2025-11-17 |
| [Together AI](https://www.together.ai) | Açıq modellər, öyrətmə | – | tokenə görə | – |
| [Ollama](https://ollama.com) | Öz kompüterinizdə model | tam pulsuz | bulud Pro $20 | 2026-09-29 |

## Böyük şirkətlər üçün

Eyni modellər bulud müqaviləsi, regional saxlama və ümumi faktura ilə də verilir: **Amazon Bedrock**, **Google Cloud** (Gemini Enterprise Agent Platform, əvvəlki Vertex AI) və **Microsoft Foundry**. Kiçik komandaya birbaşa təminatçı daha sadədir. Buluda bu hallarda keçin: müqavilə tələbi, məlumatın müəyyən regionda qalması və ya mövcud bulud krediti.

## 5 dəqiqəyə ilk çağırış

```ts
// npm install @anthropic-ai/sdk     key goes to ANTHROPIC_API_KEY, never to browser code
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const message = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: "RAG nədir? 3 cümlə ilə izah et." }],
});
for (const block of message.content) if (block.type === "text") console.log(block.text);
```

- [ ] Hesabda aylıq xərc limiti qoyulub.
- [ ] Məxfi məlumat üçün təminatçının saxlama qaydaları oxunub. Pulsuz planlarda mətniniz öyrətmə üçün istifadə oluna bilər.
- [ ] Model adı kodda bir yerdədir. → [Model seçimi](../03-ai-systems/model-routing.md)

- ▶ [Google AI Studio for Beginners](https://www.youtube.com/watch?v=IHOJUJjZbzc) — Google Cloud Tech, 2:34 (EN)
- ▶ [What Is Hugging Face and How To Use It](https://www.youtube.com/watch?v=3kRB2TXewus) — Angel Poon, 8:19 (EN)
- ▶ [Все что нужно знать о работе с Hugging Face за 10 минут!](https://www.youtube.com/watch?v=4B_foZbWh2c) — Uproger / Machine Learning / Ai, 11:28 (RU)
- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)
- ▶ [Что такое Openrouter и зачем он нужен?](https://www.youtube.com/watch?v=OraBylp6ZWk) — Дмитрий Ченгаев. Веб-разработка, AI., 4:42 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
