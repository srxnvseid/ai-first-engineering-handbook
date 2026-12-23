[Azərbaycanca](../../az/03-ai-systems/llm-observability.md) · [English](../../en/03-ai-systems/llm-observability.md) · **Русский**

# Наблюдение за ИИ (LLM observability)

> Видеть, что отправлено в каждом вызове ИИ, что вернулось и сколько это стоило.

## Простыми словами

Чёрный ящик самолёта. Пока полёт нормальный, в него не смотрят. Случилась проблема — он показывает каждый шаг по секундам.

## Как это работает

1. Каждый запрос становится трейсом: поиск, промпт, модель, инструменты.
2. На каждом шаге пишут токены, цену и время.
3. Отзыв пользователя (нравится / нет) привязан к трейсу.
4. Плохие примеры идут в набор eval. Это дают Langfuse, PostHog, Sentry.

```mermaid
flowchart LR
R[Запрос] --> T[Trace: промпт, модель, инструменты, токены, цена, время]
T --> D[Панель и оповещения]
T --> E[Плохие примеры → eval]
```

## Реальный сценарий

Пользователь пишет: «бот назвал неверную цену». Без трейса это не повторить. Трейс показывает: поиск нашёл прайс 2024 года. Проблема не в модели, а в старом файле, который не удалили. Исправление — 5 минут.

## Когда это нужно

- **Нужно:** ИИ-функцией пользуются реальные люди
- **Пока не нужно:** её проверяете только вы.

## Где здесь ошибается ИИ

- Пишет в лог только ответ, без найденных документов и результатов инструментов.
- Отправляет личные данные третьей стороне без маскировки.
- Смотрит на среднюю цену и не видит, что один человек тратит 60%.

## Чек-лист

- [ ] Можно найти причину любого ответа
- [ ] Есть оповещение о дневных расходах
- [ ] Личные данные маскируются

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "LLM observability" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check what is recorded for each AI call and whether I can answer "why did it say that?" for one chosen user answer
2. PLAN (wait for my approval): propose one trace per request with prompt version, model, tool steps, tokens, cost, time and user feedback, plus personal data masking and spending alerts
3. TEST: pick three bad answers from last week and show that each can be explained from the trace alone

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management](https://www.youtube.com/watch?v=2E8iTvGo9Hs) — Langfuse, 10:10 (EN)

**Связанные темы:** [Evals (проверка ИИ)](evals.md) · [Распределённая трассировка](../01-system-design/07-observability-and-operations/distributed-tracing.md) · [Логирование](../01-system-design/07-observability-and-operations/logging.md) · [Кэш промпта и цена ИИ](prompt-caching-and-cost.md)

---

← [Локальные модели](local-models.md) · [ИИ-системы](README.md)
