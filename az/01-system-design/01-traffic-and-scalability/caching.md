**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/caching.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/caching.md)

# Keşləmə (Caching)

> Tez-tez lazım olan nəticəni yaxında saxlamaq ki, onu hər dəfə yenidən hesablamayasınız.

## Sadə izah

Çay içəndə qəndi hər dəfə mağazadan almırsınız, qabda mətbəxdə saxlayırsınız. Keş həmin qabdır: bazaya (mağazaya) getmək əvəzinə nəticəni yaxından götürürsünüz. Çatışmazlığı budur ki, qabdakı köhnələ bilər.

## Necə işləyir

1. Tətbiq əvvəlcə keşə baxır. Tapsa, dərhal qaytarır (cache hit).
2. Tapmasa (cache miss), bazadan oxuyur və nəticəni müəyyən vaxtla (TTL) keşə yazır.
3. Vaxt bitəndə yazı silinir və növbəti sorğu təzəsini gətirir.
4. Keş bir neçə səviyyədə ola bilər: brauzer, CDN, Redis, tətbiqin öz yaddaşı.

```mermaid
sequenceDiagram
participant A as App
participant R as Redis
participant D as Database
A->>R: get product:42
R-->>A: yoxdur
A->>D: SELECT ...
D-->>A: nəticə
A->>R: set product:42 (TTL 5 min)
Note over A,R: Növbəti sorğular bazaya getmir
```

### Kod nümunəsi

```ts
async function getProduct(id: string) {
  const key = `product:${id}`;
  const hit = await redis.get<Product>(key);
  if (hit) return hit;

  const product = await db.product.findUnique({ where: { id } });
  const ttl = 300 + Math.floor(Math.random() * 60); // jitter: keys do not expire together
  await redis.set(key, product, { ex: ttl });
  return product;
}
```

## Real ssenari

Onlayn mağazanın əsas səhifəsi hər açılışda 8 SQL sorğusu edir və 600 ms çəkir. Kampaniya günü dəqiqədə 5 000 nəfər girir, yəni bazaya 40 000 sorğu. Səhifənin məhsul siyahısını 60 saniyəlik keşləyəndə baza dəqiqədə təxminən 8 sorğu görür, səhifə isə 40 ms-ə açılır.

## Nə vaxt lazımdır

- **Lazımdır:** eyni məlumat çox oxunur, az dəyişir və bir neçə saniyə köhnə olması problem deyil
- **Hələ lazım deyil:** məlumat hər dəfə fərqlidir və ya balans, stok sayı kimi dəqiq olmalıdır.

## AI burada nəyi səhv edir

- Keş açarına istifadəçi ID-sini əlavə etmir və bir nəfərin sifarişləri başqasına görünür.
- TTL qoymur, keş aylarla böyüyür.
- Bütün açarlara eyni vaxt verir, hamısı birdən bitir və baza zərbə alır.

## Yoxlama siyahısı

- [ ] Hər açarın TTL-i var
- [ ] Şəxsi məlumatın açarında istifadəçi ID-si var
- [ ] Redis işləməsə, tətbiq bazadan oxuyub davam edir
- [ ] Hit nisbətini görürsünüz

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find slow or repeated reads, caches with no expiry or size limit, and keys that miss the user or tenant ID
2. PLAN (wait for my approval): choose what to cache, the TTL with jitter, and how one request at a time refills a hot key
3. TEST: expire a hot key under 100 parallel requests and expect one database query, and check that user B never sees user A's data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cache Systems Every Developer Should Know](https://www.youtube.com/watch?v=dGAgxozNWFE) — ByteByteGo, 5:48 (EN)
- ▶ [Кэширование для собеседований по System Design](https://www.youtube.com/watch?v=H1sr4BuOatI) — NowInterview, 35:09 (RU)

**Əlaqəli mövzular:** [Keşin yenilənməsi](cache-invalidation.md) · [CDN (məzmun şəbəkəsi)](cdn.md) · [Edge keşləmə](edge-caching.md) · [Prompt keşi və AI xərci](../../03-ai-systems/prompt-caching-and-cost.md)

---

← [Sorğu limiti](rate-limiting.md) · [Trafik və miqyaslama](README.md) · [Yük balanslaşdırma](load-balancing.md) →
