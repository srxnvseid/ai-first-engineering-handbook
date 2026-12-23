**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/slos.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/slos.md)

# SLO (hədəf səviyyə) (SLOs)

> Xidmətin nə qədər yaxşı işləməli olduğunu rəqəmlə yazmaq.

## Sadə izah

Pizza "tez gəlir" demir, "sifarişlərin 95%-i 40 dəqiqəyə çatır" deyir. Bu, ölçülə bilən vəddir. 100% vəd etmir, çünki yağış da, tıxac da olur.

## Necə işləyir

1. **SLI** ölçüdür: uğurlu ödənişlərin faizi.
2. **SLO** hədəfdir: 30 gündə 99,5%.
3. **SLA** müştəri ilə müqavilədir, pozulanda cərimə olur.
4. 99,9% ayda təxminən 43 dəqiqə, 99,99% isə 4 dəqiqə dayanma deməkdir.

## Real ssenari

Rəhbər "heç vaxt dayanmasın" deyir. Komanda qiymətləri göstərir: 99,9% indiki qurğu ilə mümkündür, 99,99% isə ikinci region və gecə növbəsi istəyir, aylıq xərc 4 dəfə artır. Rəhbər 99,9%-i seçir.

## Nə vaxt lazımdır

- **Lazımdır:** komanda "sürət, yoxsa etibarlılıq?" mübahisəsi edir
- **Hələ lazım deyil:** məhsulun hələ istifadəçisi yoxdur.

## AI burada nəyi səhv edir

- Hədəfi 99,999% yazır, səbəb göstərmir.
- Hədəfi server üçün qoyur, istifadəçinin yolu üçün yox.
- Heç ölçmədən hədəf təyin edir.

## Yoxlama siyahısı

- [ ] Hədəf real ölçüyə əsaslanır
- [ ] Müddət yazılıb (30 gün)
- [ ] Pozulanda nə ediləcəyi razılaşdırılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "SLOs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the user journeys that matter most and what they achieved over the last 30 days
2. PLAN (wait for my approval): propose one or two SLOs per journey with window, measuring point and owner, slightly below what is really achieved
3. TEST: replay last month's incidents against them and check that painful ones break the target and harmless ones do not

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [SLO vs SLI vs SLA vs Error Budget – Google SRE in Plain English](https://www.youtube.com/watch?v=Akri1BlGp10) — Tech Tutorials with Piyush, 19:15 (EN)
- ▶ [Лекторий по SRE: SLA, SLO, SLI](https://www.youtube.com/watch?v=saPCQqejo7M) — Т-Образование, 39:44 (RU)

**Əlaqəli mövzular:** [SLI (ölçülən göstərici)](slis.md) · [Xəta büdcəsi](error-budgets.md) · [Bildirişlər](alerting.md)

---

← [Bildirişlər](alerting.md) · [Müşahidə və istismar](README.md) · [SLI (ölçülən göstərici)](slis.md) →
