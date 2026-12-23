[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/autoscaling.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/autoscaling.md) · **Русский**

# Автомасштабирование (Autoscaling)

> Автоматическое добавление серверов при росте нагрузки и удаление при спаде.

## Простыми словами

Ресторан зовёт дополнительных официантов в пятницу вечером, но не в понедельник. Гости не ждут, а владелец не платит за простой.

## Как это работает

1. Система следит за сигналом: CPU, запросы в секунду или длина очереди.
2. Сигнал выше цели — запускается новый экземпляр.
3. Нагрузка упала — система ждёт (cooldown) и гасит лишние.
4. Минимум не даёт сайту упасть, максимум бережёт бюджет.

```mermaid
flowchart LR
M[Метрика: длина очереди] --> R{ Выше цели? }
R -->|да| P[+ сервер]
R -->|нет, 5 минут тихо| N[- сервер]
```

## Реальный сценарий

Билетному сайту в обычный день хватает 2 серверов. Когда начинается продажа концерта, трафик за 30 секунд растёт в 20 раз, а новый сервер стартует 2 минуты. Эти 2 минуты сайт стоит. Решение: за 10 минут до продажи вручную поднять 20 серверов, дальше — автоматика.

## Когда это нужно

- **Нужно:** нагрузка сильно меняется за день или бывают акции
- **Пока не нужно:** несколько сотен пользователей в день: один небольшой сервер дешевле и проще.

## Где здесь ошибается ИИ

- Смотрит только на CPU. Сервер, который ждёт ответа LLM, не тратит CPU, но полностью занят.
- Не ставит максимум, и атака или бесконечный цикл создаёт огромный счёт.
- Добавляет серверы, а лимит соединений базы прежний, и база падает.

## Чек-лист

- [ ] Заданы минимум и максимум
- [ ] Сигнал измеряет настоящее узкое место (запросы или очередь)
- [ ] Максимум серверов вписывается в лимит соединений базы
- [ ] Есть оповещение о расходах

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Autoscaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the current scaling signal, missing minimum and maximum, slow start-up and the database connection limit
2. PLAN (wait for my approval): choose the metric (requests or queue length), min, max, cooldown and a monthly spending cap
3. TEST: raise load step by step and record when new instances start serving, then check that the maximum is respected

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Автоматическое масштабирование в кластере Kubernetes®](https://www.youtube.com/watch?v=uNNqNXsVvaQ) — Yandex Cloud, 37:06 (RU)
- ▶ [Kubernetes Autoscaling: HPA vs. VPA vs. Keda vs. CA vs. Karpenter vs. Fargate](https://www.youtube.com/watch?v=hsJ2qtwoWZw) — Anton Putra, 14:38 (EN)

**Связанные темы:** [Горизонтальное масштабирование](horizontal-scaling.md) · [Холодный старт](../10-cost-and-serverless/cold-starts.md) · [Оптимизация расходов](../10-cost-and-serverless/cost-optimization.md) · [Пул соединений](../05-databases-and-data/connection-pooling.md)

---

← [Инвалидация кэша](cache-invalidation.md) · [Трафик и масштабирование](README.md) · [Горизонтальное масштабирование](horizontal-scaling.md) →
