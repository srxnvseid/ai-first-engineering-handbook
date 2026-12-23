**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/query-optimization.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/query-optimization.md)

# Sorğuların sürətləndirilməsi (Query optimization)

> Eyni nəticəni bazaya daha az iş gördürərək almaq.

## Sadə izah

Mağazadan 50 məhsul lazımdır. Hər biri üçün ayrıca gedib-gəlmək olar, ya da bir siyahı ilə bir dəfə getmək. Birincisinə proqramlaşdırmada "N+1" deyilir.

## Necə işləyir

1. `pg_stat_statements` ən çox vaxt aparan sorğuları göstərir.
2. `EXPLAIN (ANALYZE, BUFFERS)` bazanın nə etdiyini göstərir.
3. Tipik düzəlişlər: `JOIN` və ya `IN` ilə birləşdirmək, yalnız lazımi sütunları almaq, `LIMIT` qoymaq.
4. Dərin səhifələmədə `OFFSET` yerinə son ID istifadə olunur.

### Kod nümunəsi

```sql
-- N+1: one query for 50 orders, then 50 more for their customers
-- One query instead:
select o.id, o.total, c.name
from orders o join customers c on c.id = o.customer_id
where o.id < $1                 -- last id from the previous page, not OFFSET
order by o.id desc
limit 50;

-- which queries cost the most in total?
select calls, round(mean_exec_time) as ms, query
from pg_stat_statements order by total_exec_time desc limit 10;
```

## Real ssenari

Admin panel sifarişlər siyahısını 6 saniyəyə açır. Loga baxanda görünür ki, bir səhifə 201 sorğu göndərir: 1 siyahı + 200 müştəri. Bir `JOIN` ilə 1 sorğu və 40 ms.

## Nə vaxt lazımdır

- **Lazımdır:** səhifə yavaşdır və server vaxtının çoxu bazadadır
- **Hələ lazım deyil:** problem brauzerdəki 5 MB JavaScript-dədir.

## AI burada nəyi səhv edir

- ORM ilə dövr içində sorğu yazır.
- `SELECT *` ilə böyük JSON sütunlarını da gətirir.
- 100 sətirlik test bazasında ölçüb "sürətlidir" deyir.

## Yoxlama siyahısı

- [ ] Bir səhifədə sorğu sayı bilinir
- [ ] Hər siyahıda `LIMIT` var
- [ ] Sınaq real ölçülü məlumatla edilib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Query optimization" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the top queries by total time and look for N+1, SELECT *, OFFSET paging, missing LIMIT and functions on indexed columns
2. PLAN (wait for my approval): rewrite the worst three and explain each change with its query plan
3. TEST: compare results row by row and time before and after on production-sized data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Postgres Explain Explained - How Databases Prepare Optimal Query Plans to Execute SQL](https://www.youtube.com/watch?v=P7EUFtjeAmI) — Hussein Nasser, 10:17 (EN)
- ▶ [База по оптимизации PostgreSQL: схема, индексы, чтение EXPLAIN, методы доступа и соединения, тюнинг](https://www.youtube.com/watch?v=gA3A_epB3So) — Диджитализируй!, 2:07:52 (RU)

**Əlaqəli mövzular:** [İndekslər](database-indexing.md) · [Keşləmə](../01-traffic-and-scalability/caching.md) · [p99 gecikmə](../09-networking-and-protocols/p99-latency.md)

---

← [İndekslər](database-indexing.md) · [Verilənlər bazası](README.md) · [Bağlantı hovuzu](connection-pooling.md) →
