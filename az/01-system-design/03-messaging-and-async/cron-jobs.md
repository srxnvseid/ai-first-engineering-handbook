**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/cron-jobs.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/cron-jobs.md)

# Planlı işlər (cron) (Cron jobs)

> Müəyyən vaxtda avtomatik işə düşən tapşırıq.

## Sadə izah

Zəngli saat kimi: hər səhər 07:00-da çalır. Sual budur ki, saat xarab olub çalmasa, bunu kim biləcək?

## Necə işləyir

1. Cədvəl beş sahə ilə yazılır: dəqiqə, saat, gün, ay, həftənin günü. `0 9 * * 1` hər bazar ertəsi 09:00 deməkdir.
2. Vaxt adətən UTC-dir, Bakı UTC+4-dür.
3. İş bitəndə "bitdim" siqnalı göndərir (heartbeat). Siqnal gəlməsə, bildiriş alırsınız.
4. Ağır iş hissələrə bölünüb növbəyə verilir.

### Kod nümunəsi

```sql
-- Only the first server that inserts today's row does the work
insert into job_runs (job_name, run_date)
values ('daily-report', current_date)
on conflict (job_name, run_date) do nothing
returning id;

-- Supabase / Postgres: every day at 05:00 UTC = 09:00 in Baku
select cron.schedule('daily-report', '0 5 * * *', $$select send_daily_report()$$);
```

## Real ssenari

Abunə ödənişləri hər gecə cron ilə çəkilir. Server yenilənəndən sonra cron işə düşmür və 9 gün heç kim bilmir: 9 günlük gəlir yoxdur. Healthchecks.io kimi pulsuz heartbeat xidməti bunu ilk səhər deyərdi.

## Nə vaxt lazımdır

- **Lazımdır:** hesabat, təmizləmə, xatırlatma, sinxronlaşdırma üçün
- **Hələ lazım deyil:** iş hadisədən sonra dərhal olmalıdır: növbə və ya webhook.

## AI burada nəyi səhv edir

- Vaxt qurşağını unudur və mesaj istifadəçiyə gecə 03:00-da gedir.
- Cron-u tətbiqin içində işə salır və hər server onu təkrarlayır.
- İşin bitmədiyi halda növbəti işin üstünə düşməsini nəzərə almır.

## Yoxlama siyahısı

- [ ] Vaxt qurşağı yazılıb
- [ ] İş iki dəfə işləsə, nəticə eynidir
- [ ] İşləməyəndə bildiriş gəlir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Cron jobs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every scheduled job with its schedule, time zone, owner, last success and what happens if it runs twice or not at all
2. PLAN (wait for my approval): propose a lock or unique run row, batches, and a heartbeat alert
3. TEST: run the job twice at once and skip one day, and check that both are handled

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cron Jobs For Beginners – Linux Task Scheduling](https://www.youtube.com/watch?v=v952m13p-b4) — Akamai Developers, 12:47 (EN)
- ▶ [Терминал Linux. Служба cron, утилита crontab](https://www.youtube.com/watch?v=mrxvhhD7uKI) — Pragmatic Programmer, 13:02 (RU)

**Əlaqəli mövzular:** [Paylanmış kilidlər](../04-concurrency-and-memory/distributed-locks.md) · [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Bildirişlər](../07-observability-and-operations/alerting.md) · [Mesaj növbələri](message-queues.md)

---

← [Serverdən gələn hadisələr (SSE)](server-sent-events.md) · [Mesajlaşma və asinxron iş](README.md)
