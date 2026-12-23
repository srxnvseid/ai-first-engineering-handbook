**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/optimistic-locking.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/optimistic-locking.md)

# Optimist kilidləmə (Optimistic locking)

> Kilid qoymadan dəyişmək, amma yazanda "bu arada kimsə dəyişibmi?" deyə yoxlamaq.

## Sadə izah

İki nəfər eyni sənədi çap edib düzəliş edir. Birinci qaytarır: "variant 8". İkinci variant 7-ni gətirəndə katibə deyir: "sizdən sonra dəyişilib, yenisinə baxın".

## Necə işləyir

1. Sətirdə `version` sütunu var.
2. Forma açılanda versiya da oxunur.
3. Yazanda şərt qoyulur: versiya hələ də 7-dirsə, yaz və 8 et.
4. Heç bir sətir dəyişmədisə, `409 Conflict` qaytarılır və istifadəçi qərar verir.

### Kod nümunəsi

```sql
-- the form was opened when version was 7
update articles
set title = $1, body = $2, version = version + 1
where id = $3 and version = 7
returning version;
-- no row returned: someone saved first, show both versions to the user
```

## Real ssenari

İki admin eyni məhsulu açır. Biri şəkilləri 20 dəqiqə düzəldir, digəri qiyməti dəyişib yadda saxlayır. Birinci yadda saxlayanda qiymət köhnəsinə qayıdır. Versiya yoxlaması bunu görür və "qiymət dəyişib, saxlayaq?" soruşur.

## Nə vaxt lazımdır

- **Lazımdır:** eyni sətri eyni anda dəyişmək nadir haldır
- **Hələ lazım deyil:** toqquşma çox olur, məsələn konsert biletləri: pessimist kilid.

## AI burada nəyi səhv edir

- Son yazanın qalib gəldiyini demir.
- Versiyanı tətbiqdə yoxlayır, `UPDATE` şərtində yox.
- Toqquşmada istifadəçinin yazdığı mətni itirir.

## Yoxlama siyahısı

- [ ] Yoxlama `WHERE` şərtindədir
- [ ] API `409` qaytarır
- [ ] İstifadəçinin mətni itmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Optimistic locking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find edit forms and APIs where the last save silently overwrites earlier work
2. PLAN (wait for my approval): add a version or updated_at check, a 409 response and a clear screen for the conflict
3. TEST: open one record in two tabs, save both and expect the second to be refused without losing text

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Optimistic Locking - What, When, Why, and How?](https://www.youtube.com/watch?v=eMotoFvgdUo) — Arpit Bhayani, 16:34 (EN)
- ▶ [Compare and Swap, aka CAS - оптимистичная блокировка наглядно](https://www.youtube.com/watch?v=oxmMm6QK98s) — Artemy, 5:34 (RU)

**Əlaqəli mövzular:** [Pessimist kilidləmə](pessimistic-locking.md) · [Yarış vəziyyəti](race-conditions.md) · [Son nəticədə uyğunluq](../05-databases-and-data/eventual-consistency.md)

---

← [Zibil yığımı (GC)](garbage-collection.md) · [Paralellik və yaddaş](README.md) · [Pessimist kilidləmə](pessimistic-locking.md) →
