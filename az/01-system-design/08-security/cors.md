**Azərbaycanca** · [English](../../../en/01-system-design/08-security/cors.md) · [Русский](../../../ru/01-system-design/08-security/cors.md)

# CORS

> Brauzerə "hansı başqa saytlar bu API-nin cavabını oxuya bilər?" sualının cavabını vermək.

## Sadə izah

Qəbul masasında siyahı var: "Bu üç şirkətin nümayəndəsinə sənəd vermək olar". Siyahıda olmayan gəlir, sual verir, amma cavabı ona vermirlər.

## Necə işləyir

1. Brauzer sorğuya `Origin` əlavə edir.
2. Server icazəli ünvanı `Access-Control-Allow-Origin` ilə bildirir.
3. Bəzi sorğulardan əvvəl brauzer `OPTIONS` ilə icazə soruşur (preflight).
4. İcazə yoxdursa, brauzer cavabı saytın kodundan gizlədir. Skript və Postman üçün isə bu qayda yoxdur.

### Kod nümunəsi

```ts
const allowed = new Set(["https://example.az", "https://admin.example.az"]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowed.has(origin)) {          // exact match, never "contains"
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    return res.status(204).end();
  }
  next();
});
```

## Real ssenari

"CORS error" görünür, AI `*` qoymağı deyir, sonra kuki işləmir, AI gələn `Origin`-i olduğu kimi qaytarır. İndi hər şey işləyir, amma istənilən sayt istifadəçinin adından API-ni oxuya bilir. Düzgün cavab üç sətirlik dəqiq siyahıdır.

## Nə vaxt lazımdır

- **Lazımdır:** ön tərəf və API fərqli domenlərdədir
- **Hələ lazım deyil:** eyni domendədirlər: CORS lazım deyil, ən sadə yol budur.

## AI burada nəyi səhv edir

- Gələn `Origin`-i yoxlamadan geri yazır.
- `endsWith("example.az")` ilə yoxlayır: `evilexample.az` da keçir.
- CORS-u giriş yoxlaması sayır.

## Yoxlama siyahısı

- [ ] Dəqiq siyahı var, mühitlərə görə ayrıdır
- [ ] `Vary: Origin` var
- [ ] API giriş və icazəni ayrıca yoxlayır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "CORS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list CORS settings per route and mark reflected origins, wildcards, loose matching and missing Vary
2. PLAN (wait for my approval): propose an exact list per environment and which routes need credentials
3. TEST: send requests with an allowed, an unknown and a look-alike origin and check the headers of each answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [CORS in 100 Seconds](https://www.youtube.com/watch?v=4KHiSt0oLJ0) — Fireship, 2:31 (EN)
- ▶ [Что такое CORS за 10 минут](https://www.youtube.com/watch?v=meBaGIcOE2A) — Listen IT, 10:41 (RU)

**Əlaqəli mövzular:** [CSRF (sizin adınızdan sorğu)](csrf.md) · [XSS (saytda yad skript)](xss.md) · [İcazələrin idarəsi (IAM)](iam.md)

---

← [DDoS qorunması](ddos-protection.md) · [Təhlükəsizlik](README.md)
