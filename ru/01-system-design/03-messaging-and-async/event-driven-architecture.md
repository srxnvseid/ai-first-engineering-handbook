[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/event-driven-architecture.md) · [English](../../../en/01-system-design/03-messaging-and-async/event-driven-architecture.md) · **Русский**

# Событийная архитектура (Event-driven architecture)

> Сервисы реагируют на события, а не вызывают друг друга напрямую.

## Простыми словами

В оркестре дирижёр показывает каждую ноту. В футболе игроки реагируют на мяч и не ждут команды перед каждым пасом. Событийная система похожа на футбол.

## Как это работает

1. Сервис делает свою работу и объявляет, что произошло: `order.created`.
2. Остальные делают то, что им нужно.
3. Чтобы событие не потерялось, его пишут в таблицу `outbox` в той же транзакции.
4. Данные совпадают везде чуть позже, а не мгновенно.

### Пример кода

```sql
-- Outbox: the order and the event are saved together or not at all
begin;
insert into orders (id, user_id, total) values ($1, $2, $3);
insert into outbox (event_type, payload)
values ('order.created', jsonb_build_object('order_id', $1, 'total', $3));
commit;
-- a small worker reads outbox, publishes the event, then marks the row as sent
```

## Реальный сценарий

На платформе курсов после оплаты нужно открыть курс, отправить чек и начислить долю учителю. В первой версии всё в одной функции, и ошибка чека не даёт открыть курс. С событиями каждый шаг работает и повторяется отдельно.

## Когда это нужно

- **Нужно:** есть отдельные команды или шаги, которые не должны зависеть друг от друга
- **Пока не нужно:** приложение маленькое: поток в одной функции понятнее.

## Где здесь ошибается ИИ

- Пишет в базу, потом публикует и не думает о сбое между ними (нет outbox).
- Превращает в события всё, и никто не может ответить «почему это случилось?»
- Меняет форму события и ломает старых подписчиков.

## Чек-лист

- [ ] Важные события идут через outbox
- [ ] У каждого события есть владелец и версия
- [ ] Путь заказа можно проследить по ID

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Event-driven architecture" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): map which modules call each other, find writes that are followed by a publish outside the transaction, and events with no owner or version
2. PLAN (wait for my approval): choose the few events worth having, their schema, the outbox and how to trace a flow
3. TEST: stop the broker, create an order, start it again and expect the event to arrive once processed

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое СОБЫТИЙНО-ОРИЕНТИРОВАННАЯ АРХИТЕКТУРА за 9 минут](https://www.youtube.com/watch?v=3kHm30RS4CQ) — Listen IT, 9:23 (RU)
- ▶ [What is Event-Driven Architecture (EDA)?](https://www.youtube.com/watch?v=o2HJCGcYwoU) — IBM Technology, 12:10 (EN)

**Связанные темы:** [Pub/Sub (публикация и подписка)](pub-sub.md) · [Паттерн «Сага»](saga-pattern.md) · [Согласованность в конечном счёте](../05-databases-and-data/eventual-consistency.md) · [Распределённая трассировка](../07-observability-and-operations/distributed-tracing.md)

---

← [Pub/Sub (публикация и подписка)](pub-sub.md) · [Сообщения и асинхронность](README.md) · [Распределённые транзакции](distributed-transactions.md) →
