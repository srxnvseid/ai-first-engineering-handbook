[Azərbaycanca](../../az/03-ai-systems/tokens-and-context.md) · [English](../../en/03-ai-systems/tokens-and-context.md) · **Русский**

# Токены и контекст (Tokens and context)

> Единица, которой модель читает текст (токен), и объём, который она видит за раз (контекст).

![Токены и контекст (Tokens and context)](../../assets/context-window.ru.svg)

## Простыми словами

Модель — эксперт на собеседовании с небольшим столом. Он видит только бумаги на столе. Стол может быть большим, но если он завален хламом, важный лист трудно найти.

## Как это работает

1. Текст режется на части: в английском 1 токен — около 4 букв. Тот же текст на азербайджанском или русском обычно занимает больше токенов.
2. В каждом запросе **всё отправляется заново:** инструкция, история, документы.
3. Вход и выход оплачиваются отдельно, выход примерно в 5 раз дороже.
4. Когда контекст заполнен, старое отбрасывают или сжимают.

### Пример кода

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

## Реальный сценарий

Чат-бот шлёт всю историю с каждым сообщением. К 40-му сообщению запрос — 60 000 токенов. Цена диалога растёт с 0,02 $ до 1,5 $, а ответы хуже. Последние 10 сообщений и краткое резюме исправляют и то и другое.

## Когда это нужно

- **Нужно:** каждый проект, который шлёт текст модели
- **Пока не нужно:** вы пользуетесь только окном чата: хватит общей идеи.

## Где здесь ошибается ИИ

- Называет число токенов «примерно» или считает счётчиком другой модели.
- Кладёт в контекст весь файл или репозиторий: «чем больше, тем лучше».
- Думает, что модель помнит прошлые чаты.

## Чек-лист

- [ ] Известно число токенов главного запроса
- [ ] У истории есть предел
- [ ] Из длинного документа отправляется только нужная часть

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Tokens and context" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure for my five most used AI calls how many tokens go to instructions, history, documents, tool results and the answer
2. PLAN (wait for my approval): propose what to drop, shorten or load only when needed, and set a limit per call
3. TEST: run the same 20 real inputs before and after and compare quality, tokens and cost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое токен и почему AI берёт за Это деньги. LLM простыми словами](https://www.youtube.com/watch?v=ilBsdgcRC1I) — Bohomolov Lab, 26:00 (RU)
- ▶ [What is a Context Window? Unlocking LLM Secrets](https://www.youtube.com/watch?v=-QVoIxEpFkM) — IBM Technology, 11:31 (EN)

**Связанные темы:** [Инженерия контекста](context-engineering.md) · [Кэш промпта и цена ИИ](prompt-caching-and-cost.md) · [Выбор и маршрутизация моделей](model-routing.md)

---

[ИИ-системы](README.md) · [Промпт-инжиниринг](prompt-engineering.md) →
