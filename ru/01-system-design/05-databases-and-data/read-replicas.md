[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/read-replicas.md) · [English](../../../en/01-system-design/05-databases-and-data/read-replicas.md) · **Русский**

# Реплики для чтения (Read replicas)

> Отправлять запросы на чтение в копии основной базы.

## Простыми словами

Автор пишет одну книгу, а в библиотеке 10 экземпляров. Читатели берут экземпляры и не отвлекают автора. Новая глава доходит до них чуть позже.

## Как это работает

1. Все записи идут в основную базу.
2. Изменения стекают в реплики, обычно с задержкой меньше секунды.
3. Списки, поиск и отчёты читают реплику.
4. Экран с только что сохранёнными данными читает основную базу.

## Реальный сценарий

Бухгалтер каждое утро открывает тяжёлый отчёт, и сайт 2 минуты тормозит. Отчёт переводят на реплику: сайт ничего не замечает, а отставание в секунду никому не мешает.

## Когда это нужно

- **Нужно:** чтений намного больше, чем записей, или отчёты мешают сайту
- **Пока не нужно:** ещё нет индексов и кэша: они дешевле.

## Где здесь ошибается ИИ

- Пользователь меняет профиль, а страница читает реплику и показывает старый.
- Читает платежи и балансы с реплики.
- Считает реплику бэкапом: ошибочный `DELETE` дойдёт до неё за секунду.

## Чек-лист

- [ ] Отставание измеряется, есть оповещение
- [ ] Сразу после записи чтение идёт из основной базы
- [ ] Есть отдельный бэкап

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Read replicas" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure the read/write share, replica lag and reads that must see a just-made write
2. PLAN (wait for my approval): choose which queries go to the replica and how a user reads their own change
3. TEST: delay the replica by 10 seconds in staging and check that critical screens still show correct data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [DBA1-16. 16. Обзор логической репликации](https://www.youtube.com/watch?v=0fQulDEBN5w) — Postgres Professional, 39:16 (RU)
- ▶ [Database Replication & Sharding Explained](https://www.youtube.com/watch?v=jLEp1XI_L6Q) — Hayk Simonyan, 6:53 (EN)

**Связанные темы:** [Репликация](replication.md) · [Согласованность в конечном счёте](eventual-consistency.md) · [Кэширование](../01-traffic-and-scalability/caching.md)

---

← [Пул соединений](connection-pooling.md) · [Базы данных](README.md) · [Шардирование](sharding.md) →
