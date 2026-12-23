**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/deadlocks.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/deadlocks.md)

# Qarşılıqlı kilidlənmə (Deadlocks)

> İki işin bir-birini gözləyib heç vaxt bitməməsi.

## Sadə izah

Dar dalanda iki maşın üz-üzə gəlir. Hər biri "əvvəl sən çəkil" deyir. Heç biri çəkilməsə, ikisi də orada qalır.

## Necə işləyir

1. Birinci tranzaksiya X sətrini tutur və Y-ni gözləyir.
2. İkinci Y-ni tutur və X-i gözləyir.
3. Postgres bunu təxminən 1 saniyəyə tapır və birini `40P01` xətası ilə ləğv edir.
4. Həll: hamı sətirləri eyni sıra ilə kilidləyir.

```mermaid
flowchart LR
A[Köçürmə 1] -->|tutur| X[(Hesab X)]
A -.->|gözləyir| Y[(Hesab Y)]
B[Köçürmə 2] -->|tutur| Y
B -.->|gözləyir| X
```

### Kod nümunəsi

```sql
begin;
-- always lock rows in the same order, whoever sends to whom
select id from accounts where id in ($1, $2) order by id for update;
update accounts set balance = balance - $3 where id = $1;
update accounts set balance = balance + $3 where id = $2;
commit;
```

## Real ssenari

Aysel Kamrana, Kamran da eyni anda Ayselə pul göndərir. Kod əvvəl göndərəni, sonra alanı kilidləyir, yəni sıra tərsinədir. Gündə 10–15 köçürmə "naməlum xəta" ilə bitir. Kilidi həmişə kiçik ID-dən başlamaq problemi bitirir.

## Nə vaxt lazımdır

- **Lazımdır:** bir tranzaksiya bir neçə sətri dəyişir
- **Hələ lazım deyil:** hər sorğu yalnız bir sətrə toxunur.

## AI burada nəyi səhv edir

- `40P01` xətasını təkrar etmir, istifadəçiyə "500" göstərir.
- Tranzaksiya açıq ikən xarici API çağırır və kilidi saniyələrlə saxlayır.
- Toplu yeniləmədə sətirləri təsadüfi sıra ilə götürür.

## Yoxlama siyahısı

- [ ] Sətirlər həmişə eyni sıra ilə kilidlənir
- [ ] Tranzaksiya qısadır
- [ ] `40P01` avtomatik təkrar olunur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Deadlocks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find transactions that lock several rows or tables and compare their order, and find slow work inside transactions
2. PLAN (wait for my approval): propose one fixed lock order, shorter transactions, lock_timeout and a retry for error 40P01
3. TEST: run opposite transfers in parallel 100 times and expect no lost money and no stuck request

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [All Postgres Locks Explained – A Deep Dive](https://www.youtube.com/watch?v=URwmzTeuHdk) — Hussein Nasser, 48:23 (EN)
- ▶ [Deadlock Взаимная блокировка – Многопоточное программирование – C++ #8](https://www.youtube.com/watch?v=KJ1CnT7XY74) — #SimpleCode, 12:35 (RU)

**Əlaqəli mövzular:** [Pessimist kilidləmə](pessimistic-locking.md) · [Yarış vəziyyəti](race-conditions.md) · [Vaxt limiti](../02-reliability-and-resilience/timeouts.md) · [Təkrar cəhdlər](../02-reliability-and-resilience/retries.md)

---

← [Yarış vəziyyəti](race-conditions.md) · [Paralellik və yaddaş](README.md) · [Axın təhlükəsizliyi](thread-safety.md) →
