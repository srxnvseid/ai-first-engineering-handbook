**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/partitioning.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/partitioning.md)

# Partisiyalara bölmə (Partitioning)

> Bir böyük cədvəli eyni bazanın içində kiçik hissələrə bölmək.

## Sadə izah

Arxivdəki sənədlər ay-ay qovluqlara yığılıb. Mart lazımdırsa, yalnız mart qovluğunu açırsınız. Köhnə ili atmaq üçün də qovluğu bütöv götürürsünüz.

## Necə işləyir

1. Cədvəl tarixə və ya kateqoriyaya görə hissələrə bölünür.
2. Tətbiq üçün o, yenə bir cədvəldir.
3. Sorğuda tarix varsa, baza yalnız uyğun hissəni oxuyur.
4. Köhnə hissə `DROP` ilə dərhal silinir, `DELETE` kimi saatlarla çəkmir.

### Kod nümunəsi

```sql
create table events (
  id bigint generated always as identity,
  created_at timestamptz not null,
  payload jsonb
) partition by range (created_at);

create table events_2026_12 partition of events
  for values from ('2026-12-01') to ('2027-01-01');

-- removing a whole month takes milliseconds, not hours
alter table events detach partition events_2025_12 concurrently;
drop table events_2025_12;
```

## Real ssenari

AI söhbət logları ayda 30 milyon sətir artır. 90 gündən köhnəsini silən `DELETE` hər gecə 3 saat işləyir və bazanı yavaşladır. Aylıq partisiya ilə silmə bir saniyə çəkir.

## Nə vaxt lazımdır

- **Lazımdır:** log, hadisə və tarixçə cədvəlləri çox böyüyür
- **Hələ lazım deyil:** cədvəldə bir neçə milyon sətir var: indeks kifayətdir.

## AI burada nəyi səhv edir

- Yeni ayın hissəsini avtomatik yaratmağı unudur və ayın 1-i yazma dayanır.
- Partisiya sütunu olmayan sorğularla işləyir: baza bütün hissələri oxuyur.
- Partisiya ilə şardinqi qarışdırır.

## Yoxlama siyahısı

- [ ] Yeni hissələr avtomatik yaranır
- [ ] Əsas sorğularda partisiya sütunu var
- [ ] Köhnə məlumatın saxlanma müddəti yazılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Partitioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find tables over about 50 million rows, or with time-based deletes, and check whether queries filter by date
2. PLAN (wait for my approval): choose the partition column, interval, automatic creation of new partitions and retention
3. TEST: confirm with EXPLAIN that a one-week query reads only the needed partitions

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Partitioning your Postgres tables for 20x better performance – POSETTE 2024](https://www.youtube.com/watch?v=TlCjfi0GHW8) — Microsoft Developer, 26:05 (EN)
- ▶ [Шардирование и Партиционирование Базы Данных](https://www.youtube.com/watch?v=7fLi3o7TCPE) — Antosha Korsakov, 8:18 (RU)

**Əlaqəli mövzular:** [Şardinq](sharding.md) · [İndekslər](database-indexing.md) · [Xərcin azaldılması](../10-cost-and-serverless/cost-optimization.md)

---

← [Şardinq](sharding.md) · [Verilənlər bazası](README.md) · [Replikasiya](replication.md) →
