**Azərbaycanca** · [English](../../../en/01-system-design/08-security/csrf.md) · [Русский](../../../ru/01-system-design/08-security/csrf.md)

# CSRF (sizin adınızdan sorğu)

> Başqa saytın sizin açıq sessiyanızla sizin adınızdan əməliyyat göndərməsi.

## Sadə izah

Bankda sizi tanıyırlar. Kimsə sizə imzalamaq üçün vərəq uzadır: "sorğudur". Vərəqin altında pul köçürmə əmri var, bank isə imzanıza inanır.

## Necə işləyir

1. Siz `bank.az`-a daxil olmusunuz, brauzer kukini saxlayır.
2. Başqa sayt gizli forma ilə `bank.az`-a sorğu göndərir.
3. Brauzer kukini avtomatik əlavə edə bilər.
4. Qorunma: `SameSite` kuki, `Origin` yoxlaması, forma tokeni.

### Kod nümunəsi

```ts
// 1. Browsers do not send this cookie from other sites' forms
res.cookie("session", id, { httpOnly: true, secure: true, sameSite: "lax" });

// 2. State-changing requests must come from our own site
if (req.method !== "GET" && req.headers.origin !== "https://example.az") {
  return res.status(403).end();
}
```

## Real ssenari

Tətbiqdə hesab silmə `GET /account/delete` ünvanındadır. Kimsə foruma şəkil əvəzinə bu ünvanı qoyur. Səhifəni açan daxil olmuş istifadəçilərin hesabı silinir. Dəyişiklik edən iş heç vaxt `GET` olmamalıdır.

## Nə vaxt lazımdır

- **Lazımdır:** sessiya kukidə saxlanır
- **Hələ lazım deyil:** API yalnız `Authorization` başlığı ilə işləyir.

## AI burada nəyi səhv edir

- Məlumat dəyişən əməliyyatı `GET` ilə yazır.
- `SameSite=None` qoyur ki, "işləsin", əlavə qoruma isə yazmır.
- CORS-un CSRF-dən tam qoruduğunu düşünür.

## Yoxlama siyahısı

- [ ] Kukilər `SameSite=Lax` və ya `Strict`-dir
- [ ] Dəyişiklik edən `GET` yoxdur
- [ ] Vacib işdə parol və ya kod yenidən soruşulur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "CSRF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list cookie-authenticated actions that change data and mark those done with GET or with no origin check
2. PLAN (wait for my approval): propose SameSite, an origin check or token, and re-entering the password for critical actions
3. TEST: from another local address submit a hidden form and expect 403, then check that the normal form still works

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cross Site Request Forgery - Computerphile](https://www.youtube.com/watch?v=vRBihr41JTo) — Computerphile, 9:20 (EN)
- ▶ [ВСЁ Что нужно знать о БЕЗОПАСНОСТИ Фронтенд разработчику (XSS, CSRF)](https://www.youtube.com/watch?v=ZFzn2AQPwRA) — Владилен Минин, 17:23 (RU)

**Əlaqəli mövzular:** [XSS (saytda yad skript)](xss.md) · [CORS](cors.md) · [OAuth](oauth.md)

---

← [SSRF (serverin aldadılması)](ssrf.md) · [Təhlükəsizlik](README.md) · [Açarların idarəsi](secrets-management.md) →
