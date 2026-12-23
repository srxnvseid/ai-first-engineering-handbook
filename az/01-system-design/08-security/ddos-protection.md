**Azərbaycanca** · [English](../../../en/01-system-design/08-security/ddos-protection.md) · [Русский](../../../ru/01-system-design/08-security/ddos-protection.md)

# DDoS qorunması (DDoS protection)

> Saytı saxta sorğularla boğmaq cəhdlərinə davam gətirmək.

## Sadə izah

Kafeyə 500 nəfər girib heç nə almadan bütün masaları tutur. Əsl müştərilər çöldə qalır. Qapıda ayrı-seçki edən və böyük zalı olan biri lazımdır.

## Necə işləyir

1. **Şəbəkə səviyyəsi:** nəhəng trafik xətti doldurur; bunu Cloudflare kimi böyük şəbəkə udur.
2. **Tətbiq səviyyəsi:** az, amma ağır sorğular serveri yorur; bunu limit, keş və bot yoxlaması dayandırır.
3. Serverless-də server çökmür, hesab böyüyür. Buna "cüzdan hücumu" deyilir.
4. Ona görə xərc limiti də müdafiədir.

## Real ssenari

Rəqib axtarış səhifəsinə saniyədə 300 sorğu göndərir, hərəsi 800 ms SQL işlədir. Trafik kiçikdir, sayt isə ölüb. Axtarışa IP limiti və 30 saniyəlik keş qoymaq 10 dəqiqəyə saytı qaytarır.

## Nə vaxt lazımdır

- **Lazımdır:** hər açıq sayt üçün, ən azı pulsuz Cloudflare
- **Hələ lazım deyil:** yerli layihə.

## AI burada nəyi səhv edir

- Müdafiəni serverin öz kodunda yazır: trafik artıq xətti doldurub.
- Serverin IP-sini DNS tarixçəsində açıq qoyur.
- Pullu API-lərə xərc həddi qoymağı demir.

## Yoxlama siyahısı

- [ ] DNS Cloudflare və ya oxşar xidmətin arxasındadır
- [ ] Ağır səhifələrdə ayrıca limit var
- [ ] Bütün pullu xidmətlərdə büdcə bildirişi var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "DDoS protection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find what an attacker could make expensive (search, login, AI, image resizing, open origin address) and services billed per use with no cap
2. PLAN (wait for my approval): propose CDN in front, limits, caching, spending alerts and an "under attack" checklist
3. TEST: run an agreed load test on your own staging only and check that limits hold and costs stay below the cap

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [DDoS Attack Explained](https://www.youtube.com/watch?v=ilhGh9CEIwM) — PowerCert Animated Videos, 5:43 (EN)

**Əlaqəli mövzular:** [WAF (veb tətbiq qalxanı)](waf.md) · [Sorğu limiti](../01-traffic-and-scalability/rate-limiting.md) · [CDN (məzmun şəbəkəsi)](../01-traffic-and-scalability/cdn.md) · [Xərcin azaldılması](../10-cost-and-serverless/cost-optimization.md)

---

← [WAF (veb tətbiq qalxanı)](waf.md) · [Təhlükəsizlik](README.md) · [CORS](cors.md) →
