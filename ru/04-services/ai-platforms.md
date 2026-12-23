[Azərbaycanca](../../az/04-services/ai-platforms.md) · [English](../../en/04-services/ai-platforms.md) · **Русский**

# ИИ-платформы

> У кого брать модель, сколько это стоит и как начать.

## Цены моделей

Доллары за 1 миллион токенов (вход / выход). 23 декабря 2026.

| Уровень | Anthropic | OpenAI | Google |
| --- | --- | --- | --- |
| Самые сильные | Claude Fable 5.2: 8 / 40 | gpt-6.3-astra: 8 / 40 | Gemini 4 Carbon: 4 / 20 |
| Сильные | Claude Opus 5.6: 4 / 20 | gpt-6.2-sol: 2 / 10 | Gemini 4 Neon: 3 / 15 |
| На каждый день | Claude Sonnet 5.6: 2 / 10 | gpt-6.1-terra: 1 / 5 | Gemini 4 Hydrogen: 1.5 / 7.5 |
| Дёшево и быстро | Claude Haiku 5.5: 0.10 / 0.50 ¹ | gpt-6-luna: 0.10 / 0.50 | Gemini 3.8 Flash: 0.75 / 3.75 ² |

¹ Для промптов до 100 000 токенов. ² Вводная цена действует до 31 декабря 2026, затем 1,5 / 7,5. Модели быстро меняются: берите список с официальной страницы. [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [OpenAI](https://platform.openai.com/docs/pricing) · [Google](https://ai.google.dev/gemini-api/docs/pricing)

## Платформы

| Платформа | Что это | Бесплатно | Платно | SDK |
| --- | --- | --- | --- | --- |
| [Claude](https://platform.claude.com) | Силён в коде и агентах | Бесплатного API нет, от $5 | Чат: Pro $20 ($17 за год), Max $100 | 2026-12-22 |
| [OpenAI](https://platform.openai.com) | Модели GPT, Codex | ChatGPT Free | Business $20/чел. (за год) | 2026-12-23 |
| [Google AI Studio](https://aistudio.google.com) | Попробовать Gemini и взять ключ | Есть для моделей Flash | по факту | 2026-12-18 |
| [OpenRouter](openrouter.md) | Сотни моделей по одному ключу | 25+ бесплатных моделей, 50 запросов в день | комиссия 5,5% с пополнения | 2026-12-23 |
| [Hugging Face](huggingface-space.md) | Открытые модели, данные, демо | Hub бесплатен | PRO $9 | 2026-12-14 |
| [Groq](https://groq.com) | Открытые модели, очень быстро | есть с лимитами | за токены | 2026-08-26 |
| [fal](https://fal.ai) | Модели картинок, видео, звука | – | по факту | 2026-11-14 |
| [Replicate](https://replicate.com) | Любая открытая модель как API | – | по факту | 2025-11-17 |
| [Together AI](https://www.together.ai) | Открытые модели, дообучение | – | за токены | – |
| [Ollama](https://ollama.com) | Модели на вашем компьютере | полностью бесплатно | облако Pro $20 | 2026-09-29 |

## Для крупных компаний

Те же модели продаются с облачным договором, хранением в регионе и единым счётом: **Amazon Bedrock**, **Google Cloud** (Gemini Enterprise Agent Platform, ранее Vertex AI) и **Microsoft Foundry**. Небольшой команде проще API самого провайдера. В облако переходите, если этого требует договор, данные должны остаться в регионе или есть облачные кредиты.

## Первый вызов за 5 минут

```ts
// npm install @anthropic-ai/sdk     key goes to ANTHROPIC_API_KEY, never to browser code
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const message = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: "Что такое RAG? Объясни в 3 предложениях." }],
});
for (const block of message.content) if (block.type === "text") console.log(block.text);
```

- [ ] Установлен месячный предел расходов.
- [ ] Вы прочитали правила хранения данных. На бесплатных планах ваш текст могут использовать для обучения.
- [ ] Имя модели в одном месте кода. → [Выбор моделей](../03-ai-systems/model-routing.md)

- ▶ [Google AI Studio for Beginners](https://www.youtube.com/watch?v=IHOJUJjZbzc) — Google Cloud Tech, 2:34 (EN)
- ▶ [Все что нужно знать о работе с Hugging Face за 10 минут!](https://www.youtube.com/watch?v=4B_foZbWh2c) — Uproger / Machine Learning / Ai, 11:28 (RU)
- ▶ [What Is Hugging Face and How To Use It](https://www.youtube.com/watch?v=3kRB2TXewus) — Angel Poon, 8:19 (EN)
- ▶ [Что такое Openrouter и зачем он нужен?](https://www.youtube.com/watch?v=OraBylp6ZWk) — Дмитрий Ченгаев. Веб-разработка, AI., 4:42 (RU)
- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
