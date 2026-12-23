**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/feature-flags.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/feature-flags.md)

# Funksiya açarları (Feature flags)

> Yeni imkanı kodu yenidən yayımlamadan açıb-bağlamağa imkan verən açar.

## Sadə izah

Evdə bütün işıqlar bir düymə ilə yanmır, hər otağın öz açarı var. Mətbəxdə problem olsa, yalnız mətbəxi söndürürsünüz.

## Necə işləyir

1. Kod canlıya söndürülmüş halda çıxır.
2. Açar əvvəl komandaya, sonra istifadəçilərin 5%-nə, sonra hamıya açılır.
3. Problem olanda bir kliklə bağlanır.
4. PostHog, Cloudflare Flagship və LaunchDarkly hazır həllərdir; sadə hal üçün bazada bir cədvəl də olar.

### Kod nümunəsi

```ts
// decided on the server; if the flag service is down, use the safe default
const useNewCheckout = await flags.isEnabled("new-checkout", {
  userId: user.id,
  default: false,
});
return useNewCheckout ? newCheckout(cart) : oldCheckout(cart);
```

## Real ssenari

Yeni AI axtarış bazar günü pis cavablar verməyə başlayır. Açar olmasa, kodu geri qaytarıb yenidən yayımlamaq 15 dəqiqə və noutbuk tələb edir. Açarla telefondan 10 saniyəyə söndürürsünüz.

## Nə vaxt lazımdır

- **Lazımdır:** risk böyükdür, imkan hissə-hissə açılır və ya AI modeli sınanır
- **Hələ lazım deyil:** kiçik mətn dəyişikliyi.

## AI burada nəyi səhv edir

- Köhnə açarları silmir, kod yüz `if`-lə dolur.
- Açarı yalnız brauzerdə yoxlayır, API isə hamı üçün açıqdır.
- Açar xidməti dayananda nə olacağını yazmır.

## Yoxlama siyahısı

- [ ] Hər açarın sahibi və silinmə tarixi var
- [ ] Standart dəyər təhlükəsiz tərəfdir
- [ ] Yoxlama serverdə də var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Feature flags" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list current flags with owner, age and default, and risky features that have no switch
2. PLAN (wait for my approval): choose which features get a flag, the rollout steps, the metric to watch and the removal date
3. TEST: turn the flag service off and check the safe default, then toggle a flag and time how fast users see it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What are Feature Flags?](https://www.youtube.com/watch?v=AJa2B-twtG4) — IBM Technology, 6:40 (EN)
- ▶ [Feature Toggles! Безопасные релизы с фича флагами](https://www.youtube.com/watch?v=3wgp4Y9f4aY) — Константин Козловский, 14:58 (RU)

**Əlaqəli mövzular:** [Kanareyka yayımı](canary-releases.md) · [Geri qaytarma](rollbacks.md) · [CI/CD](ci-cd.md)

---

← [Xidmətlərin tapılması](service-discovery.md) · [Yerləşdirmə və CI/CD](README.md) · [Mavi-yaşıl yayım](blue-green-deployments.md) →
