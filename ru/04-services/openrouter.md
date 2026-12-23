[Azərbaycanca](../../az/04-services/openrouter.md) · [English](../../en/04-services/openrouter.md) · **Русский**

# Начало работы с OpenRouter

> Модели разных компаний с одним аккаунтом и ключом и переключение, если одна недоступна.

## Шаги

1. [openrouter.ai](https://openrouter.ai) → создайте аккаунт.
2. **Keys → Create key** → поставьте **лимит кредитов** (например, $5).
3. Попробуйте бесплатные модели: имя заканчивается на `:free`. 50 запросов в день.
4. Скопируйте имя модели из [списка](https://openrouter.ai/models).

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

## Когда подходит

| Подходит | Не подходит |
| --- | --- |
| Сравнение моделей | Много запросов к одной модели: напрямую на 5,5% дешевле |
| Запасная модель | Новейшие особые функции провайдера |
| Дешёвые модели для агентов-программистов | Очень закрытые данные: появляется ещё один посредник |

- [ ] Проверена настройка использования данных для обучения.
- [ ] Запасная модель поддерживает те же инструменты и формат.

- ▶ [Что такое Openrouter и зачем он нужен?](https://www.youtube.com/watch?v=OraBylp6ZWk) — Дмитрий Ченгаев. Веб-разработка, AI., 4:42 (RU)
- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
