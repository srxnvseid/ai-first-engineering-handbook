[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/pub-sub.md) · [English](../../../en/01-system-design/03-messaging-and-async/pub-sub.md) · **Русский**

# Pub/Sub (публикация и подписка)

> Объявить событие один раз, чтобы его услышали все, кому интересно.

## Простыми словами

Как радио: ведущий говорит один раз и не знает, сколько людей слушает. Новый слушатель просто включает приёмник, ведущий ничего не меняет.

## Как это работает

1. Издатель отправляет сообщение в тему (topic).
2. Каждый подписчик получает свою копию. В очереди сообщение получает только один воркер.
3. Новый подписчик не требует менять код издателя.
4. Redis Pub/Sub не хранит сообщения: кто не подключён, тот пропустил. Google Pub/Sub, Kafka и Redis Streams хранят.

```mermaid
flowchart LR
O[Заказ создан] --> T((Topic))
T --> E[Email]
T --> S[Склад]
T --> A[Аналитика]
```

## Реальный сценарий

При создании заказа код по очереди вызывает почту, склад и аналитику. Зависла аналитика — завис и заказ. С Pub/Sub заказ только сообщает «заказ создан», остальные слушают. Аналитика лежит, а продажи идут.

## Когда это нужно

- **Нужно:** на одно событие реагируют несколько сервисов
- **Пока не нужно:** реагирует одно место: обычный вызов функции понятнее.

## Где здесь ошибается ИИ

- Шлёт важные сообщения через Redis Pub/Sub и не думает о потерянных.
- Публикует команды («отправь письмо») вместо фактов («заказ создан»).
- Рассчитывает на порядок подписчиков.

## Чек-лист

- [ ] Известно, какие сообщения можно потерять
- [ ] Имя события описывает факт
- [ ] Ошибка одного подписчика не мешает другим

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Pub/Sub" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list events that several parts of the system react to and where they are called directly today
2. PLAN (wait for my approval): choose topics, the event shape, and which subscribers may miss a message
3. TEST: stop one subscriber, publish events, start it again and check whether it catches up as intended

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is the Publisher Subscriber Model?](https://www.youtube.com/watch?v=FMhbR_kQeHw) — Gaurav Sen, 11:25 (EN)

**Связанные темы:** [Очереди сообщений](message-queues.md) · [Событийная архитектура](event-driven-architecture.md) · [WebSocket](websockets.md)

---

← [Очереди сообщений](message-queues.md) · [Сообщения и асинхронность](README.md) · [Событийная архитектура](event-driven-architecture.md) →
