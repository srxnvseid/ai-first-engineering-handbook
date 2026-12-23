**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/README.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/README.md)

# Müşahidə və istismar

> Canlı sistemdə nə baş verdiyini görmək və problemə sakit, qaydalı cavab vermək.

Canlıda sistem sizin gözünüzdən uzaqdır. "Müştəri şikayət etdi" problemdən xəbər tutmağın ən pis yoludur.

Minimum dəst: Sentry (xətalar), bir uptime monitoru, strukturlu loglar və bir səhifəlik "nə etməli" sənədi. Qalanını ehtiyac yarananda əlavə edin.

```mermaid
flowchart LR
A[App] --> M[Göstəricilər: nə qədər?]
A --> L[Loglar: nə baş verdi?]
A --> T[İzlər: harada?]
M --> AL[Bildiriş]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Monitorinq](monitoring.md) | Sistemin vacib göstəricilərini daim izləmək və normadan çıxanda görmək. |
| 2 | [Loglama](logging.md) | Sistemdə baş verənləri axtarıla bilən qeydlər kimi yazmaq. |
| 3 | [Paylanmış izləmə](distributed-tracing.md) | Bir sorğunun bütün xidmətlərdən keçən yolunu və hər addımın vaxtını görmək. |
| 4 | [Göstəricilər](metrics.md) | Vaxt üzrə toplanan rəqəmlər: say, sürət, ölçü. |
| 5 | [Bildirişlər](alerting.md) | Problem olanda düzgün adama, düzgün vaxtda xəbər vermək. |
| 6 | [SLO (hədəf səviyyə)](slos.md) | Xidmətin nə qədər yaxşı işləməli olduğunu rəqəmlə yazmaq. |
| 7 | [SLI (ölçülən göstərici)](slis.md) | İstifadəçinin yaxşı xidmət alıb-almadığını göstərən konkret ölçü. |
| 8 | [Xəta büdcəsi](error-budgets.md) | SLO-nun icazə verdiyi səhv payı və ondan necə istifadə etmək qaydası. |
| 9 | [Müşahidə olunma](observability.md) | Sistemin içində nə baş verdiyini yeni kod yazmadan, bayırdan anlamaq imkanı. |
| 10 | [Canlı mühitdə qəzalar](production-incidents.md) | Canlı sistem istifadəçiyə zərər verəndə kimin, nəyi, hansı sıra ilə etməsi. |
| 11 | [Növbətçilik](on-call.md) | Müəyyən vaxtda problemə kimin cavab verəcəyini əvvəlcədən bilmək. |
| 12 | [Postmortem (qəza təhlili)](postmortems.md) | Qəzadan sonra günahkar axtarmadan nə öyrəndiyinizi yazmaq. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Etiket partlayışı

Göstəriciyə istifadəçi ID-si etiket kimi əlavə olunur, 2 milyon ayrı qrafik yaranır və monitorinq çökür. **Həll:** ID loglara, göstəriciyə yalnız az sayda dəyər.

### Orta rəqəm yalan deyir

Orta cavab 120 ms-dir, amma hər 100 istifadəçidən biri 9 saniyə gözləyir. **Həll:** ortaya yox, p95 və p99-a baxmaq.

### Gecə 40 zəng

CPU 80%-i keçəndə zəng gəlir, istifadəçi isə heç nə hiss etmir. Növbətçi zəngləri söndürür və əsl problemi buraxır. **Həll:** istifadəçinin hiss etdiyi şeyə bildiriş qoymaq.

---

[Əsas səhifə](../../../README.md)
