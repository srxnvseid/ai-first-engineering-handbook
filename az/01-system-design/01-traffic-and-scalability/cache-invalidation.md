**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/cache-invalidation.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/cache-invalidation.md)

# Keşin yenilənməsi (Cache invalidation)

> Əsas məlumat dəyişəndə keşdəki köhnə surəti silmək və ya yeniləmək.

## Sadə izah

Dostunuzun nömrəsini vərəqə yazmısınız. O, nömrəsini dəyişir, vərəqdə isə köhnəsi qalır. Ya vərəqi vaxtaşırı atıb yenisini yazırsınız (TTL), ya da dostunuz sizə "dəyişdim" deyir (silmə hadisəsi).

## Necə işləyir

1. **Vaxtla (TTL):** yazı müəyyən müddətdən sonra özü itir. Ən sadə üsul.
2. **Yazanda silmə:** baza yenilənir, sonra uyğun açar silinir.
3. **Etiketlə:** `product:42` etiketi olan bütün səhifələr bir əmrlə təmizlənir.
4. **Versiyalı ad:** `app.3f9a.css` kimi. Fayl dəyişəndə ad da dəyişir, silməyə ehtiyac qalmır.

```mermaid
flowchart LR
A[Admin qiyməti dəyişir] --> D[(Database)]
D --> X[product:42 açarını sil]
X --> N[Növbəti sorğu təzəsini gətirir]
```

## Real ssenari

Admin telefonun qiymətini 1 200-dən 999 AZN-ə salır. Məhsul səhifəsi yeni qiyməti göstərir, axtarış səhifəsi isə köhnəsini, çünki orada başqa açar var. Müştəri iki qiymət görüb dəstəyə yazır. Hər iki səhifə `product:42` etiketi ilə keşlənəndə bir silmə ikisini də düzəldir.

## Nə vaxt lazımdır

- **Lazımdır:** keşlədiyiniz məlumat istifadəçiyə yanlış görünəndə ziyan vurur: qiymət, icazə, status
- **Hələ lazım deyil:** bir neçə dəqiqə köhnəlmə problem deyil: sadəcə qısa TTL qoyun.

## AI burada nəyi səhv edir

- Əvvəl keşi silir, sonra bazaya yazır. Arada gələn sorğu köhnə dəyəri yenidən keşə qoyur.
- Bir açarı silir, eyni məlumatı göstərən digər səhifələri unudur.
- İstifadəçinin icazəsi alınanda keşi təmizləmir və o, hələ də girə bilir.

## Yoxlama siyahısı

- [ ] Hər keş yazısı üçün "nə vaxt silinir?" sualının cavabı var
- [ ] Əvvəl baza yazılır, sonra açar silinir
- [ ] Silmə işləməsə belə, TTL köhnə məlumatı aradan qaldırır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Cache invalidation" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list each cached value, every place that changes its source, and the updates that do not clear the cache
2. PLAN (wait for my approval): choose TTL, delete-on-write or tags per value, and the order of database write and cache delete
3. TEST: change a record and measure how long the old value is visible on every page that shows it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Caching Pitfalls Every Developer Should Know](https://www.youtube.com/watch?v=wh98s0XhMmQ) — ByteByteGo, 6:41 (EN)
- ▶ [Как кэшировать данные – Теория кэширования - System Design](https://www.youtube.com/watch?v=iLMlYgQoTIE) — Владимир Балун, 1:12:31 (RU)

**Əlaqəli mövzular:** [Keşləmə](caching.md) · [CDN (məzmun şəbəkəsi)](cdn.md) · [Son nəticədə uyğunluq](../05-databases-and-data/eventual-consistency.md) · [Pub/Sub (nəşr və abunə)](../03-messaging-and-async/pub-sub.md)

---

← [Edge keşləmə](edge-caching.md) · [Trafik və miqyaslama](README.md) · [Avtomatik miqyaslama](autoscaling.md) →
