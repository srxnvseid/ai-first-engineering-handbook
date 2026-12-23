[Azərbaycanca](../../az/03-ai-systems/prompt-engineering.md) · [English](../../en/03-ai-systems/prompt-engineering.md) · **Русский**

# Промпт-инжиниринг (Prompt engineering)

> Ясно сказать модели, что вам нужно, на каких фактах и в каком виде.

## Простыми словами

Новому сотруднику не говорят «занимайся клиентами». Ему показывают цель, правила, два хороших примера и куда писать. Промпт — инструкция на первый рабочий день.

## Как это работает

1. **Цель:** для чего результат?
2. **Факты:** то, чего модель не знает.
3. **Правила:** мало, конкретно, с причиной.
4. **Примеры:** 2–3 хороших ответа сильнее длинных объяснений.
5. **Формат:** длина, язык, поля.
6. Затем проверяйте на реальных примерах и меняйте по одной вещи.

### Пример кода

```text
ROLE      You answer customers of an online shoe shop.
GOAL      Decide if the message is about delivery, size, refund or other, then draft a reply.
CONTEXT   Refunds are possible for 14 days. Delivery in Baku takes 1 day, regions 2-4 days.
RULES     Use only the facts above. If something is missing, ask one question.
          Never promise a discount.
EXAMPLE   "Where is my order 5512?" -> delivery -> "Your order left today and arrives tomorrow."
FORMAT    category on line 1, reply in the customer's language, at most 60 words.
MESSAGE   """{{customer_message}}"""
```

## Реальный сценарий

Промпт «напиши описание товара» каждый раз даёт разный рекламный текст. Добавляют цель (покупатель уверен в размере), 3 факта, 1 пример и «до 60 слов». Описания 200 товаров готовы за вечер почти без правок.

## Когда это нужно

- **Нужно:** одну работу делают снова и снова
- **Пока не нужно:** разовый вопрос: спросите обычными словами.

## Где здесь ошибается ИИ

- Набивает промпт заглавными «ВСЕГДА» и «НИКОГДА»: новым моделям это часто вредит.
- Пример противоречит правилу, и модель копирует пример.
- Смешивает текст пользователя с инструкцией.

## Чек-лист

- [ ] Промпт лежит в файле и имеет версию
- [ ] Проверен минимум на 20 реальных примерах
- [ ] Текст пользователя явно отмечен

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Prompt engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the prompts in my project and mark missing goals, vague words, contradicting rules, examples that do not match the rules and user text mixed with instructions
2. PLAN (wait for my approval): rewrite the weakest one with goal, facts, rules, two or three examples and a format
3. TEST: run old and new versions on 20 real inputs, including five hard ones, and show the results side by side

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [16 методов Промпт Инжиниринга с нуля до PRO](https://www.youtube.com/watch?v=38AKndMnwYE) — Cg_Stas | Нейросети с Головой, 20:39 (RU)
- ▶ [Google's 9 Hour AI Prompt Engineering Course In 20 Minutes](https://www.youtube.com/watch?v=p09yRj47kNM) — Tina Huang, 20:17 (EN)

**Связанные темы:** [Инженерия контекста](context-engineering.md) · [Структурированный ответ](structured-output.md) · [Evals (проверка ИИ)](evals.md)

---

← [Токены и контекст](tokens-and-context.md) · [ИИ-системы](README.md) · [Инженерия контекста](context-engineering.md) →
