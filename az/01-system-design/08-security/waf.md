**Azərbaycanca** · [English](../../../en/01-system-design/08-security/waf.md) · [Русский](../../../ru/01-system-design/08-security/waf.md)

# WAF (veb tətbiq qalxanı)

> Saytın qarşısında duran və şübhəli sorğuları içəri buraxmayan süzgəc.

## Sadə izah

Hava limanında skaner: çantada bıçaq görünürsə, keçmirsiniz. Skaner hər şeyi tutmur, ona görə təyyarənin qapısı da ayrıca qorunur.

## Necə işləyir

1. Hər sorğu qaydalarla tutuşdurulur: məlum hücum nümunələri, pis botlar, ölkə.
2. Uyğun gələn bloklanır və ya sınaqdan keçirilir.
3. Yeni boşluq çıxanda hazır qaydalar bir neçə saata yenilənir.
4. Cloudflare, AWS WAF və Vercel Firewall bunu verir.

## Real ssenari

WordPress eklentisində boşluq elan olunur. Yeniləmə iki gün çəkir, botlar isə bir saata axtarmağa başlayır. WAF-ın hazır qaydası bu iki günü qazandırır. Bu, vaxtdır, həll deyil.

## Nə vaxt lazımdır

- **Lazımdır:** açıq giriş, ödəniş və ya admin səhifəsi var
- **Hələ lazım deyil:** yalnız daxili şəbəkədə işləyən alət.

## AI burada nəyi səhv edir

- WAF-ı kod düzəlişinin əvəzi sayır.
- Serverin əsl IP-sini açıq qoyur və hücumçu WAF-dan yan keçir.
- Qaydaları dərhal bloklama rejimində yandırır və real müştərini kəsir.

## Yoxlama siyahısı

- [ ] Server yalnız CDN-dən gələn trafiki qəbul edir
- [ ] Yeni qaydalar əvvəl izləmə rejimində sınanır
- [ ] Səhv bloklananlar yoxlanılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "WAF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list public routes, current rules and what they blocked in 30 days, including wrongly blocked users
2. PLAN (wait for my approval): propose managed rules in log mode first, stricter rules for login, admin and AI routes, and hiding the origin server address
3. TEST: send harmless test patterns to your own site and check blocking, logging and that normal checkout still works

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is a Web Application Firewall (WAF)?](https://www.youtube.com/watch?v=p8CQcF_9280) — F5 DevCentral Community, 10:04 (EN)
- ▶ [Как устроен один из крупнейших российских WAF  / Денис Кораблев (Positive Technologies)](https://www.youtube.com/watch?v=gWOH2GYI4EE) — HighLoad Channel, 37:20 (RU)

**Əlaqəli mövzular:** [DDoS qorunması](ddos-protection.md) · [Sorğu limiti](../01-traffic-and-scalability/rate-limiting.md) · [SQL inyeksiyası](sql-injection.md)

---

← [Ötürülən məlumatın şifrələnməsi](encryption-in-transit.md) · [Təhlükəsizlik](README.md) · [DDoS qorunması](ddos-protection.md) →
