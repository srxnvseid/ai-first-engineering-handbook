[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/cache-invalidation.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/cache-invalidation.md) · **Русский**

# Инвалидация кэша (Cache invalidation)

> Удаление или обновление старой копии в кэше, когда меняется источник.

## Простыми словами

Вы записали номер друга на листке. Он сменил номер, а на листке старый. Либо вы время от времени выбрасываете листок (TTL), либо друг сам говорит «сменил» (событие удаления).

## Как это работает

1. **По времени (TTL):** запись исчезает сама. Самый простой способ.
2. **Удаление при записи:** обновили базу, затем удалили ключ.
3. **По тегу:** одна команда очищает все страницы с тегом `product:42`.
4. **Имя с версией:** например `app.3f9a.css`. Меняется файл — меняется имя, удалять ничего не нужно.

```mermaid
flowchart LR
A[Админ меняет цену] --> D[(Database)]
D --> X[удалить ключ product:42]
X --> N[Следующий запрос берёт новую]
```

## Реальный сценарий

Админ снижает цену телефона с 1 200 до 999 AZN. Страница товара показывает новую цену, а поиск — старую, потому что там другой ключ. Клиент видит две цены и пишет в поддержку. Если обе страницы помечены `product:42`, одна очистка исправляет обе.

## Когда это нужно

- **Нужно:** старые данные вредят: цены, права, статусы
- **Пока не нужно:** задержка в несколько минут допустима: поставьте короткий TTL.

## Где здесь ошибается ИИ

- Сначала чистит кэш, потом пишет в базу. Запрос между ними возвращает старое значение в кэш.
- Удаляет один ключ и забывает другие страницы с теми же данными.
- Не чистит кэш при отзыве прав, и человек всё ещё входит.

## Чек-лист

- [ ] Для каждого значения есть ответ «когда оно удаляется?»
- [ ] Сначала запись в базу, потом удаление ключа
- [ ] Даже если удаление не сработало, TTL уберёт старые данные

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Cache invalidation" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list each cached value, every place that changes its source, and the updates that do not clear the cache
2. PLAN (wait for my approval): choose TTL, delete-on-write or tags per value, and the order of database write and cache delete
3. TEST: change a record and measure how long the old value is visible on every page that shows it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как кэшировать данные – Теория кэширования - System Design](https://www.youtube.com/watch?v=iLMlYgQoTIE) — Владимир Балун, 1:12:31 (RU)
- ▶ [Caching Pitfalls Every Developer Should Know](https://www.youtube.com/watch?v=wh98s0XhMmQ) — ByteByteGo, 6:41 (EN)

**Связанные темы:** [Кэширование](caching.md) · [CDN (сеть доставки контента)](cdn.md) · [Согласованность в конечном счёте](../05-databases-and-data/eventual-consistency.md) · [Pub/Sub (публикация и подписка)](../03-messaging-and-async/pub-sub.md)

---

← [Кэширование на edge](edge-caching.md) · [Трафик и масштабирование](README.md) · [Автомасштабирование](autoscaling.md) →
