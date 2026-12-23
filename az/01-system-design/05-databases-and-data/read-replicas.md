**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/read-replicas.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/read-replicas.md)

# Oxuma replikaları (Read replicas)

> Oxuma sorğularını əsas bazanın surətlərinə yönəltmək.

## Sadə izah

Müəllif bir kitab yazır, kitabxanada isə 10 surəti var. Oxucular surətləri oxuyur, müəllifi narahat etmirlər. Yeni fəsil surətlərə bir az gec çatır.

## Necə işləyir

1. Bütün yazılar əsas bazaya gedir.
2. Dəyişikliklər replikalara axır, adətən saniyədən az gecikmə ilə.
3. Siyahılar, axtarış və hesabatlar replikadan oxunur.
4. Bayaq yazılan məlumatı göstərən ekran əsas bazadan oxuyur.

## Real ssenari

Mühasib hər səhər ağır hesabat açır və 2 dəqiqə ərzində sayt yavaşlayır. Hesabat replikaya köçürülür: sayt heç nə hiss etmir, hesabat bir saniyə köhnə olsa da, heç kimə mane olmur.

## Nə vaxt lazımdır

- **Lazımdır:** oxuma yazmadan qat-qat çoxdur və ya hesabatlar sayta mane olur
- **Hələ lazım deyil:** indeks və keş hələ qurulmayıb: onlar daha ucuzdur.

## AI burada nəyi səhv edir

- İstifadəçi profili dəyişir, səhifə replikadan oxuyub köhnəsini göstərir.
- Ödəniş və balansı replikadan oxuyur.
- Replikanı backup sayır: səhv `DELETE` ora da saniyədə çatır.

## Yoxlama siyahısı

- [ ] Gecikmə ölçülür və bildiriş var
- [ ] Yazandan dərhal sonra əsas bazadan oxunur
- [ ] Ayrıca backup var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Read replicas" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure the read/write share, replica lag and reads that must see a just-made write
2. PLAN (wait for my approval): choose which queries go to the replica and how a user reads their own change
3. TEST: delay the replica by 10 seconds in staging and check that critical screens still show correct data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Database Replication & Sharding Explained](https://www.youtube.com/watch?v=jLEp1XI_L6Q) — Hayk Simonyan, 6:53 (EN)
- ▶ [DBA1-16. 16. Обзор логической репликации](https://www.youtube.com/watch?v=0fQulDEBN5w) — Postgres Professional, 39:16 (RU)

**Əlaqəli mövzular:** [Replikasiya](replication.md) · [Son nəticədə uyğunluq](eventual-consistency.md) · [Keşləmə](../01-traffic-and-scalability/caching.md)

---

← [Bağlantı hovuzu](connection-pooling.md) · [Verilənlər bazası](README.md) · [Şardinq](sharding.md) →
