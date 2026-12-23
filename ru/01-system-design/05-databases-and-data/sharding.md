[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/sharding.md) · [English](../../../en/01-system-design/05-databases-and-data/sharding.md) · **Русский**

# Шардирование (Sharding)

> Разделить данные между несколькими отдельными базами.

## Простыми словами

Одна поликлиника не обслужит город, поэтому в каждом районе своя. Пациент идёт в свою. Но на вопрос «сколько пациентов в городе?» придётся звонить во все.

## Как это работает

1. Выбирают ключ шардирования, например ID клиента.
2. Ключ говорит, в какую базу идти.
3. Каждая база несёт часть нагрузки.
4. `JOIN` и транзакции между базами усложняются, а вернуться назад почти нельзя.

```mermaid
flowchart LR
A[App] --> R{ ID клиента }
R -->|0-99| S1[(Shard 1)]
R -->|100-199| S2[(Shard 2)]
R -->|200-299| S3[(Shard 3)]
```

## Реальный сценарий

Стартап в первый год строит 8 шардов: «мы вырастем». У него 3 000 клиентов. Каждый отчёт — 8 запросов, каждая миграция идёт 8 раз. Два разработчика тратят полгода, хотя хватило бы одной базы за 100 $ в месяц.

## Когда это нужно

- **Нужно:** данных терабайты, и один сервер не справляется с записью
- **Пока не нужно:** почти в любом проекте: сначала индексы, архив, сервер побольше, партиции.

## Где здесь ошибается ИИ

- Предлагает шардирование на раннем этапе.
- Берёт ключом дату: все новые записи идут в один шард.
- Забывает, что один огромный клиент может заполнить шард.

## Чек-лист

- [ ] Все простые варианты испробованы
- [ ] Ключ делит нагрузку равномерно
- [ ] Есть способ перенести клиента между шардами

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Sharding" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check whether one database is really at its limit after indexes, archiving, partitioning and a larger server
2. PLAN (wait for my approval): if so, choose the shard key, how to move one tenant, and queries that cross shards
3. TEST: load two shards unevenly and rehearse moving a customer with no data loss

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [System Design - теория шардирования – Как масштабировать базы данных](https://www.youtube.com/watch?v=d6BtxBKhQoc) — Владимир Балун, 1:01:03 (RU)
- ▶ [What is DATABASE SHARDING?](https://www.youtube.com/watch?v=5faMjKuB9bc) — Gaurav Sen, 8:56 (EN)

**Связанные темы:** [Партиционирование](partitioning.md) · [Реплики для чтения](read-replicas.md) · [Вертикальное масштабирование](../01-traffic-and-scalability/vertical-scaling.md) · [Распределённые транзакции](../03-messaging-and-async/distributed-transactions.md)

---

← [Реплики для чтения](read-replicas.md) · [Базы данных](README.md) · [Партиционирование](partitioning.md) →
