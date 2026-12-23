**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/sharding.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/sharding.md)

# Şardinq (Sharding)

> Məlumatı bir neçə ayrı baza arasında bölmək.

## Sadə izah

Bir poliklinika bütün şəhərə çatmır. Rayon üzrə poliklinikalar açılır: hər xəstə öz rayonuna gedir. Amma "şəhərdə neçə xəstə var?" sualı üçün hamısına zəng etmək lazımdır.

## Necə işləyir

1. Bölmə açarı seçilir, məsələn müştəri ID-si.
2. Açar hansı bazaya getməyi deyir.
3. Hər baza yükün bir hissəsini daşıyır.
4. Bazalararası `JOIN` və tranzaksiya çətinləşir, geri qayıtmaq isə demək olar mümkün olmur.

```mermaid
flowchart LR
A[App] --> R{ müştəri ID }
R -->|0-99| S1[(Shard 1)]
R -->|100-199| S2[(Shard 2)]
R -->|200-299| S3[(Shard 3)]
```

## Real ssenari

Startap ilk ildə "böyüyəcəyik" deyib 8 şard qurur. 3 000 müştərisi var. Hər hesabat 8 sorğuya çevrilir, bir miqrasiya 8 dəfə işləyir. İki proqramçı yarım ilini buna sərf edir, halbuki ayda 100 dollarlıq bir baza kifayət edərdi.

## Nə vaxt lazımdır

- **Lazımdır:** məlumat terabaytlarladır və bir server yazmaya çatmır
- **Hələ lazım deyil:** demək olar ki, bütün layihələrdə: əvvəl indeks, arxiv, böyük server, partisiya.

## AI burada nəyi səhv edir

- Erkən mərhələdə şardinq təklif edir.
- Tarixi açar seçir: bütün yeni yazılar bir şarda düşür.
- Bir nəhəng müştərinin öz şardını doldurmasını nəzərə almır.

## Yoxlama siyahısı

- [ ] Sadə yolların hamısı sınanıb
- [ ] Açar yükü bərabər bölür
- [ ] Müştərini şarddan şarda köçürmə yolu var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Sharding" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check whether one database is really at its limit after indexes, archiving, partitioning and a larger server
2. PLAN (wait for my approval): if so, choose the shard key, how to move one tenant, and queries that cross shards
3. TEST: load two shards unevenly and rehearse moving a customer with no data loss

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is DATABASE SHARDING?](https://www.youtube.com/watch?v=5faMjKuB9bc) — Gaurav Sen, 8:56 (EN)
- ▶ [System Design - теория шардирования – Как масштабировать базы данных](https://www.youtube.com/watch?v=d6BtxBKhQoc) — Владимир Балун, 1:01:03 (RU)

**Əlaqəli mövzular:** [Partisiyalara bölmə](partitioning.md) · [Oxuma replikaları](read-replicas.md) · [Şaquli miqyaslama](../01-traffic-and-scalability/vertical-scaling.md) · [Paylanmış tranzaksiyalar](../03-messaging-and-async/distributed-transactions.md)

---

← [Oxuma replikaları](read-replicas.md) · [Verilənlər bazası](README.md) · [Partisiyalara bölmə](partitioning.md) →
