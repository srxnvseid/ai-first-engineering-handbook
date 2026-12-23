**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/alerting.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/alerting.md)

# Bildirişlər (Alerting)

> Problem olanda düzgün adama, düzgün vaxtda xəbər vermək.

## Sadə izah

Tüstü siqnalizasiyası hər dəfə çörək qızardanda çalsa, onu söndürərsiniz. Sonra əsl yanğında susar. Bildirişin dəyəri nadir və doğru olmasındadır.

## Necə işləyir

1. Bildiriş istifadəçinin hiss etdiyi problemə qoyulur: xəta faizi, yavaşlıq, dayanmış ödəniş.
2. **Təcili:** gecə də oyadır, dərhal iş tələb edir. **Adi:** səhər baxılır.
3. Mətndə nə baş verdiyi, nə qədər ciddi olduğu və ilk addım yazılır.
4. Heç kimin iş görmədiyi bildiriş silinir.

## Real ssenari

Kanala gündə 120 bildiriş gəlir, hamı onu səssizə alıb. Həqiqi ödəniş dayanması 121-ci mesaj olur və 5 saat görünmür. Komanda 34 qaydanı 5-ə endirir. İndi hər səs diqqət çəkir.

## Nə vaxt lazımdır

- **Lazımdır:** canlı sistemdə 1–3 vacib bildirişdən başlayın
- **Hələ lazım deyil:** heç kim cavab verə bilməyəcəksə: əvvəl növbəni təyin edin.

## AI burada nəyi səhv edir

- CPU və yaddaşa bildiriş qoyur, istifadəçi təsirinə yox.
- Bir dəqiqəlik sıçrayışa zəng edir.
- Mətndə yalnız "Error threshold exceeded" yazır.

## Yoxlama siyahısı

- [ ] Hər bildirişin konkret ilk addımı var
- [ ] Həftəlik təcili bildiriş sayı azdır
- [ ] Bildiriş kanalı özü də yoxlanılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Alerting" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every alert with how often it fired in 30 days and what was done, and mark those with no action
2. PLAN (wait for my approval): keep, change or delete each one, and define severity, channel and a short runbook link
3. TEST: trigger each remaining alert on purpose and check that it reaches the right person with enough detail

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [SRE Golden Signals Explained](https://www.youtube.com/watch?v=-U9E1PhrM3o) — IBM Technology, 5:43 (EN)
- ▶ [11. Метрики бэкенда, мониторинг и алертинг – Иван Цыбулин](https://www.youtube.com/watch?v=MJuIpcN7eWI) — Yandex for Developers, 1:34:55 (RU)

**Əlaqəli mövzular:** [SLO (hədəf səviyyə)](slos.md) · [Növbətçilik](on-call.md) · [Monitorinq](monitoring.md) · [Xəta büdcəsi](error-budgets.md)

---

← [Göstəricilər](metrics.md) · [Müşahidə və istismar](README.md) · [SLO (hədəf səviyyə)](slos.md) →
