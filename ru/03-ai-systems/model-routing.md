[Azərbaycanca](../../az/03-ai-systems/model-routing.md) · [English](../../en/03-ai-systems/model-routing.md) · **Русский**

# Выбор и маршрутизация моделей (Model routing)

> Подобрать модель под каждую задачу и переключиться, когда одна недоступна.

![Выбор и маршрутизация моделей (Model routing)](../../assets/model-routing.ru.svg)

## Простыми словами

Конверт не везут на грузовике. Курьер, такси и грузовик — для разных дел. А если курьер заболел, есть второй номер.

## Как это работает

1. **Маленькая модель:** классификация, короткие резюме, извлечение полей.
2. **Средняя:** ежедневный код, ответы клиентам.
3. **Самая сильная:** трудные планы, долгая работа агента.
4. Сначала добейтесь результата на сильной, потом с eval спускайтесь к дешёвой.
5. Шлюз (OpenRouter, Cloudflare AI Gateway) даёт много моделей и запасную по одному ключу.

## Реальный сценарий

Приложение зовёт самую сильную модель для всего: 1 400 $ в месяц. 80% вызовов — «этот комментарий спам?». Их переводят на маленькую (0,10 $ вместо 4 $ за миллион входных токенов). Счёт падает до 310 $, результат eval тот же.

## Когда это нужно

- **Нужно:** расходы на ИИ больше 50 $ в месяц или разные задачи
- **Пока не нужно:** одна функция, мало использования: хватит одной модели.

## Где здесь ошибается ИИ

- Пишет старые названия моделей по памяти: дайте список с официальной страницы.
- Не проверяет, что запасная поддерживает те же инструменты и формат.
- Меняет модель посреди чата и теряет кэш промпта.

## Чек-лист

- [ ] Модель для каждой задачи выбрана через eval
- [ ] Запасная проверена
- [ ] Имя модели в одном месте кода

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Model routing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list my AI calls with purpose, model, monthly volume, tokens, cost, waiting time and what a mistake would cost
2. PLAN (wait for my approval): propose the cheapest model that passes the eval for each call, one fallback, and where a gateway helps
3. TEST: run the eval per call on two or three models and show quality, cost per 1,000 calls and p95 time in one table

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое Openrouter и зачем он нужен?](https://www.youtube.com/watch?v=OraBylp6ZWk) — Дмитрий Ченгаев. Веб-разработка, AI., 4:42 (RU)
- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)

**Связанные темы:** [Кэш промпта и цена ИИ](prompt-caching-and-cost.md) · [Evals (проверка ИИ)](evals.md) · [Предохранитель](../01-system-design/02-reliability-and-resilience/circuit-breakers.md) · [API-шлюз](../01-system-design/01-traffic-and-scalability/api-gateways.md)

---

← [Prompt injection](prompt-injection.md) · [ИИ-системы](README.md) · [Кэш промпта и цена ИИ](prompt-caching-and-cost.md) →
