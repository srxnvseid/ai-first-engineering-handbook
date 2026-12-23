**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/pessimistic-locking.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/pessimistic-locking.md)

# Pessimist kilidləmə (Pessimistic locking)

> Sətri dəyişməzdən əvvəl kilidləmək ki, başqaları gözləsin.

## Sadə izah

Paltar mağazasında geyinib-soyunma kabinəsi: içəri girib qapını bağlayırsınız. Başqası çöldə gözləyir. Sadə və etibarlıdır, amma çox qalsanız, növbə yaranır.

## Necə işləyir

1. Tranzaksiya `SELECT … FOR UPDATE` ilə sətri tutur.
2. Eyni sətri istəyən digərləri gözləyir.
3. `COMMIT` və ya `ROLLBACK` kilidi açır.
4. `lock_timeout` sonsuz gözləmənin, `SKIP LOCKED` isə növbədə mane olmanın qarşısını alır.

### Kod nümunəsi

```sql
begin;
set local lock_timeout = '2s';
select * from seats where id = $1 for update;       -- others wait here
update seats set status = 'held', held_by = $2, held_until = now() + interval '10 minutes'
where id = $1 and status = 'free';
commit;

-- Many workers, one job table: skip rows somebody already took
select id from jobs where status = 'new'
order by id limit 10 for update skip locked;
```

## Real ssenari

Konsertdə 1 yerə 200 nəfər eyni anda basır. Optimist üsulda 199 nəfər formu doldurub sonda rədd cavabı alır. Kilid ilə yer dərhal 10 dəqiqəlik bir nəfərə tutulur, digərləri başqa yer seçir.

## Nə vaxt lazımdır

- **Lazımdır:** toqquşma tez-tez olur və səhvin qiyməti yüksəkdir
- **Hələ lazım deyil:** adi redaktə formaları: optimist kilid.

## AI burada nəyi səhv edir

- Kilidi istifadəçi ödəniş edənə qədər açıq saxlayır. Baza bağlantısı dəqiqələrlə tutulur.
- Tranzaksiyasız `FOR UPDATE` yazır: kilid dərhal açılır.
- Bütün cədvəli kilidləyir.

## Yoxlama siyahısı

- [ ] Kilid millisaniyələrlə ölçülür
- [ ] `lock_timeout` var
- [ ] Uzun rezervasiya kilidlə yox, `held_until` sütunu ilə edilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Pessimistic locking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find FOR UPDATE and explicit locks, how long they are held and what waits behind them
2. PLAN (wait for my approval): choose which rows to lock, lock_timeout, transaction length and SKIP LOCKED for job tables
3. TEST: let 100 buyers request one seat and expect one winner, quick refusals and no pool exhaustion

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Django - select_for_update() function / Locking Database Rows](https://www.youtube.com/watch?v=xBl-qiAFrzg) — BugBytes, 23:36 (EN)
- ▶ [DEV2-16. 05. Блокировки](https://www.youtube.com/watch?v=9tNFRHusWZU) — Postgres Professional, 55:36 (RU)

**Əlaqəli mövzular:** [Optimist kilidləmə](optimistic-locking.md) · [Qarşılıqlı kilidlənmə](deadlocks.md) · [Yarış vəziyyəti](race-conditions.md) · [Mesaj növbələri](../03-messaging-and-async/message-queues.md)

---

← [Optimist kilidləmə](optimistic-locking.md) · [Paralellik və yaddaş](README.md) · [Paylanmış kilidlər](distributed-locks.md) →
