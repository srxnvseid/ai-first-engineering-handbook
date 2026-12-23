[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/replication.md) · [English](../../../en/01-system-design/05-databases-and-data/replication.md) · **Русский**

# Репликация (Replication)

> Постоянно обновляемая копия базы на нескольких серверах.

## Простыми словами

Один студент пишет конспект, сосед списывает. Потеряется первая тетрадь — останется вторая. Вопрос: ждёт ли первый после каждой фразы, пока друг допишет?

## Как это работает

1. Основная база пишет изменения в журнал (в Postgres — WAL).
2. Реплики читают журнал и повторяют.
3. **Асинхронно:** основная не ждёт, быстро, но при аварии можно потерять последние секунды.
4. **Синхронно:** основная ждёт хотя бы одну реплику, потерь нет, запись медленнее.

## Реальный сценарий

Банковское приложение использует асинхронную реплику. Основной сервер сгорел, реплика отстала на 2 секунды: 40 подтверждённых переводов исчезли. Для денежных таблиц синхронный режим добавляет несколько миллисекунд, но таких потерь нет.

## Когда это нужно

- **Нужно:** нужно быстро продолжить после сбоя базы или разделить чтение
- **Пока не нужно:** небольшой проект: хватит управляемой базы и бэкапов.

## Где здесь ошибается ИИ

- Выдаёт репликацию за замену бэкапам.
- Не говорит, что асинхронный режим может терять данные.
- Забывает, что из-за мёртвой реплики журнал копится и забивает диск.

## Чек-лист

- [ ] Известно, синхронная она или нет
- [ ] Отставание под наблюдением
- [ ] Есть оповещение о заполнении диска

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Replication" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the current copies, whether replication is synchronous, the lag, and what is lost if the primary dies now
2. PLAN (wait for my approval): choose sync or async per need, monitoring and the promotion steps
3. TEST: kill the primary under writes in staging and count confirmed writes that are missing

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [DBA1-16. 15. Обзор физической репликации](https://www.youtube.com/watch?v=FTZgf-snuNc) — Postgres Professional, 56:45 (RU)
- ▶ [All Types of Database Replication Discussed](https://www.youtube.com/watch?v=aE2UPg3Ckck) — Hussein Nasser, 19:01 (EN)

**Связанные темы:** [Реплики для чтения](read-replicas.md) · [Переключение на резерв](../02-reliability-and-resilience/failover.md) · [Теорема CAP](cap-theorem.md) · [Резервные копии](../02-reliability-and-resilience/backups.md)

---

← [Партиционирование](partitioning.md) · [Базы данных](README.md) · [Теорема CAP](cap-theorem.md) →
