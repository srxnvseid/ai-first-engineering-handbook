**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/monitoring.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/monitoring.md)

# Monitorinq (Monitoring)

> Sistemin vacib göstəricilərini daim izləmək və normadan çıxanda görmək.

## Sadə izah

Maşının paneli: sürət, yanacaq, temperatur. Mühərrikin hər vintini göstərmir, amma dayanmalı olduğunuzu vaxtında deyir.

## Necə işləyir

1. Dörd əsas siqnal: gecikmə, trafik, xəta faizi, doluluq.
2. Beşincisi biznesdir: saatda neçə sifariş, qeydiyyat, ödəniş.
3. Bir ekranda ən çox 8 qrafik olur.
4. Kənardan yoxlama (uptime) və daxildən ölçmə bir-birini tamamlayır.

## Real ssenari

Serverlər yaşıldır, xəta yoxdur, amma sifariş sayı saatda 60-dan 0-a düşüb: ödəniş düyməsi reklam bloklayıcı ilə gizlənir. Yalnız biznes göstəricisi bunu göstərir.

## Nə vaxt lazımdır

- **Lazımdır:** saytın real istifadəçisi var
- **Hələ lazım deyil:** şəxsi sınaq layihəsi.

## AI burada nəyi səhv edir

- 40 qrafikli panel qurur və heç kim baxmır.
- Yalnız serverə baxır, satışa yox.
- Monitorinqi izlədiyi serverin üstünə qoyur: server sönəndə o da sönür.

## Yoxlama siyahısı

- [ ] Dörd siqnal və bir biznes göstəricisi var
- [ ] Panel bir baxışda anlaşılır
- [ ] Monitorinq ayrı yerdədir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Monitoring" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what is watched today (uptime, errors, latency, traffic, saturation, money flows) and the last three problems nobody noticed
2. PLAN (wait for my approval): propose one dashboard with at most eight charts and the free tools to feed it
3. TEST: cause a small failure and check that it shows within five minutes

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How Prometheus Monitoring works – Prometheus Architecture explained](https://www.youtube.com/watch?v=h4Sl21AKiDg) — TechWorld with Nana, 21:31 (EN)
- ▶ [Prometheus - Все Основы Мониторинга, как всё это работает и зачем он вообще нужен?](https://www.youtube.com/watch?v=oThZ_BEp-6o) — ADV-IT, 19:06 (RU)

**Əlaqəli mövzular:** [Göstəricilər](metrics.md) · [Bildirişlər](alerting.md) · [Sağlamlıq yoxlaması](../02-reliability-and-resilience/health-checks.md) · [Müşahidə olunma](observability.md)

---

[Müşahidə və istismar](README.md) · [Loglama](logging.md) →
