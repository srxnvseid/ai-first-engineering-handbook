[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/distributed-tracing.md) · [English](../../../en/01-system-design/07-observability-and-operations/distributed-tracing.md) · **Русский**

# Распределённая трассировка (Distributed tracing)

> Видеть путь одного запроса через все сервисы и время каждого шага.

## Простыми словами

Трек-номер посылки: со склада в 10:00, таможня 12:30, курьер 15:00. Сразу видно, где задержка.

## Как это работает

1. Запросу даётся номер трассы (trace ID).
2. Каждый шаг — span: начало, длительность, результат.
3. Номер передаётся следующему сервису в заголовке.
4. Стандарт — OpenTelemetry; показывают Sentry, Grafana, Axiom, Langfuse.

```mermaid
flowchart LR
R[Запрос: 2300 мс] --> A[Auth: 40 ms] --> D[Database: 80 ms] --> L[LLM: 2100 ms] --> S[Сохранение: 60 мс]
```

## Реальный сценарий

ИИ-помощник иногда отвечает 14 секунд. В логах всё нормально. Трасса показывает: модель — 3 секунды, но один и тот же поиск по документам шёл 5 раз подряд по 2 секунды. Параллельно — всего 5 секунд.

## Когда это нужно

- **Нужно:** запрос проходит больше 3 шагов, сервисов или вызовов модели
- **Пока не нужно:** одно приложение и одна база: хватит структурированных логов.

## Где здесь ошибается ИИ

- Не передаёт номер через очередь, и цепочка рвётся.
- Хранит всё, и счёт взлетает.
- Пишет в span текст пользователя и ключи.

## Чек-лист

- [ ] По одному номеру виден весь путь
- [ ] Трассы с ошибками хранятся всегда
- [ ] Личные данные не пишутся

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Distributed tracing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check which services pass a trace ID, where the chain breaks (queues, webhooks, model calls) and the sampling rules
2. PLAN (wait for my approval): propose OpenTelemetry set-up, span names, useful fields and sampling that always keeps errors
3. TEST: make one slow request across all parts and find the slow step from the trace alone

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Распределенная трассировка сервисов с OpenTelemetry](https://www.youtube.com/watch?v=TaNFmJIjmTo) — FunBox Team, 11:08 (RU)
- ▶ [OpenTelemetry: Simplifying Hybrid Cloud Monitoring](https://www.youtube.com/watch?v=hLvwoow3XTk) — IBM Technology, 5:40 (EN)

**Связанные темы:** [Логирование](logging.md) · [Наблюдаемость](observability.md) · [Задержка](../09-networking-and-protocols/latency.md) · [Наблюдение за ИИ](../../03-ai-systems/llm-observability.md)

---

← [Логирование](logging.md) · [Наблюдаемость и эксплуатация](README.md) · [Метрики](metrics.md) →
