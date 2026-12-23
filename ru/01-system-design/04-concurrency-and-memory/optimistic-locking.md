[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/optimistic-locking.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/optimistic-locking.md) · **Русский**

# Оптимистичная блокировка (Optimistic locking)

> Менять без блокировки, но при записи проверять, не изменил ли это кто-то ещё.

## Простыми словами

Двое распечатали документ и правят. Первый вернул «версию 8». Когда второй приносит версию 7, секретарь говорит: «После вас уже меняли, посмотрите новую».

## Как это работает

1. В строке есть столбец `version`.
2. При открытии формы версия читается.
3. При записи условие: если версия всё ещё 7 — записать и сделать 8.
4. Если ни одна строка не изменилась, вернуть `409 Conflict`, решает пользователь.

### Пример кода

```sql
-- the form was opened when version was 7
update articles
set title = $1, body = $2, version = version + 1
where id = $3 and version = 7
returning version;
-- no row returned: someone saved first, show both versions to the user
```

## Реальный сценарий

Два админа открыли один товар. Один 20 минут правит фото, другой меняет цену и сохраняет. Первый сохраняет, и возвращается старая цена. Проверка версии замечает это и спрашивает: «Цена изменилась, оставить?»

## Когда это нужно

- **Нужно:** одну строку редко меняют одновременно
- **Пока не нужно:** столкновения часты, как с билетами на концерт: пессимистичная блокировка.

## Где здесь ошибается ИИ

- Не говорит, что побеждает последняя запись.
- Проверяет версию в коде приложения, а не в условии `UPDATE`.
- При конфликте теряет введённый текст.

## Чек-лист

- [ ] Проверка стоит в `WHERE`
- [ ] API возвращает `409`
- [ ] Текст пользователя не теряется

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Optimistic locking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find edit forms and APIs where the last save silently overwrites earlier work
2. PLAN (wait for my approval): add a version or updated_at check, a 409 response and a clear screen for the conflict
3. TEST: open one record in two tabs, save both and expect the second to be refused without losing text

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Compare and Swap, aka CAS - оптимистичная блокировка наглядно](https://www.youtube.com/watch?v=oxmMm6QK98s) — Artemy, 5:34 (RU)
- ▶ [Optimistic Locking - What, When, Why, and How?](https://www.youtube.com/watch?v=eMotoFvgdUo) — Arpit Bhayani, 16:34 (EN)

**Связанные темы:** [Пессимистичная блокировка](pessimistic-locking.md) · [Состояние гонки](race-conditions.md) · [Согласованность в конечном счёте](../05-databases-and-data/eventual-consistency.md)

---

← [Сборка мусора (GC)](garbage-collection.md) · [Параллельность и память](README.md) · [Пессимистичная блокировка](pessimistic-locking.md) →
