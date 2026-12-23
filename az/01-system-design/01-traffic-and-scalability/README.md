**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/README.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/README.md)

# Trafik və miqyaslama

> İstifadəçi sayı artanda tətbiqin yavaşlamaması və çökməməsi üçün lazım olan mövzular.

Tətbiqlər çox vaxt məntiq səhvindən yox, eyni anda gələn sorğuların çoxluğundan çökür. 10 nəfərlə işləyən kod 10 000 nəfərlə bazanı boğa bilər.

Bu bölmədə sıra ilə öyrənirsiniz: sorğunu necə məhdudlaşdırmaq, təkrar işi necə aradan qaldırmaq, yükü necə bölmək və güc çatmayanda nə etmək.

```mermaid
flowchart LR
U[İstifadəçi] --> CDN --> LB[Load balancer] --> A1[App 1] & A2[App 2]
A1 & A2 --> C[(Cache)]
C -.miss.-> DB[(Database)]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Sorğu limiti](rate-limiting.md) | Bir istifadəçinin müəyyən vaxtda neçə sorğu göndərə biləcəyini məhdudlaşdırmaq. |
| 2 | [Keşləmə](caching.md) | Tez-tez lazım olan nəticəni yaxında saxlamaq ki, onu hər dəfə yenidən hesablamayasınız. |
| 3 | [Yük balanslaşdırma](load-balancing.md) | Gələn sorğuları bir neçə server arasında bölmək. |
| 4 | [Tərs proksi](reverse-proxies.md) | Serverlərin qarşısında duran və bütün sorğuları ilk qəbul edən vasitəçi. |
| 5 | [API şlüzü](api-gateways.md) | Bütün API sorğularının keçdiyi tək giriş: kimlik yoxlaması, limit və log bir yerdə. |
| 6 | [CDN (məzmun şəbəkəsi)](cdn.md) | Faylların surətini dünyanın müxtəlif yerlərində saxlayan və istifadəçiyə ən yaxınından verən şəbəkə. |
| 7 | [Edge keşləmə](edge-caching.md) | Yalnız faylları yox, API cavablarını və səhifələri də istifadəçiyə yaxın nöqtədə hazır saxlamaq. |
| 8 | [Keşin yenilənməsi](cache-invalidation.md) | Əsas məlumat dəyişəndə keşdəki köhnə surəti silmək və ya yeniləmək. |
| 9 | [Avtomatik miqyaslama](autoscaling.md) | Yük artanda server sayını avtomatik artırmaq, azalanda azaltmaq. |
| 10 | [Üfüqi miqyaslama](horizontal-scaling.md) | Bir güclü server əvəzinə eyni işi görən bir neçə server işlətmək. |
| 11 | [Şaquli miqyaslama](vertical-scaling.md) | Serveri dəyişmədən ona daha çox CPU, yaddaş və ya disk vermək. |
| 12 | [Əks təzyiq](backpressure.md) | Sistem çatdırmayanda yeni işi yavaşlatmaq və ya qəbul etməmək, səssizcə çökmək əvəzinə. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Gecə yarısı keş çökməsi

Bütün keş açarlarının vaxtı eyni saniyədə bitir, minlərlə sorğu birdən bazaya gedir və sayt 45 dəqiqə açılmır. **Həll:** hər açara təsadüfi əlavə vaxt vermək və eyni açar üçün bazaya yalnız bir sorğu buraxmaq.

### Özü ilə danışan bot

AI bot avtomatik cavab yazan e-poçta cavab verir, o da bota. 18 saatda 400 000 LLM sorğusu və on minlərlə dollar hesab yaranır. **Həll:** istifadəçi başına həm sorğu, həm token limiti.

### Yaddaşı dolan növbə işçiləri

Kampaniya günü video emal edən işçilər eyni anda yüzlərlə faylı yaddaşa yükləyir və dayanmadan yenidən başlayır. **Həll:** hər işçiyə eyni anda ən çox 2 tapşırıq vermək (backpressure).

## Azərbaycanca video

- ▶ [Bulud Texnologiyası Nədir ? (What is cloud computing ?) ⚙️](https://www.youtube.com/watch?v=rdkW_t4dGE8) — Technomen, 4:54

---

[Əsas səhifə](../../../README.md)
