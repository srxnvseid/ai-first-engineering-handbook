[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/race-conditions.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/race-conditions.md) · **Русский**

# Состояние гонки (Race conditions)

> Результат зависит от того, какое из двух действий закончится первым.

## Простыми словами

Двое дома смотрят в холодильник: молока нет. Оба идут в магазин, и теперь молока два пакета. Проблема — во времени между «посмотрел» и «купил».

## Как это работает

1. Код читает значение: «остаток 1».
2. В тот же миг другой запрос тоже читает «1».
3. Оба решают «можно» и пишут.
4. Решение: проверка и изменение одним шагом в базе либо ограничение в самой базе.

### Пример кода

```sql
-- Wrong: SELECT stock ... then UPDATE in app code (two buyers both read "1")

-- Right: check and change in one step
update products
set stock = stock - 1
where id = $1 and stock > 0
returning stock;          -- no row returned = sold out

-- And a safety net the database never forgets
alter table products add constraint stock_not_negative check (stock >= 0);
```

## Реальный сценарий

У пользователя остался 1 ИИ-кредит, и он быстро жмёт кнопку 10 раз. Код сначала читает баланс, поэтому создаются 10 картинок, а баланс становится −9. Один условный `UPDATE` пропускает только первый запрос.

## Когда это нужно

- **Нужно:** остатки, балансы, кредиты, брони, купоны, имена пользователей
- **Пока не нужно:** значение меняет только один процесс.

## Где здесь ошибается ИИ

- Пишет `if (user.credits > 0)` и уменьшает отдельно. Одиночный тест зелёный.
- Думает, что JavaScript однопоточный и гонок нет. На каждом `await` может выполниться другой запрос.
- Только отключает кнопку, а скрипт пишет прямо в API.

## Чек-лист

- [ ] Деньги и количество меняет условный `UPDATE`
- [ ] В базе есть `CHECK` или `UNIQUE`
- [ ] Есть параллельный тест

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Race conditions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find read-then-write code on stock, balance, credits, bookings, coupons and unique names
2. PLAN (wait for my approval): choose an atomic update, a constraint or a lock for each
3. TEST: fire 50 parallel requests at an item with stock 1 and expect exactly one success and stock 0

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Data Race vs Race Condition в Go: в чём разница?](https://www.youtube.com/watch?v=WDodf7gZUuc) — balun.courses, 7:05 (RU)
- ▶ [This is why understanding database concurrency control is important](https://www.youtube.com/watch?v=wEsPL50Uiyo) — Web Dev Cody, 9:05 (EN)

**Связанные темы:** [Оптимистичная блокировка](optimistic-locking.md) · [Пессимистичная блокировка](pessimistic-locking.md) · [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Распределённые блокировки](distributed-locks.md)

---

[Параллельность и память](README.md) · [Взаимная блокировка](deadlocks.md) →
