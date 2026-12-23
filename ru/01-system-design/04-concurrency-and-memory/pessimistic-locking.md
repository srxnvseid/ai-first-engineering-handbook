[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/pessimistic-locking.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/pessimistic-locking.md) · **Русский**

# Пессимистичная блокировка (Pessimistic locking)

> Заблокировать строку до изменения, чтобы остальные ждали.

## Простыми словами

Как примерочная: вы вошли и закрыли дверь, другие ждут снаружи. Просто и надёжно, но если сидеть долго, соберётся очередь.

## Как это работает

1. Транзакция держит строку через `SELECT … FOR UPDATE`.
2. Остальные, кому нужна та же строка, ждут.
3. `COMMIT` или `ROLLBACK` снимает блокировку.
4. `lock_timeout` не даёт ждать вечно, а `SKIP LOCKED` — мешать друг другу в очереди.

### Пример кода

```sql
begin;
set local lock_timeout = '2s';
select * from seats where id = $1 for update;       -- others wait here
update seats set status = 'held', held_by = $2, held_until = now() + interval '10 minutes'
where id = $1 and status = 'free';
commit;

-- Many workers, one job table: skip rows somebody already took
select id from jobs where status = 'new'
order by id limit 10 for update skip locked;
```

## Реальный сценарий

На одно место на концерте одновременно нажали 200 человек. При оптимистичном подходе 199 заполнят форму и в конце получат отказ. С блокировкой место сразу держится за одним на 10 минут, остальные выбирают другое.

## Когда это нужно

- **Нужно:** столкновения часты, а ошибка дорога
- **Пока не нужно:** обычные формы: оптимистичная блокировка.

## Где здесь ошибается ИИ

- Держит блокировку, пока пользователь платит. Соединение с базой занято минутами.
- Пишет `FOR UPDATE` вне транзакции: блокировка сразу снимается.
- Блокирует всю таблицу.

## Чек-лист

- [ ] Блокировка длится миллисекунды
- [ ] Задан `lock_timeout`
- [ ] Долгая бронь — это столбец `held_until`, а не блокировка

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Pessimistic locking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find FOR UPDATE and explicit locks, how long they are held and what waits behind them
2. PLAN (wait for my approval): choose which rows to lock, lock_timeout, transaction length and SKIP LOCKED for job tables
3. TEST: let 100 buyers request one seat and expect one winner, quick refusals and no pool exhaustion

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [DEV2-16. 05. Блокировки](https://www.youtube.com/watch?v=9tNFRHusWZU) — Postgres Professional, 55:36 (RU)
- ▶ [Django - select_for_update() function / Locking Database Rows](https://www.youtube.com/watch?v=xBl-qiAFrzg) — BugBytes, 23:36 (EN)

**Связанные темы:** [Оптимистичная блокировка](optimistic-locking.md) · [Взаимная блокировка](deadlocks.md) · [Состояние гонки](race-conditions.md) · [Очереди сообщений](../03-messaging-and-async/message-queues.md)

---

← [Оптимистичная блокировка](optimistic-locking.md) · [Параллельность и память](README.md) · [Распределённые блокировки](distributed-locks.md) →
