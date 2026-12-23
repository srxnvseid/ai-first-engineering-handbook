**Azərbaycanca** · [English](../../en/04-services/databases-and-storage.md) · [Русский](../../ru/04-services/databases-and-storage.md)

# Baza və fayl yaddaşı

> Əksər layihələr üçün cavab: bir Postgres bazası və fayllar üçün bir obyekt yaddaşı.

| Xidmət | Ən yaxşı olduğu yer | Pulsuz | Ödənişli | Diqqət |
| --- | --- | --- | --- | --- |
| [Supabase](https://supabase.com) | Veb və mobil tətbiq: Postgres + giriş + fayl + realtime | 2 layihə, 500 MB, 50 000 MAU, 5 GB trafik | $25: 8 GB, 100 000 MAU, 250 GB, 7 günlük backup | Pulsuz layihə 1 həftə boş qalsa, dayanır; backup yoxdur |
| [Neon](https://neon.com) | Yalnız Postgres, hər branch üçün ayrı baza | 100 layihə, hər birinə 1 GB | $0.106/CU-h + $0.35/GB | Yatan baza ilk sorğuda oyanır |
| [Firebase](https://firebase.google.com) | Mobil, bildirişlər (FCM), oflayn | 1 GB, gündə 50 000 oxuma, 20 000 yazma | istifadəyə görə | Hər oxuma pulludur: siyahı səhifələri baha olur |
| [Convex](https://www.convex.dev) | Canlı yenilənən tətbiq, TypeScript | 1M çağırış, 0,5 GB | $25/nəfər | SQL yoxdur, keçid çətindir |
| [Cloudflare D1](https://developers.cloudflare.com/d1/) | Workers üçün kiçik SQLite | 5 GB, gündə 5M sətir oxuma | $5 planına daxil | Postgres imkanları yoxdur |
| [Upstash Redis](https://upstash.com) | Keş, rate limit, sayğac | 500 000 əmr/ay | $0.20/100K | Əsas baza kimi işlətməyin |

## Fayllar

| Yaddaş | Pulsuz | Saxlama | Yükləmə trafiki |
| --- | --- | --- | --- |
| [Cloudflare R2](cloudflare-r2.md) | 10 GB | $0.015/GB → $0.0185 (2027) | **$0** |
| Supabase Storage | 1 GB | Pro-da 100 GB daxil | Pro-da 250 GB daxil |
| Google Cloud Storage | 5 GB (ABŞ) | regiona görə | pullu |

Şəkil və video çox yüklənirsə, R2 demək olar ki, həmişə ucuz çıxır, çünki çıxış trafiki pulsuzdur.

> **Bağlananlar və arxivlər.** InsForge-un hostinqi 31 mart 2027-də bağlanır. PocketBase-in repo-su 2026-cı ilin oktyabrında arxivləşdirilib: yeni layihədə seçməyin.

## İlk gün edin

- [ ] Bütün cədvəllərdə [RLS](../01-system-design/08-security/iam.md) aktivdir.
- [ ] Gizli açar (`service_role`, secret key) yalnız serverdədir.
- [ ] Dəyişikliklər [migrasiya faylı](../01-system-design/05-databases-and-data/database-migrations.md) ilə gedir.
- [ ] [Ehtiyat nüsxə](../01-system-design/02-reliability-and-resilience/backups.md) bir dəfə bərpa edilib yoxlanılıb.

- ▶ [Supabase in 100 Seconds](https://www.youtube.com/watch?v=zBZgdTb-dns) — Fireship, 2:37 (EN)
- ▶ [FullStack без боли: Next.js ➕ Supabase 🟰 ❤️](https://www.youtube.com/watch?v=INulobwMLgk) — Михаил Непомнящий, 49:05 (RU)
- ▶ [Firebase in 100 Seconds](https://www.youtube.com/watch?v=vAoB4VbhRzM) — Fireship, 2:35 (EN)
- ▶ [Yeni başlayanlar üçün SQL Azərbaycan dilində 40 dəqiqədə!](https://www.youtube.com/watch?v=M5tQtM7j_kw) — DataRuf, 36:18 (AZ)
- ▶ [PostgreSQL Varsa Redis, Kafka və Elasticsearch Niyə Lazımdır?](https://www.youtube.com/watch?v=d8ub6j9t6jQ) — Agil Aghamirzayev, 18:00 (AZ)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
