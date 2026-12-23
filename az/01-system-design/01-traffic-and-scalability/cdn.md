**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/cdn.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/cdn.md)

# CDN (məzmun şəbəkəsi)

> Faylların surətini dünyanın müxtəlif yerlərində saxlayan və istifadəçiyə ən yaxınından verən şəbəkə.

## Sadə izah

Çörək zavodu bir dənədir, amma çörəyi zavoddan yox, məhəllə mağazasından alırsınız. CDN şəkil və skriptlər üçün həmin məhəllə mağazasıdır.

## Necə işləyir

1. DNS istifadəçini ən yaxın CDN nöqtəsinə yönəldir.
2. Fayl orada varsa, dərhal verilir.
3. Yoxdursa, CDN onu bir dəfə əsas serverdən gətirir və saxlayır.
4. Nə qədər saxlanacağını `Cache-Control` başlığı deyir.
5. CDN həm də hücumların bir hissəsini özündə saxlayır.

```mermaid
flowchart LR
B[Bakı] --> E1[Yaxın CDN nöqtəsi]
E1 -->|var: 15 ms| B
E1 -. yoxdur: bir dəfə .-> O[Origin, Frankfurt]
```

## Real ssenari

Saytın serveri Frankfurtdadır, istifadəçilər Bakı və Gəncədə. Əsas şəkil 2 MB-dır və 1,5 saniyəyə yüklənir. Şəkil WebP-yə çevrilir (180 KB) və CDN-dən verilir: 0,2 saniyə. Serverin trafiki də on dəfə azalır, çünki şəkillər ona çatmır.

## Nə vaxt lazımdır

- **Lazımdır:** istənilən açıq sayt üçün: Cloudflare-in pulsuz planı kifayətdir
- **Hələ lazım deyil:** yalnız ofis şəbəkəsində işləyən daxili sistem.

## AI burada nəyi səhv edir

- Şəxsi səhifəyə `public` keş başlığı qoyur və bir istifadəçinin kabineti başqasına görünə bilər.
- Fayl adını dəyişmədən yeniləyir, istifadəçilər həftələrlə köhnə CSS görür.
- Böyük videonu layihənin qovluğuna qoyur, R2 və ya Stream kimi xidmət əvəzinə.

## Yoxlama siyahısı

- [ ] Şəkil və skriptlər CDN-dən gəlir
- [ ] Fayl adlarında versiya (hash) var
- [ ] Şəxsi səhifələrdə `Cache-Control: private, no-store` var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "CDN" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list images, fonts, scripts and video served by the app server, missing Cache-Control headers and private pages that could be cached
2. PLAN (wait for my approval): choose cache headers per file type, versioned file names and what must never be cached
3. TEST: request a file twice and expect a cache hit header, and check that a logged-in page returns private or no-store

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What Is A CDN? How Does It Work?](https://www.youtube.com/watch?v=RI9np1LWzqw) — ByteByteGo, 4:24 (EN)

**Əlaqəli mövzular:** [Edge keşləmə](edge-caching.md) · [Keşin yenilənməsi](cache-invalidation.md) · [Gecikmə](../09-networking-and-protocols/latency.md) · [DNS](../09-networking-and-protocols/dns.md)

---

← [API şlüzü](api-gateways.md) · [Trafik və miqyaslama](README.md) · [Edge keşləmə](edge-caching.md) →
