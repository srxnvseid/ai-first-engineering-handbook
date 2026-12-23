**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/edge-caching.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/edge-caching.md)

# Edge keşləmə (Edge caching)

> Yalnız faylları yox, API cavablarını və səhifələri də istifadəçiyə yaxın nöqtədə hazır saxlamaq.

## Sadə izah

CDN mağazada hazır çörək satır. Edge isə mağazanın içində kiçik mətbəxdir: sadə yeməyi elə orada hazırlayır, zavoda sorğu göndərmir.

## Necə işləyir

1. Kiçik kod (Worker, Edge Function) yüzlərlə şəhərdə işləyir.
2. Sorğu gələndə keş açarına baxır: URL, dil, ölkə.
3. Cavab varsa, qaytarır; yoxdursa, əsas serverdən alır və saxlayır.
4. `stale-while-revalidate` köhnə cavabı dərhal verir, təzəsini isə arxa planda gətirir.

### Kod nümunəsi

```ts
// Cloudflare Worker: cache a public API answer close to the user for 60 seconds
export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    const cache = caches.default;
    const hit = await cache.match(req);
    if (hit) return hit;

    const res = await fetch(`${env.API}/products`);
    const copy = new Response(res.body, res);
    copy.headers.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    ctx.waitUntil(cache.put(req, copy.clone()));
    return copy;
  },
};
```

## Real ssenari

Xəbər saytının "son xəbərlər" API-si Frankfurtdadır və Bakıdan 180 ms çəkir. Cavab hamı üçün eynidir, dəqiqədə bir dəfə dəyişir. Worker onu 60 saniyə saxlayır: istifadəçi 20 ms-ə alır, əsas server isə dəqiqədə minlərlə yox, bir neçə sorğu görür.

## Nə vaxt lazımdır

- **Lazımdır:** cavab çox istifadəçi üçün eynidir və sürət vacibdir
- **Hələ lazım deyil:** cavab hər istifadəçi üçün fərqlidir və bazaya çoxlu müraciət edir: kodu bazanın yanında saxlayın.

## AI burada nəyi səhv edir

- Edge funksiyasından uzaqdakı bazaya ardıcıl beş sorğu göndərir. Hər biri okeanı keçir və nəticə daha yavaş olur.
- Keş açarına dili əlavə etmir, rus istifadəçi azərbaycanca səhifə görür.
- Node.js-ə məxsus kitabxana istifadə edir və o, edge mühitində işləmir.

## Yoxlama siyahısı

- [ ] Keş açarında dil və ölkə kimi fərqlər var
- [ ] Bazaya çox müraciət edən kod bazanın regionundadır
- [ ] Köhnə cavabın nə qədər göstərilə biləcəyi yazılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Edge caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find public API answers and pages recomputed for every visitor, and responses that vary by cookie, language or country
2. PLAN (wait for my approval): choose what runs at the edge, the cache key, and stale-while-revalidate times
3. TEST: compare response time from two regions before and after, and check that two languages never share a cache entry

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cloudflare Workers Explained](https://www.youtube.com/watch?v=WDhruDqb5nM) — Cloudflare Developers, 5:23 (EN)

**Əlaqəli mövzular:** [CDN (məzmun şəbəkəsi)](cdn.md) · [Keşləmə](caching.md) · [Soyuq başlanğıc](../10-cost-and-serverless/cold-starts.md) · [Gecikmə](../09-networking-and-protocols/latency.md)

---

← [CDN (məzmun şəbəkəsi)](cdn.md) · [Trafik və miqyaslama](README.md) · [Keşin yenilənməsi](cache-invalidation.md) →
