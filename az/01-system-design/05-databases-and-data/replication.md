**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/replication.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/replication.md)

# Replikasiya (Replication)

> Bazanın bir neçə serverdə daim yenilənən surətini saxlamaq.

## Sadə izah

Dərsdə bir nəfər qeyd götürür, yanındakı isə ondan köçürür. Birincinin dəftəri itsə, ikincisi qalır. Sual budur: birinci hər cümlədən sonra gözləyirmi ki, dostu köçürsün?

## Necə işləyir

1. Əsas baza dəyişiklikləri jurnala yazır (Postgres-də WAL).
2. Replikalar jurnalı oxuyub təkrarlayır.
3. **Asinxron:** əsas gözləmir, sürətlidir, qəzada son saniyələr itə bilər.
4. **Sinxron:** əsas ən azı bir replikanın təsdiqini gözləyir, itki yoxdur, yazma yavaşlayır.

## Real ssenari

Bank tətbiqi asinxron replika işlədir. Əsas server yanır, replika 2 saniyə geridədir: 40 təsdiqlənmiş köçürmə yoxa çıxır. Pul cədvəlləri üçün sinxron rejim hər yazmaya bir neçə millisaniyə əlavə edir, amma belə itki olmur.

## Nə vaxt lazımdır

- **Lazımdır:** baza sönəndə tez davam etmək və ya oxumanı bölmək lazımdır
- **Hələ lazım deyil:** kiçik layihə: idarə olunan baza və backup bəs edir.

## AI burada nəyi səhv edir

- Replikasiyanı backup əvəzi kimi təqdim edir.
- Asinxron rejimdə itki ola biləcəyini demir.
- Sönən replikanın jurnalı yığıb əsas serverin diskini doldurduğunu unudur.

## Yoxlama siyahısı

- [ ] Sinxron, yoxsa asinxron olduğu bilinir
- [ ] Gecikmə izlənir
- [ ] Disk dolması üçün bildiriş var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Replication" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the current copies, whether replication is synchronous, the lag, and what is lost if the primary dies now
2. PLAN (wait for my approval): choose sync or async per need, monitoring and the promotion steps
3. TEST: kill the primary under writes in staging and count confirmed writes that are missing

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [All Types of Database Replication Discussed](https://www.youtube.com/watch?v=aE2UPg3Ckck) — Hussein Nasser, 19:01 (EN)
- ▶ [DBA1-16. 15. Обзор физической репликации](https://www.youtube.com/watch?v=FTZgf-snuNc) — Postgres Professional, 56:45 (RU)

**Əlaqəli mövzular:** [Oxuma replikaları](read-replicas.md) · [Ehtiyata keçid](../02-reliability-and-resilience/failover.md) · [CAP teoremi](cap-theorem.md) · [Ehtiyat nüsxələr](../02-reliability-and-resilience/backups.md)

---

← [Partisiyalara bölmə](partitioning.md) · [Verilənlər bazası](README.md) · [CAP teoremi](cap-theorem.md) →
