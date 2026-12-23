**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/p99-latency.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/p99-latency.md)

# p99 gecikmə (p99 latency)

> Ən yavaş 1% sorğunun nə qədər çəkdiyini göstərən rəqəm.

## Sadə izah

Sinifdə 99 şagird imtahanı 1 saata, biri 5 saata yazır. Orta "1 saat 2 dəqiqə"dir və problemi gizlədir. p99 isə "kimsə 5 saat əziyyət çəkir" deyir.

## Necə işləyir

1. Sorğular sürətə görə düzülür.
2. p50 ortadakıdır, p95 — 100-dən 95-i bundan sürətlidir, p99 — 99-u.
3. Bir səhifə 20 sorğu göndərirsə, istifadəçilərin təxminən 18%-i ən azı bir p99 ilə rastlaşır.
4. Serverlərin p99-larını toplayıb ortalamaq olmaz: histoqram birləşdirilir.

```mermaid
xychart-beta
title "Cavab vaxtı, ms"
x-axis ["p50", "orta", "p95", "p99"]
y-axis "ms" 0 --> 4000
bar [90, 210, 700, 3800]
```

## Real ssenari

Orta vaxt 210 ms-dir, hamı razıdır. p99 isə 3,8 saniyədir. Bu 1% kimdir? Ən çox sifarişi olan müştərilər: onların siyahısı uzundur. Yəni ən dəyərli müştəri ən pis xidməti alır.

## Nə vaxt lazımdır

- **Lazımdır:** kifayət qədər sorğu var (gündə minlərlə)
- **Hələ lazım deyil:** gündə 50 sorğu: hər yavaş sorğuya ayrıca baxın.

## AI burada nəyi səhv edir

- Yalnız ortanı göstərir.
- 10 serverin p99-unun ortasını çıxarır.
- Yük testində yalnız uğurlu cavabları ölçür, vaxtı bitənləri yox.

## Yoxlama siyahısı

- [ ] Paneldə p50, p95, p99 var
- [ ] Yavaş 1%-in kim olduğu bilinir
- [ ] Vaxtı bitən sorğular da sayılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "p99 latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find dashboards and targets that use averages, and collect p50, p95 and p99 per route and per user group
2. PLAN (wait for my approval): explain what the slowest 1% have in common (big accounts, cold starts, locks, a country) and propose one fix
3. TEST: compare p99 for the same traffic a week before and a week after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Percentile Tail Latency Explained (95%, 99%) Monitor Backend performance with this metric](https://www.youtube.com/watch?v=3JdQOExKtUY) — Hussein Nasser, 6:15 (EN)
- ▶ [Производительность в System Design: tail latency, throughput и масштабирование](https://www.youtube.com/watch?v=iyxd_wmWnVA) — Mikhail Savin | PHP Backend, 39:43 (RU)

**Əlaqəli mövzular:** [Quyruq gecikməsi](tail-latency.md) · [Göstəricilər](../07-observability-and-operations/metrics.md) · [SLI (ölçülən göstərici)](../07-observability-and-operations/slis.md) · [Gecikmə](latency.md)

---

← [Ötürmə qabiliyyəti](throughput.md) · [Şəbəkə və protokollar](README.md) · [Quyruq gecikməsi](tail-latency.md) →
