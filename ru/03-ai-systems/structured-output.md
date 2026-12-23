[Azərbaycanca](../../az/03-ai-systems/structured-output.md) · [English](../../en/03-ai-systems/structured-output.md) · **Русский**

# Структурированный ответ (Structured output)

> Модель отвечает не свободным текстом, а фиксированными полями, понятными программе.

## Простыми словами

Клиента не просят «напишите о себе», ему дают анкету: имя, телефон, дата. Анкету компьютер прочитает, сочинение — нет.

## Как это работает

1. Вы описываете поля схемой (Zod, JSON Schema).
2. API заставляет модель отвечать только в этой форме.
3. Код получает проверенный объект.
4. Форма верна, а **смысл** может быть неверным: количество больше 0, дата не в прошлом? Это проверяет ваш код.

### Пример кода

```ts
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const Order = z.object({
  customer: z.string(),
  items: z.array(z.object({ name: z.string(), quantity: z.number().int() })),
  delivery_date: z.string().nullable(),   // null is better than an invented date
});

const client = new Anthropic();
const res = await client.messages.parse({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: `Extract the order:\n${message}` }],
  output_config: { format: zodOutputFormat(Order) },
});
if (res.stop_reason !== "end_turn" || !res.parsed_output) throw new Error(`No usable output: ${res.stop_reason}`);
const order = res.parsed_output;          // typed; now check business rules yourself
```

## Реальный сценарий

Сообщение в WhatsApp «2 белые рубашки, к пятнице» превращается в заказ. Старый код резал текст регулярками и ломался на 3 из 10. Со схемой 97 из 100 проходят верно, а 3 с пометкой «нет даты» идут оператору.

## Когда это нужно

- **Нужно:** результат попадает в код, базу или форму
- **Пока не нужно:** текст для чтения человеком.

## Где здесь ошибается ИИ

- Пишет в промпте «верни только JSON» вместо схемы в API.
- Делает все поля обязательными, и модель выдумывает дату.
- Считает верным всё, что прошло схему.

## Чек-лист

- [ ] Схема лежит в одном месте кода
- [ ] Для неизвестного есть `null`
- [ ] Описано, что делать с обрезанным ответом

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Structured output" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find places where AI text is cut with regex, split or JSON.parse, or used with no check
2. PLAN (wait for my approval): propose a schema for each, how "unknown" is written, what happens on refusal or cut-off output and which business rules code must check
3. TEST: run 20 real inputs including empty, very long and misleading ones and count valid, correct and wrongly confident results

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [16 методов Промпт Инжиниринга с нуля до PRO](https://www.youtube.com/watch?v=38AKndMnwYE) — Cg_Stas | Нейросети с Головой, 20:39 (RU)
- ▶ [OpenAI Structured Output - All You Need to Know](https://www.youtube.com/watch?v=fuMKrKlaku4) — Dave Ebbelaar, 24:46 (EN)

**Связанные темы:** [Вызов инструментов](tool-calling.md) · [Промпт-инжиниринг](prompt-engineering.md) · [Evals (проверка ИИ)](evals.md)

---

← [Инженерия контекста](context-engineering.md) · [ИИ-системы](README.md) · [Эмбеддинги](embeddings.md) →
