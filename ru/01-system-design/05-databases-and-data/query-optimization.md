[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/query-optimization.md) · [English](../../../en/01-system-design/05-databases-and-data/query-optimization.md) · **Русский**

# Оптимизация запросов (Query optimization)

> Получить тот же результат, заставив базу делать меньше работы.

## Простыми словами

Вам нужны 50 товаров из магазина. Можно сходить 50 раз или один раз со списком. Первый способ в программировании называют «N+1».

## Как это работает

1. `pg_stat_statements` показывает самые затратные запросы.
2. `EXPLAIN (ANALYZE, BUFFERS)` показывает, что делает база.
3. Типичные исправления: объединить через `JOIN` или `IN`, брать только нужные столбцы, ставить `LIMIT`.
4. Для глубоких страниц вместо `OFFSET` — последний ID.

### Пример кода

```sql
-- N+1: one query for 50 orders, then 50 more for their customers
-- One query instead:
select o.id, o.total, c.name
from orders o join customers c on c.id = o.customer_id
where o.id < $1                 -- last id from the previous page, not OFFSET
order by o.id desc
limit 50;

-- which queries cost the most in total?
select calls, round(mean_exec_time) as ms, query
from pg_stat_statements order by total_exec_time desc limit 10;
```

## Реальный сценарий

Админка открывает список заказов 6 секунд. В логе видно 201 запрос на страницу: 1 список + 200 клиентов. Один `JOIN` — это 1 запрос и 40 мс.

## Когда это нужно

- **Нужно:** страница медленная, и время уходит в базу
- **Пока не нужно:** проблема в 5 МБ JavaScript в браузере.

## Где здесь ошибается ИИ

- Пишет запросы ORM внутри цикла.
- Берёт `SELECT *` вместе с большими JSON-столбцами.
- Меряет на тестовой базе из 100 строк и говорит «быстро».

## Чек-лист

- [ ] Известно, сколько запросов делает страница
- [ ] В каждом списке есть `LIMIT`
- [ ] Проверка шла на данных реального размера

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Query optimization" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the top queries by total time and look for N+1, SELECT *, OFFSET paging, missing LIMIT and functions on indexed columns
2. PLAN (wait for my approval): rewrite the worst three and explain each change with its query plan
3. TEST: compare results row by row and time before and after on production-sized data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [База по оптимизации PostgreSQL: схема, индексы, чтение EXPLAIN, методы доступа и соединения, тюнинг](https://www.youtube.com/watch?v=gA3A_epB3So) — Диджитализируй!, 2:07:52 (RU)
- ▶ [Postgres Explain Explained - How Databases Prepare Optimal Query Plans to Execute SQL](https://www.youtube.com/watch?v=P7EUFtjeAmI) — Hussein Nasser, 10:17 (EN)

**Связанные темы:** [Индексы](database-indexing.md) · [Кэширование](../01-traffic-and-scalability/caching.md) · [Задержка p99](../09-networking-and-protocols/p99-latency.md)

---

← [Индексы](database-indexing.md) · [Базы данных](README.md) · [Пул соединений](connection-pooling.md) →
