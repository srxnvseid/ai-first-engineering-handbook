**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/error-budgets.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/error-budgets.md)

# Xəta büdcəsi (Error budgets)

> SLO-nun icazə verdiyi səhv payı və ondan necə istifadə etmək qaydası.

## Sadə izah

Aylıq cib xərcliyi: 100 manat. Ayın 5-də 90-nı xərcləmisinizsə, ay sonuna qədər ehtiyatlı olursunuz. Pul qalıbsa, risk etmək olar.

## Necə işləyir

1. SLO 99,9%-dirsə, büdcə 0,1%-dir: ayda təxminən 43 dəqiqə.
2. Hər xəta və dayanma büdcədən çıxılır.
3. Büdcə varsa, sürətlə yeni imkan çıxarırsınız.
4. Bitibsə, bir müddət yalnız etibarlılıq işi görülür.

## Real ssenari

Satış yeni imkan istəyir, texniki komanda "dayanın" deyir, hər həftə mübahisə. Büdcə qaydasından sonra sual rəqəmlə həll olunur: ayın 12-də büdcənin 80%-i gedib, deməli bu həftə yavaş sorğular düzəldilir.

## Nə vaxt lazımdır

- **Lazımdır:** SLO var və yayım sürəti barədə mübahisə gedir
- **Hələ lazım deyil:** komanda 1–2 nəfərdir.

## AI burada nəyi səhv edir

- Büdcəni hesablayır, bitəndə nə ediləcəyini yazmır.
- Büdcənin tam işlənməməsini uğur sayır: bəlkə də çox ehtiyatlısınız.
- Yalnız ayın sonunda baxır.

## Yoxlama siyahısı

- [ ] Qayda bir səhifədir və rəhbərlik razıdır
- [ ] Sürətli yanma üçün bildiriş var
- [ ] Son iki ayda ən azı bir qərara təsir edib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Error budgets" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compute the budget for each SLO, what used it in the last 30 days, and what the team does today when it runs out
2. PLAN (wait for my approval): write a one-page policy with burn-rate alerts and what is paused at which level
3. TEST: replay the last two months and check that the policy would have changed the right decisions

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [SLO vs SLI vs SLA vs Error Budget – Google SRE in Plain English](https://www.youtube.com/watch?v=Akri1BlGp10) — Tech Tutorials with Piyush, 19:15 (EN)
- ▶ [Error Budget: зачем продукту бюджет ошибок? – «В SREду на кухне» – AvitoTech](https://www.youtube.com/watch?v=pz0QkReLxMY) — AvitoTech, 44:15 (RU)

**Əlaqəli mövzular:** [SLO (hədəf səviyyə)](slos.md) · [Kanareyka yayımı](../06-deployment-and-cicd/canary-releases.md) · [Postmortem (qəza təhlili)](postmortems.md)

---

← [SLI (ölçülən göstərici)](slis.md) · [Müşahidə və istismar](README.md) · [Müşahidə olunma](observability.md) →
