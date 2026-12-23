[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/eventual-consistency.md) · [English](../../../en/01-system-design/05-databases-and-data/eventual-consistency.md) · **Русский**

# Согласованность в конечном счёте (Eventual consistency)

> Копии становятся одинаковыми не сразу, а чуть позже.

## Простыми словами

О свадьбе друга не все узнают в одну минуту. К вечеру знают все. А в промежутке кто-то говорит по старым сведениям.

## Как это работает

1. Запись попадает в одно место и сразу подтверждается.
2. Изменение расходится по копиям: кэш, поисковый индекс, реплика.
3. В промежутке возможны разные ответы.
4. Приложение должно знать это и честно показывать.

## Реальный сценарий

Продавец добавил объявление, но в поиске его нет: индекс обновляется раз в 5 секунд. Он добавляет второй раз. Решение не техническое: написать «Опубликовано, в поиске появится в течение минуты» и сразу показать в его списке.

## Когда это нужно

- **Нужно:** счётчики, ленты, поиск, статистика
- **Пока не нужно:** баланс, последняя штука, права доступа.

## Где здесь ошибается ИИ

- Читает сразу после записи, получает старое и считает это ошибкой.
- Не говорит, какой может быть задержка.
- Не пишет задачу починки, и после потерянного события копия навсегда неверна.

## Чек-лист

- [ ] Для каждой копии записана допустимая задержка
- [ ] Пользователь сразу видит своё изменение
- [ ] Есть ночная сверка

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Eventual consistency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list places where data is copied (cache, replica, search index, counters, other services) and how long each can be behind
2. PLAN (wait for my approval): set an allowed delay for each, a way to show it honestly, and a repair job
3. TEST: delay each copy on purpose and check that nothing breaks and that it catches up

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is Eventual Consistency? – System Design](https://www.youtube.com/watch?v=rpqsSkTIdAw) — the roadmap, 5:04 (EN)

**Связанные темы:** [Теорема CAP](cap-theorem.md) · [Реплики для чтения](read-replicas.md) · [Инвалидация кэша](../01-traffic-and-scalability/cache-invalidation.md) · [Событийная архитектура](../03-messaging-and-async/event-driven-architecture.md)

---

← [Теорема CAP](cap-theorem.md) · [Базы данных](README.md) · [Миграции базы данных](database-migrations.md) →
