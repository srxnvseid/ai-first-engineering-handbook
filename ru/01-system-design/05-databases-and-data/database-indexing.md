[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/database-indexing.md) · [English](../../../en/01-system-design/05-databases-and-data/database-indexing.md) · **Русский**

# Индексы (Database indexing)

> Список, который помогает базе найти строку, не читая всю таблицу.

## Простыми словами

Вы ищете слово «идемпотентность» в книге на 600 страниц. Либо листаете всё, либо смотрите указатель в конце и открываете страницу 214.

## Как это работает

1. Индекс хранит значения столбца отсортированными (B-tree) и указывает на строку.
2. В составном индексе важен порядок: сначала столбцы с `=`, потом столбец сортировки.
3. Каждый индекс немного замедляет запись и занимает место.
4. Для поиска по тексту есть GIN, для похожести (embeddings) — HNSW.

### Пример кода

```sql
-- query: newest active listings in one city
select id, title, price from listings
where city_id = 12 and status = 'active'
order by created_at desc limit 20;

-- equality columns first, then the sort column; built without blocking writes
create index concurrently listings_city_active_new
on listings (city_id, created_at desc) where status = 'active';

explain (analyze, buffers) select ...;   -- look for "Index Scan", not "Seq Scan"
```

## Реальный сценарий

На сайте объявлений 2 миллиона строк, фильтр по городу идёт 1,8 секунды: база читает всё. После одного индекса — 4 мс. Сервер увеличивать не нужно.

## Когда это нужно

- **Нужно:** для столбцов в `WHERE`, `JOIN`, `ORDER BY` и внешних ключей
- **Пока не нужно:** в таблице несколько сотен строк.

## Где здесь ошибается ИИ

- Ставит отдельный индекс на каждый столбец вместо одного составного.
- Не пишет `CONCURRENTLY` на живой таблице, и запись встаёт.
- Ищет по `lower(email)`, а индекс на `email` — он не сработает.

## Чек-лист

- [ ] `EXPLAIN` показывает индекс на медленных запросах
- [ ] У каждого внешнего ключа есть индекс
- [ ] Неиспользуемые индексы удалены

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Database indexing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the 10 slowest and most frequent queries, foreign keys with no index, and indexes never used
2. PLAN (wait for my approval): propose the smallest set of indexes with column order and the queries each one serves
3. TEST: compare EXPLAIN ANALYZE and write speed before and after on realistic data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как устроена База Данных? Кластеры, индексы, схемы, ограничения](https://www.youtube.com/watch?v=8L51FUsjMxA) — Артём Шумейко, 24:01 (RU)
- ▶ [what is a database index?](https://www.youtube.com/watch?v=Jemuod4wKWo) — Hussein Nasser, 5:13 (EN)

**Связанные темы:** [Оптимизация запросов](query-optimization.md) · [Партиционирование](partitioning.md) · [Миграции базы данных](database-migrations.md)

---

[Базы данных](README.md) · [Оптимизация запросов](query-optimization.md) →
