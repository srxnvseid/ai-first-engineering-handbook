[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/database-migrations.md) · [English](../../../en/01-system-design/05-databases-and-data/database-migrations.md) · **Русский**

# Миграции базы данных (Database migrations)

> Безопасно менять структуру базы версионированными файлами.

## Простыми словами

Вы меняете полки в работающем магазине. Магазин не закрывают: новую полку ставят рядом, переносят товар, потом убирают старую.

## Как это работает

1. Каждое изменение — нумерованный SQL-файл в репозитории, а не клик в панели.
2. **Расширить:** добавить новый столбец.
3. **Перенести:** код пишет в оба, старые строки заполняются частями.
4. **Сузить:** удалить старый, когда им никто не пользуется.
5. `lock_timeout` не даёт долгому ожиданию остановить сайт.

### Пример кода

```sql
-- Step 1 (deploy now): add, never rename or drop
set lock_timeout = '3s';                       -- give up instead of blocking everybody
alter table users add column full_name text;   -- nullable, instant

-- Step 2: fill old rows in small batches, repeat until 0 rows
update users set full_name = first_name || ' ' || last_name
where id in (select id from users where full_name is null limit 1000);

-- Step 3 (after all code uses full_name): remove the old columns in a later release
```

## Реальный сценарий

ИИ переименовывает `name` в `full_name` и меняет код. Миграция идёт 1 секунду, а выкладка кода — 3 минуты. Эти 3 минуты старый код ищет несуществующий столбец, и каждая страница падает.

## Когда это нужно

- **Нужно:** в любой базе с живыми пользователями
- **Пока не нужно:** в локальном прототипе: можно создать заново.

## Где здесь ошибается ИИ

- Переименовывает или удаляет столбец одним шагом.
- Заполняет большую таблицу одним `UPDATE`.
- Меняет базу в панели, и в репозитории нет файла.

## Чек-лист

- [ ] Старый и новый код работают с одной базой
- [ ] Есть файл отката
- [ ] Перед миграцией сделан бэкап

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Database migrations" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read pending migrations and mark locks, table rewrites, renames, drops and code that still uses the old shape
2. PLAN (wait for my approval): split each risky one into expand, migrate and contract steps with a rollback
3. TEST: run them on a production-sized copy while reads and writes continue, and record the longest lock

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Миграция БД больше 10Тб с DB2 на PostgreSQL без простоя БД / Дмитрий Погибенко (НИИ Восход)](https://www.youtube.com/watch?v=MGo5djFvXK4) — HighLoad Channel, 42:02 (RU)
- ▶ [How do software projects achieve zero downtime database migrations?](https://www.youtube.com/watch?v=cw5K2O4AHJc) — Web Dev Cody, 7:06 (EN)

**Связанные темы:** [Версионирование схемы](schema-versioning.md) · [Резервные копии](../02-reliability-and-resilience/backups.md) · [Откат](../06-deployment-and-cicd/rollbacks.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md)

---

← [Согласованность в конечном счёте](eventual-consistency.md) · [Базы данных](README.md) · [Версионирование схемы](schema-versioning.md) →
