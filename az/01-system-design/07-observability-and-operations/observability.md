**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/observability.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/observability.md)

# Müşahidə olunma (Observability)

> Sistemin içində nə baş verdiyini yeni kod yazmadan, bayırdan anlamaq imkanı.

## Sadə izah

Monitorinq "qızdırma var" deyir. Müşahidə olunma isə həkimə qan analizi, rentgen və tarixçə verir ki, səbəbi tapsın, hətta xəstəliyi ilk dəfə görsə də.

## Necə işləyir

1. Üç mənbə birləşir: göstəricilər, loglar, izlər.
2. Onları ortaq nömrə (`trace_id`, `request_id`) bağlayır.
3. Yeni sual verə bilirsiniz: "yalnız iOS 18-də, yalnız Gəncədən, yalnız böyük səbətlə?"
4. Sentry + PostHog + loglar kiçik komandaya bəs edir.

## Real ssenari

"Bəzən sayt işləmir" şikayəti. Monitorinqdə hər şey yaşıldır. Hadisələri brauzer, ölkə və səbət ölçüsünə görə bölüb görürsünüz ki, xəta yalnız 40-dan çox məhsulu olan səbətlərdə çıxır: URL çox uzundur.

## Nə vaxt lazımdır

- **Lazımdır:** xətalar mürəkkəbdir və səbəb aydın olmur
- **Hələ lazım deyil:** sadə sayt: xəta izləmə və uptime kifayətdir.

## AI burada nəyi səhv edir

- Alət almağı müşahidə olunma sayır, halbuki sahələr boşdur.
- Üç ayrı alət qurur, aralarında ortaq nömrə yoxdur.
- Hər şeyi yığır və faktura serverdən baha olur.

## Yoxlama siyahısı

- [ ] Bildirişdən ize, izdən loga bir klik var
- [ ] Hər hadisədə versiya, ölkə, cihaz var
- [ ] Aylıq xərc limiti qoyulub

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Observability" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the last three hard-to-explain problems and list which question could not be answered from existing data
2. PLAN (wait for my approval): propose the smallest additions (fields, IDs, traces) that would answer them and what to stop collecting
3. TEST: let someone who did not write the code find a planted fault using only the tools, and time it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Observability vs. APM vs. Monitoring](https://www.youtube.com/watch?v=CAQ_a2-9UOI) — IBM Technology, 9:41 (EN)
- ▶ [Наблюдаемость на максималках: говорим про главные тренды Observability](https://www.youtube.com/watch?v=zG_Wis09RjU) — 404 seconds, 6:50 (RU)

**Əlaqəli mövzular:** [Monitorinq](monitoring.md) · [Loglama](logging.md) · [Göstəricilər](metrics.md) · [Paylanmış izləmə](distributed-tracing.md)

---

← [Xəta büdcəsi](error-budgets.md) · [Müşahidə və istismar](README.md) · [Canlı mühitdə qəzalar](production-incidents.md) →
