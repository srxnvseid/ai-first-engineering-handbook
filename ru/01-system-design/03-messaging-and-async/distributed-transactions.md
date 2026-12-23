[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/distributed-transactions.md) · [English](../../../en/01-system-design/03-messaging-and-async/distributed-transactions.md) · **Русский**

# Распределённые транзакции (Distributed transactions)

> Изменение в нескольких системах либо происходит везде, либо нигде.

## Простыми словами

При покупке квартиры деньги и ключ должны перейти одновременно. Заплатить и не получить ключ — катастрофа. С нотариусом в одной комнате просто (одна база). В двух городах трудно (две системы).

## Как это работает

1. Внутри одной базы это делает `BEGIN … COMMIT`.
2. Между двумя системами, например базой и сервисом оплаты, общего `COMMIT` нет.
3. Двухфазный коммит (2PC) существует, но он медленный, и при сбое одной стороны ждут все.
4. На практике берут outbox и сагу.

## Реальный сценарий

Сайт бронирования помечает номер «занят», потом списывает деньги. Платёж отклонён, а номер остаётся занятым и 3 дня пустует. Решение: номер 15 минут «в ожидании» и сам освобождается без подтверждения оплаты.

## Когда это нужно

- **Нужно:** действие меняет две системы: деньги, остатки, брони
- **Пока не нужно:** всё в одной базе Postgres: хватит обычной транзакции.

## Где здесь ошибается ИИ

- Вызывает внешний API внутри транзакции и держит блокировку секундами.
- Не описывает, что делать, если второй шаг не удался.
- Не ставит под вопрос деление на микросервисы, которое создало проблему.

## Чек-лист

- [ ] Записано, что будет при сбое каждого шага
- [ ] Внутри транзакции нет внешних вызовов
- [ ] Есть задача, которая чистит зависшие записи

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Distributed transactions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find operations that change two systems (database + payment, database + storage, two services) and what remains if the second step fails
2. PLAN (wait for my approval): choose for each: keep it in one database, outbox, or saga with undo steps
3. TEST: fail the second step on purpose and check that the final state is correct or repaired automatically

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [О распределённых транзакциях / Владимир Комаров (СберТех)](https://www.youtube.com/watch?v=EqOUdxZAtmk) — HighLoad Channel, 51:08 (RU)
- ▶ [Distributed Transactions are Hard (How Two-Phase Commit works)](https://www.youtube.com/watch?v=eltn4x788UM) — Hussein Nasser, 16:24 (EN)

**Связанные темы:** [Паттерн «Сага»](saga-pattern.md) · [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Согласованность в конечном счёте](../05-databases-and-data/eventual-consistency.md) · [Событийная архитектура](event-driven-architecture.md)

---

← [Событийная архитектура](event-driven-architecture.md) · [Сообщения и асинхронность](README.md) · [Паттерн «Сага»](saga-pattern.md) →
