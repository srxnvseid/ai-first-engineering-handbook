**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/README.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/README.md)

# Verilənlər bazası

> Məlumatı sürətli oxumaq, itirməmək və cədvəlləri dayanmadan dəyişmək.

Kodunuzu yenidən yaza bilərsiniz, itən məlumatı isə yox. Tətbiqlərin çoxunda ilk ciddi yavaşlama da bazadan gəlir.

Sıra ilə gedin: əvvəl indeks və sorğular, sonra bağlantılar, yalnız ehtiyac olanda replika və bölmə. Layihələrin böyük hissəsinə bir yaxşı qurulmuş Postgres illərlə bəs edir.

```mermaid
flowchart LR
A[App] --> P[Bağlantı hovuzu]
P -->|yazma| M[(Primary)]
P -->|oxuma| R[(Replica)]
M -->|WAL| R
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [İndekslər](database-indexing.md) | Bazanın bütün cədvəli oxumadan lazımi sətri tapmasına kömək edən siyahı. |
| 2 | [Sorğuların sürətləndirilməsi](query-optimization.md) | Eyni nəticəni bazaya daha az iş gördürərək almaq. |
| 3 | [Bağlantı hovuzu](connection-pooling.md) | Baza bağlantılarını hər dəfə yenidən açmaq əvəzinə hazır saxlayıb növbə ilə istifadə etmək. |
| 4 | [Oxuma replikaları](read-replicas.md) | Oxuma sorğularını əsas bazanın surətlərinə yönəltmək. |
| 5 | [Şardinq](sharding.md) | Məlumatı bir neçə ayrı baza arasında bölmək. |
| 6 | [Partisiyalara bölmə](partitioning.md) | Bir böyük cədvəli eyni bazanın içində kiçik hissələrə bölmək. |
| 7 | [Replikasiya](replication.md) | Bazanın bir neçə serverdə daim yenilənən surətini saxlamaq. |
| 8 | [CAP teoremi](cap-theorem.md) | Serverlər arasında əlaqə kəsiləndə ya düzgünlüyü, ya da əlçatanlığı seçmək məcburiyyəti. |
| 9 | [Son nəticədə uyğunluq](eventual-consistency.md) | Surətlərin dərhal yox, bir az sonra eyniləşməsi. |
| 10 | [Baza miqrasiyaları](database-migrations.md) | Bazanın quruluşunu versiyalı fayllarla, təhlükəsiz dəyişmək. |
| 11 | [Sxem versiyaları](schema-versioning.md) | Məlumatın formasına nömrə vermək ki, köhnə və yeni versiyalar birlikdə yaşaya bilsin. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Miqrasiya saytı dayandırdı

40 milyon sətirli cədvələ indeks adi əmrlə yaradılır, cədvəl yazmaya bağlanır və ödənişlər 14 dəqiqə keçmir. **Həll:** `CREATE INDEX CONCURRENTLY` və `lock_timeout`.

### 50 000-ci səhifə

Bot `OFFSET 500000` ilə səhifələri gəzir, baza hər dəfə yarım milyon sətri oxuyub atır. **Həll:** son görülən ID ilə səhifələmə.

### Silinməyən müştəri

Bir müştərini silmək 90 saniyə çəkir, çünki xarici açarda indeks yoxdur. **Həll:** hər xarici açara indeks.

## Azərbaycanca video

- ▶ [Yeni başlayanlar üçün SQL Azərbaycan dilində 40 dəqiqədə!](https://www.youtube.com/watch?v=M5tQtM7j_kw) — DataRuf, 36:18

---

[Əsas səhifə](../../../README.md)
