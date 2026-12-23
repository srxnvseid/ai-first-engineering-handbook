**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/README.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/README.md)

# Etibarlılıq və dözümlülük

> Bir hissə sınanda bütün sistemin dayanmaması üçün lazım olan qaydalar.

Hər xarici xidmət nə vaxtsa işləməyəcək: ödəniş, SMS, AI modeli, baza. Sual "sınacaqmı?" yox, "sınanda istifadəçi nə görəcək?" sualıdır.

Burada gözləməyə hədd qoymağı, düzgün təkrar etməyi, ikiqat ödənişin qarşısını almağı və məlumatı geri qaytarmağı öyrənirsiniz.

```mermaid
flowchart LR
A[Sorğu] --> T[Timeout] --> R[Retry + backoff] --> CB[Circuit breaker] --> F[Ehtiyat cavab]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Dövrə açarı](circuit-breakers.md) | İşləməyən xidmətə müraciəti müvəqqəti dayandırıb dərhal ehtiyat cavab vermək. |
| 2 | [Vaxt limiti](timeouts.md) | Cavabı nə qədər gözləyəcəyinizə əvvəlcədən hədd qoymaq. |
| 3 | [Təkrar cəhdlər](retries.md) | Müvəqqəti xətadan sonra sorğunu yenidən göndərmək. |
| 4 | [Artan fasilə](exponential-backoff.md) | Hər uğursuz cəhddən sonra gözləmə vaxtını artırmaq və ona təsadüfi hissə əlavə etmək. |
| 5 | [İdempotentlik](idempotency.md) | Eyni əməliyyat bir neçə dəfə göndərilsə də, nəticənin bir dəfəlik olması. |
| 6 | [Sağlamlıq yoxlaması](health-checks.md) | Xidmətin işlədiyini bildirən kiçik ünvan və onu müntəzəm yoxlayan sistem. |
| 7 | [Liveness və readiness yoxlamaları](liveness-and-readiness-probes.md) | Kubernetes-in iki sualı: "Proses yaşayır?" və "Hazırda iş görə bilir?" |
| 8 | [Ehtiyata keçid](failover.md) | Əsas hissə dayananda işi hazır ehtiyata ötürmək. |
| 9 | [Fəlakətdən bərpa](disaster-recovery.md) | Ən pis gündən sonra sistemi necə və nə qədər vaxta geri qaytaracağınızın yazılı planı. |
| 10 | [Ehtiyat nüsxələr](backups.md) | Məlumatın ayrı yerdə saxlanan və geri qaytarıla bilən surəti. |
| 11 | [Xaos mühəndisliyi](chaos-engineering.md) | Sistemi nəzarət altında qəsdən sındırıb zəif yerləri istifadəçidən əvvəl tapmaq. |
| 12 | [Çoxregionlu yerləşdirmə](multi-region-deployments.md) | Sistemi bir neçə coğrafi bölgədə işlətmək: sürət, dözümlülük və ya qanun üçün. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Təkrar sorğu fırtınası

Ödəniş xidməti 2 saniyə yavaşlayır. Hər mobil tətbiq dərhal 3 dəfə təkrar edir, yük 4 qat artır və xidmət tam çökür. **Həll:** artan və təsadüfi fasilə, üstəgəl circuit breaker.

### Eyni sifarişə iki ödəniş

İnternet kəsilir, müştəri "Ödə" düyməsini yenidən basır və kartdan iki dəfə pul çıxır. **Həll:** hər ödəniş cəhdi üçün bir idempotentlik açarı.

### Özünü söndürən klaster

Liveness yoxlaması bazaya da baxır. Baza 10 saniyə yavaşlayanda Kubernetes bütün sağlam serverləri yenidən başladır. **Həll:** liveness yalnız prosesin özünü yoxlayır.

---

[Əsas səhifə](../../../README.md)
