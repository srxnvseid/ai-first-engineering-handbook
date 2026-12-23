[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/partitioning.md) · [English](../../../en/01-system-design/05-databases-and-data/partitioning.md) · **Русский**

# Партиционирование (Partitioning)

> Разделить одну большую таблицу на части внутри той же базы.

## Простыми словами

Документы в архиве лежат в папках по месяцам. Нужен март — открываете только март. Чтобы выбросить старый год, берёте папку целиком.

## Как это работает

1. Таблица делится по дате или категории.
2. Для приложения это всё та же таблица.
3. Если в запросе есть дата, база читает только нужную часть.
4. Старая часть удаляется через `DROP` мгновенно, а не часами, как `DELETE`.

### Пример кода

```sql
create table events (
  id bigint generated always as identity,
  created_at timestamptz not null,
  payload jsonb
) partition by range (created_at);

create table events_2026_12 partition of events
  for values from ('2026-12-01') to ('2027-01-01');

-- removing a whole month takes milliseconds, not hours
alter table events detach partition events_2025_12 concurrently;
drop table events_2025_12;
```

## Реальный сценарий

Логи ИИ-чатов растут на 30 миллионов строк в месяц. Ночной `DELETE` старше 90 дней идёт 3 часа и тормозит базу. С помесячными партициями удаление занимает секунду.

## Когда это нужно

- **Нужно:** таблицы логов, событий и истории сильно растут
- **Пока не нужно:** в таблице несколько миллионов строк: хватит индекса.

## Где здесь ошибается ИИ

- Забывает автоматически создать часть на новый месяц, и 1-го числа запись встаёт.
- Делает запросы без столбца партиции: база читает все части.
- Путает партиционирование с шардированием.

## Чек-лист

- [ ] Новые части создаются автоматически
- [ ] В основных запросах есть столбец партиции
- [ ] Записан срок хранения старых данных

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Partitioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find tables over about 50 million rows, or with time-based deletes, and check whether queries filter by date
2. PLAN (wait for my approval): choose the partition column, interval, automatic creation of new partitions and retention
3. TEST: confirm with EXPLAIN that a one-week query reads only the needed partitions

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Шардирование и Партиционирование Базы Данных](https://www.youtube.com/watch?v=7fLi3o7TCPE) — Antosha Korsakov, 8:18 (RU)
- ▶ [Partitioning your Postgres tables for 20x better performance – POSETTE 2024](https://www.youtube.com/watch?v=TlCjfi0GHW8) — Microsoft Developer, 26:05 (EN)

**Связанные темы:** [Шардирование](sharding.md) · [Индексы](database-indexing.md) · [Оптимизация расходов](../10-cost-and-serverless/cost-optimization.md)

---

← [Шардирование](sharding.md) · [Базы данных](README.md) · [Репликация](replication.md) →
