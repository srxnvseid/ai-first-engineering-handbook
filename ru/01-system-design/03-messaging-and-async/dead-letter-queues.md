[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/dead-letter-queues.md) · [English](../../../en/01-system-design/03-messaging-and-async/dead-letter-queues.md) · **Русский**

# Очередь недоставленных сообщений (Dead letter queues)

> Отдельное место для сообщений, которые не удалось обработать после нескольких попыток.

## Простыми словами

Почта не выбрасывает письмо с неразборчивым адресом и не останавливает всю работу. Она кладёт его в особый ящик, и кто-то потом смотрит. DLQ — это тот ящик.

## Как это работает

1. После 3–5 неудач сообщение переходит в DLQ.
2. Рядом хранится причина: текст ошибки, время, число попыток.
3. Основная очередь продолжает работать.
4. После исправления ошибки сообщения отправляют снова (replay).

## Реальный сценарий

Интеграция с CRM передаёт 5 000 клиентов в день. В одном имени неожиданный символ, и воркер падает. Без DLQ встаёт вся очередь или сообщение тихо пропадает. С DLQ 4 999 проходят, а одно ждёт вас с причиной.

## Когда это нужно

- **Нужно:** в каждой очереди
- **Пока не нужно:** потеря сообщения не важна, например позиция курсора.

## Где здесь ошибается ИИ

- Создаёт DLQ и никому не сообщает: там месяцами лежат тысячи заказов.
- Не сохраняет причину.
- Отправляет всё заново, не исправив ошибку.

## Чек-лист

- [ ] О первом сообщении в DLQ приходит оповещение
- [ ] У каждого сообщения записана причина
- [ ] Есть готовая команда для повтора

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Dead letter queues" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find consumers that retry forever or silently drop failed messages
2. PLAN (wait for my approval): choose the attempt limit, what is stored with a failed message, the alert and the replay tool
3. TEST: send one broken and ten valid messages, expect ten processed and one in the DLQ, then fix the bug and replay it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Failure Handling Using a Lambda DLQ (Dead Letter Queue)](https://www.youtube.com/watch?v=nqQh2KmHiLY) — Be A Better Dev, 8:14 (EN)

**Связанные темы:** [Очереди сообщений](message-queues.md) · [Повторные попытки](../02-reliability-and-resilience/retries.md) · [Оповещения](../07-observability-and-operations/alerting.md)

---

← [Паттерн «Сага»](saga-pattern.md) · [Сообщения и асинхронность](README.md) · [Вебхуки](webhooks.md) →
