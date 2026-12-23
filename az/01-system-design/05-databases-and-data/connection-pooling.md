**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/connection-pooling.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/connection-pooling.md)

# Bağlantı hovuzu (Connection pooling)

> Baza bağlantılarını hər dəfə yenidən açmaq əvəzinə hazır saxlayıb növbə ilə istifadə etmək.

## Sadə izah

Oteldə 20 dəsmal var və yuyulub yenidən verilir. Hər qonaq üçün yenisini alsaydınız, anbar dolardı. Hovuz həmin 20 dəsmaldır.

## Necə işləyir

1. Postgres-də hər bağlantı yaddaş tutur, say isə məhduddur (kiçik serverdə təxminən 60–100).
2. Hovuz bir neçə bağlantını açıq saxlayır.
3. Sorğu bağlantını götürür, işini görür, qaytarır.
4. Serverless-də bu iş ayrıca vasitəçiyə verilir: PgBouncer, Supavisor, Hyperdrive.

```mermaid
flowchart LR
F1[Function 1] & F2[Function 2] & F3[Function 500] --> P[Pooler: 20]
P --> D[(Postgres)]
```

## Real ssenari

Next.js saytı serverless-dədir. Reklamdan sonra 500 funksiya açılır, hərəsi bazaya bir bağlantı istəyir və `too many connections` xətası gəlir. Bağlantı ünvanını hovuz portuna (Supabase-də 6543) dəyişmək 1 dəqiqəlik işdir.

## Nə vaxt lazımdır

- **Lazımdır:** serverless, bir neçə server və ya çoxlu işçi var
- **Hələ lazım deyil:** tək server var və kitabxananın öz hovuzu işləyir.

## AI burada nəyi səhv edir

- Hər sorğuda yeni baza müştərisi yaradır.
- Transaction rejimində sessiyaya bağlı imkanları (`LISTEN`, sessiya kilidləri) istifadə edir.
- "Limit doldu" xətasında hovuzu böyüdür, halbuki səbəb buraxılmayan bağlantılardır.

## Yoxlama siyahısı

- [ ] Server sayı × hovuz ölçüsü baza limitindən azdır
- [ ] Serverless kod hovuz ünvanına qoşulur
- [ ] Bağlantı gözləməyin vaxt limiti var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Connection pooling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): count maximum connections, pool size per instance and maximum instances, and find code that creates a client per request or never releases it
2. PLAN (wait for my approval): choose pooler mode, pool size and timeouts so that instances x pool stays below the database limit
3. TEST: open twice the expected users and expect waiting, not "too many connections"

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Connection Pooling in PostgresSQL with NodeJS (Performance Numbers)](https://www.youtube.com/watch?v=GTeCtIoV2Tw) — Hussein Nasser, 12:01 (EN)
- ▶ [DEV2-12. 07. Пул соединений](https://www.youtube.com/watch?v=r3jBnu-j_8E) — Postgres Professional, 40:48 (RU)

**Əlaqəli mövzular:** [Serverless limitləri](../10-cost-and-serverless/serverless-limits.md) · [Vaxt limiti](../02-reliability-and-resilience/timeouts.md) · [Avtomatik miqyaslama](../01-traffic-and-scalability/autoscaling.md)

---

← [Sorğuların sürətləndirilməsi](query-optimization.md) · [Verilənlər bazası](README.md) · [Oxuma replikaları](read-replicas.md) →
