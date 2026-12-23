[Azərbaycanca](../../az/03-ai-systems/prompt-caching-and-cost.md) · [English](../../en/03-ai-systems/prompt-caching-and-cost.md) · **Русский**

# Кэш промпта и цена ИИ (Prompt caching and AI cost)

> Не платить полную цену за повторяющийся промпт и держать счёт за ИИ под контролем.

## Простыми словами

Учитель не читает книгу в 300 страниц с начала на каждом уроке. Книга открыта, читают только новый вопрос. Изменили первую страницу — придётся открывать всё заново.

## Как это работает

1. Если **начало** промпта одинаково между запросами, провайдер его запоминает.
2. Токены из кэша во много раз дешевле обычного входа (у Claude обычно в 10 раз и более). Первая запись чуть дороже.
3. Изменилась одна буква — всё после неё выпадает из кэша.
4. Другие средства: batch для работы, которая может подождать (−50%), короткий ответ, модель меньше.

### Пример кода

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

## Реальный сценарий

У бота поддержки инструкция на 9 000 токенов и 4 000 вопросов в день. Инструкция начинается с «Сейчас 14:03», и кэш никогда не работает. Дату переносят вниз. Входная цена инструкции падает со 144 $ в день примерно до 10 $.

## Когда это нужно

- **Нужно:** одну длинную инструкцию или документ шлют снова и снова
- **Пока не нужно:** короткие, каждый раз разные промпты.

## Где здесь ошибается ИИ

- Ставит дату, имя или случайное число в начало промпта.
- Меняет порядок инструментов в каждом запросе.
- Не проверяет в `usage`, что кэш работает.

## Чек-лист

- [ ] Постоянная часть всегда первая
- [ ] Доля чтения из кэша измеряется
- [ ] Известна цена одного пользователя и одной задачи

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Prompt caching and AI cost" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take one week of AI calls and split the cost into fresh input, cached input, output and retries per feature
2. PLAN (wait for my approval): order the savings: stable text first for caching, shorter history, smaller model where the eval allows, batch for work nobody waits for, output limits
3. TEST: apply the first one and compare cost per completed task, cache share and quality for the same traffic

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Связанные темы:** [Выбор и маршрутизация моделей](model-routing.md) · [Токены и контекст](tokens-and-context.md) · [Оптимизация расходов](../01-system-design/10-cost-and-serverless/cost-optimization.md) · [Кэширование](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Выбор и маршрутизация моделей](model-routing.md) · [ИИ-системы](README.md) · [Потоковый ответ](streaming-ux.md) →
