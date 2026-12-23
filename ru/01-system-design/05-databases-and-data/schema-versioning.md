[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/schema-versioning.md) · [English](../../../en/01-system-design/05-databases-and-data/schema-versioning.md) · **Русский**

# Версионирование схемы (Schema versioning)

> Нумеровать форму данных, чтобы старые и новые версии жили вместе.

## Простыми словами

Напечатали новый бланк, но у людей есть и старый. Если в углу написано «форма 2», сотрудник знает, как его читать.

## Как это работает

1. В каждом сообщении, сохранённом JSON или событии есть поле `version`.
2. Безопасно: добавить новое необязательное поле.
3. Опасно: сменить имя, тип или смысл. Для этого нужна новая версия.
4. Читатель спокойно пропускает незнакомые поля.

### Пример кода

```json
{
  "type": "order.created",
  "version": 2,
  "data": { "order_id": "ord_81", "total": { "amount": 4900, "currency": "AZN" } }
}
```

## Реальный сценарий

Поле `total: 49` становится `total: {amount, currency}`. В очереди ещё 3 000 старых сообщений, и новый воркер на них падает. С полем `version` хватило бы преобразования в две строки.

## Когда это нужно

- **Нужно:** данные живут в очереди, в базе как JSON или у другой команды
- **Пока не нужно:** объект используется внутри одного файла.

## Где здесь ошибается ИИ

- Переименовывает поле и забывает уже сохранённые записи.
- Верит типу TypeScript, хотя при выполнении он ничего не проверяет (нужна проверка вроде Zod).
- Не пишет, когда закончится старая версия.

## Чек-лист

- [ ] У общих данных есть версия
- [ ] На входе проверяется схема
- [ ] У старой версии есть дата окончания

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Schema versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every shared data shape (events, queue messages, saved JSON, API answers, AI output) and who reads it
2. PLAN (wait for my approval): choose a version field, allowed changes, a schema check and an end date for old versions
3. TEST: feed old and new samples to both the old and the new reader and expect no crash

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Spring Boot FlyWay: миграции БД, профиль пользователя](https://www.youtube.com/watch?v=ArM7nCys4hY) — letsCode, 13:06 (RU)
- ▶ [Every engineer should know this.. (Expand-Contract Pattern)](https://www.youtube.com/watch?v=ONSCQWLD9d0) — Software Developer Diaries, 6:36 (EN)

**Связанные темы:** [Миграции базы данных](database-migrations.md) · [Версионирование API](../09-networking-and-protocols/api-versioning.md) · [Событийная архитектура](../03-messaging-and-async/event-driven-architecture.md)

---

← [Миграции базы данных](database-migrations.md) · [Базы данных](README.md)
