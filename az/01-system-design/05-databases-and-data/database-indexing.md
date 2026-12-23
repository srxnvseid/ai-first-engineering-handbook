**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/database-indexing.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/database-indexing.md)

# İndekslər (Database indexing)

> Bazanın bütün cədvəli oxumadan lazımi sətri tapmasına kömək edən siyahı.

## Sadə izah

600 səhifəlik kitabda "idempotentlik" sözünü axtarırsınız. Ya bütün səhifələri vərəqləyirsiniz, ya da arxadakı əlifba göstəricisinə baxıb 214-cü səhifəni açırsınız.

## Necə işləyir

1. İndeks sütunun dəyərlərini sıralı saxlayır (B-tree) və sətrin yerini göstərir.
2. Çox sütunlu indeksdə sıra vacibdir: əvvəl `=` ilə axtarılan, sonra sıralanan sütun.
3. Hər indeks yazmanı bir az yavaşladır və yer tutur.
4. Mətn axtarışı üçün GIN, oxşarlıq (embedding) üçün HNSW indeksləri var.

### Kod nümunəsi

```sql
-- query: newest active listings in one city
select id, title, price from listings
where city_id = 12 and status = 'active'
order by created_at desc limit 20;

-- equality columns first, then the sort column; built without blocking writes
create index concurrently listings_city_active_new
on listings (city_id, created_at desc) where status = 'active';

explain (analyze, buffers) select ...;   -- look for "Index Scan", not "Seq Scan"
```

## Real ssenari

Elan saytında 2 milyon sətir var və şəhər üzrə süzgəc 1,8 saniyə çəkir: baza hamısını oxuyur. Bir indeksdən sonra 4 ms. Server böyütmək lazım olmur.

## Nə vaxt lazımdır

- **Lazımdır:** `WHERE`, `JOIN`, `ORDER BY` sütunları və xarici açarlar
- **Hələ lazım deyil:** cədvəldə bir neçə yüz sətir var.

## AI burada nəyi səhv edir

- Hər sütuna ayrıca indeks qoyur, birgə indeks əvəzinə.
- Canlı cədvəldə `CONCURRENTLY` yazmır və yazma dayanır.
- `lower(email)` ilə axtarır, indeks isə `email` üzərindədir, yəni işləmir.

## Yoxlama siyahısı

- [ ] Yavaş sorğularda `EXPLAIN` indeks göstərir
- [ ] Hər xarici açarda indeks var
- [ ] İstifadə olunmayan indekslər silinib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Database indexing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the 10 slowest and most frequent queries, foreign keys with no index, and indexes never used
2. PLAN (wait for my approval): propose the smallest set of indexes with column order and the queries each one serves
3. TEST: compare EXPLAIN ANALYZE and write speed before and after on realistic data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [what is a database index?](https://www.youtube.com/watch?v=Jemuod4wKWo) — Hussein Nasser, 5:13 (EN)
- ▶ [Как устроена База Данных? Кластеры, индексы, схемы, ограничения](https://www.youtube.com/watch?v=8L51FUsjMxA) — Артём Шумейко, 24:01 (RU)

**Əlaqəli mövzular:** [Sorğuların sürətləndirilməsi](query-optimization.md) · [Partisiyalara bölmə](partitioning.md) · [Baza miqrasiyaları](database-migrations.md)

---

[Verilənlər bazası](README.md) · [Sorğuların sürətləndirilməsi](query-optimization.md) →
