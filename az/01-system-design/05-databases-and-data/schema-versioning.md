**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/schema-versioning.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/schema-versioning.md)

# Sxem versiyaları (Schema versioning)

> Məlumatın formasına nömrə vermək ki, köhnə və yeni versiyalar birlikdə yaşaya bilsin.

## Sadə izah

Anketin yeni variantı çap olunub, amma insanlarda köhnəsi də var. Küncdə "forma 2" yazılıbsa, işçi hansı qaydada oxuyacağını bilir.

## Necə işləyir

1. Hər mesajda, saxlanan JSON-da və ya hadisədə `version` sahəsi var.
2. Təhlükəsiz dəyişiklik: yeni, məcburi olmayan sahə əlavə etmək.
3. Təhlükəli dəyişiklik: ad, tip və ya mənanı dəyişmək. Onun üçün yeni versiya açılır.
4. Oxuyan tərəf tanımadığı sahəni sakitcə buraxır.

### Kod nümunəsi

```json
{
  "type": "order.created",
  "version": 2,
  "data": { "order_id": "ord_81", "total": { "amount": 4900, "currency": "AZN" } }
}
```

## Real ssenari

`total: 49` sahəsi `total: {amount, currency}` olur. Növbədə hələ 3 000 köhnə mesaj var və yeni işçi onları oxuyanda çökür. `version` sahəsi olsaydı, köhnəsi üçün iki sətirlik çevirmə kifayət edərdi.

## Nə vaxt lazımdır

- **Lazımdır:** məlumat növbədə, bazada JSON kimi və ya başqa komandada yaşayır
- **Hələ lazım deyil:** yalnız bir faylın içində istifadə olunan obyektdir.

## AI burada nəyi səhv edir

- Sahənin adını dəyişir, saxlanmış köhnə qeydləri unudur.
- TypeScript tipinə güvənir, halbuki o, işləmə zamanı heç nə yoxlamır (Zod kimi yoxlama lazımdır).
- Köhnə versiyanı nə vaxt bağlayacağını yazmır.

## Yoxlama siyahısı

- [ ] Paylaşılan məlumatda versiya var
- [ ] Girişdə sxem yoxlanır
- [ ] Köhnə versiyanın son tarixi var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Schema versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every shared data shape (events, queue messages, saved JSON, API answers, AI output) and who reads it
2. PLAN (wait for my approval): choose a version field, allowed changes, a schema check and an end date for old versions
3. TEST: feed old and new samples to both the old and the new reader and expect no crash

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Every engineer should know this.. (Expand-Contract Pattern)](https://www.youtube.com/watch?v=ONSCQWLD9d0) — Software Developer Diaries, 6:36 (EN)
- ▶ [Spring Boot FlyWay: миграции БД, профиль пользователя](https://www.youtube.com/watch?v=ArM7nCys4hY) — letsCode, 13:06 (RU)

**Əlaqəli mövzular:** [Baza miqrasiyaları](database-migrations.md) · [API versiyaları](../09-networking-and-protocols/api-versioning.md) · [Hadisə əsaslı arxitektura](../03-messaging-and-async/event-driven-architecture.md)

---

← [Baza miqrasiyaları](database-migrations.md) · [Verilənlər bazası](README.md)
