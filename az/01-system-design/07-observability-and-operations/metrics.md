**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/metrics.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/metrics.md)

# Göstəricilər (Metrics)

> Vaxt üzrə toplanan rəqəmlər: say, sürət, ölçü.

## Sadə izah

Həkim hər gün təzyiqi ölçüb dəftərə yazır. Bir ölçü az şey deyir, bir ayın qrafiki isə çox şey.

## Necə işləyir

1. **Sayğac:** yalnız artır (sifariş sayı).
2. **Ölçü (gauge):** artıb-azalır (növbə uzunluğu).
3. **Histoqram:** paylanma (cavab vaxtı), p95 və p99 ondan hesablanır.
4. Etiketlər bölməyə imkan verir: marşrut, status. Etiketin dəyərləri az olmalıdır.

### Kod nümunəsi

```ts
import { Counter, Histogram } from "prom-client";

const orders = new Counter({ name: "orders_total", help: "Orders", labelNames: ["status"] });
const duration = new Histogram({
  name: "http_duration_seconds", help: "Response time",
  labelNames: ["route", "status"],            // few possible values: good
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],    // userId as a label: never
});
```

## Real ssenari

Komanda "AI xərci niyə artdı?" sualına cavab tapa bilmir. `llm_tokens_total` sayğacı `feature` etiketi ilə göstərir ki, xərcin 70%-i heç kimin istifadə etmədiyi avtomatik xülasədədir. Söndürülür.

## Nə vaxt lazımdır

- **Lazımdır:** sualınız "nə qədər?" və "nə vaxtdan?"dırsa
- **Hələ lazım deyil:** "bu istifadəçidə nə oldu?" sualı: ona log cavab verir.

## AI burada nəyi səhv edir

- İstifadəçi ID-sini etiket edir və milyonlarla sıra yaradır.
- Orta vaxtı göstərir, p95-i yox.
- 200 göstərici toplayır, heç birinə baxılmır.

## Yoxlama siyahısı

- [ ] Etiketlərin hər birində az sayda dəyər var
- [ ] Vaxtlar histoqramla ölçülür
- [ ] Hər göstəricinin bir sualı var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Metrics" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list metrics with their type and labels, and mark labels with many values, averages used instead of percentiles, and metrics nobody uses
2. PLAN (wait for my approval): propose a small set per service (rate, errors, duration) and allowed labels
3. TEST: send known traffic and check that counts and percentiles match what was sent

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How Prometheus Monitoring works – Prometheus Architecture explained](https://www.youtube.com/watch?v=h4Sl21AKiDg) — TechWorld with Nana, 21:31 (EN)
- ▶ [Prometheus - Все Основы Мониторинга, как всё это работает и зачем он вообще нужен?](https://www.youtube.com/watch?v=oThZ_BEp-6o) — ADV-IT, 19:06 (RU)

**Əlaqəli mövzular:** [Monitorinq](monitoring.md) · [SLI (ölçülən göstərici)](slis.md) · [p99 gecikmə](../09-networking-and-protocols/p99-latency.md)

---

← [Paylanmış izləmə](distributed-tracing.md) · [Müşahidə və istismar](README.md) · [Bildirişlər](alerting.md) →
