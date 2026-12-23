[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/cron-jobs.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/cron-jobs.md)

# Cron jobs

> A task that starts by itself at a set time.

## In plain words

Like an alarm clock: it rings every morning at 07:00. The question is who will notice if the clock breaks and does not ring.

## How it works

1. The schedule has five fields: minute, hour, day, month, weekday. `0 9 * * 1` means every Monday at 09:00.
2. Time is usually UTC, and Baku is UTC+4.
3. When done, the job sends an "I finished" signal (heartbeat). With no signal you get an alert.
4. Heavy work is split into parts and sent to a queue.

### Code example

```sql
-- Only the first server that inserts today's row does the work
insert into job_runs (job_name, run_date)
values ('daily-report', current_date)
on conflict (job_name, run_date) do nothing
returning id;

-- Supabase / Postgres: every day at 05:00 UTC = 09:00 in Baku
select cron.schedule('daily-report', '0 5 * * *', $$select send_daily_report()$$);
```

## Real scenario

Subscription payments are charged every night by cron. After a server update the cron stops and nobody notices for 9 days: 9 days with no income. A free heartbeat service such as Healthchecks.io would have told you the first morning.

## When you need it

- **You need it:** for reports, clean-up, reminders and syncing
- **Not yet:** the work must follow an event at once: use a queue or webhook.

## What AI gets wrong here

- It forgets the time zone and users get messages at 03:00.
- It runs cron inside the app and every server repeats it.
- It ignores a slow run overlapping the next one.

## Checklist

- [ ] The time zone is written down
- [ ] Running twice gives the same result
- [ ] A missed run sends an alert

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Cron jobs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every scheduled job with its schedule, time zone, owner, last success and what happens if it runs twice or not at all
2. PLAN (wait for my approval): propose a lock or unique run row, batches, and a heartbeat alert
3. TEST: run the job twice at once and skip one day, and check that both are handled

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cron Jobs For Beginners – Linux Task Scheduling](https://www.youtube.com/watch?v=v952m13p-b4) — Akamai Developers, 12:47 (EN)

**Related topics:** [Distributed locks](../04-concurrency-and-memory/distributed-locks.md) · [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Alerting](../07-observability-and-operations/alerting.md) · [Message queues](message-queues.md)

---

← [Server-sent events (SSE)](server-sent-events.md) · [Messaging and async](README.md)
