[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/cron-jobs.md) · [English](../../../en/01-system-design/03-messaging-and-async/cron-jobs.md) · **Русский**

# Плановые задачи (cron) (Cron jobs)

> Задача, которая сама запускается в заданное время.

## Простыми словами

Как будильник: звонит каждое утро в 07:00. Вопрос в том, кто заметит, если он сломается и не зазвонит.

## Как это работает

1. Расписание — пять полей: минута, час, день, месяц, день недели. `0 9 * * 1` — каждый понедельник в 09:00.
2. Время обычно в UTC, а Баку — UTC+4.
3. Закончив, задача шлёт сигнал «готово» (heartbeat). Нет сигнала — приходит оповещение.
4. Тяжёлую работу делят на части и отдают в очередь.

### Пример кода

```sql
-- Only the first server that inserts today's row does the work
insert into job_runs (job_name, run_date)
values ('daily-report', current_date)
on conflict (job_name, run_date) do nothing
returning id;

-- Supabase / Postgres: every day at 05:00 UTC = 09:00 in Baku
select cron.schedule('daily-report', '0 5 * * *', $$select send_daily_report()$$);
```

## Реальный сценарий

Подписки списываются каждую ночь по cron. После обновления сервера cron не запускается, и 9 дней никто не знает: 9 дней без дохода. Бесплатный heartbeat-сервис вроде Healthchecks.io сообщил бы в первое же утро.

## Когда это нужно

- **Нужно:** для отчётов, очистки, напоминаний, синхронизации
- **Пока не нужно:** работа нужна сразу после события: очередь или вебхук.

## Где здесь ошибается ИИ

- Забывает часовой пояс, и сообщения приходят в 03:00.
- Запускает cron внутри приложения, и каждый сервер его повторяет.
- Не учитывает, что долгий запуск наложится на следующий.

## Чек-лист

- [ ] Часовой пояс записан
- [ ] Двойной запуск даёт тот же результат
- [ ] О пропуске приходит оповещение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Cron jobs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every scheduled job with its schedule, time zone, owner, last success and what happens if it runs twice or not at all
2. PLAN (wait for my approval): propose a lock or unique run row, batches, and a heartbeat alert
3. TEST: run the job twice at once and skip one day, and check that both are handled

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Терминал Linux. Служба cron, утилита crontab](https://www.youtube.com/watch?v=mrxvhhD7uKI) — Pragmatic Programmer, 13:02 (RU)
- ▶ [Cron Jobs For Beginners – Linux Task Scheduling](https://www.youtube.com/watch?v=v952m13p-b4) — Akamai Developers, 12:47 (EN)

**Связанные темы:** [Распределённые блокировки](../04-concurrency-and-memory/distributed-locks.md) · [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Оповещения](../07-observability-and-operations/alerting.md) · [Очереди сообщений](message-queues.md)

---

← [События от сервера (SSE)](server-sent-events.md) · [Сообщения и асинхронность](README.md)
