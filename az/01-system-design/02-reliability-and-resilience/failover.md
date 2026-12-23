**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/failover.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/failover.md)

# Ehtiyata keçid (Failover)

> Əsas hissə dayananda işi hazır ehtiyata ötürmək.

## Sadə izah

Konsertdə müğənninin mikrofonu susur, səs rejissoru dərhal ikinci mikrofonu açır. Bunun üçün ikinci mikrofon əvvəlcədən qoşulmuş və yoxlanmış olmalıdır.

## Necə işləyir

1. Ehtiyat nüsxə daim yenilənir (replikasiya).
2. Sağlamlıq yoxlaması əsasın dayandığını təsdiqləyir.
3. Ehtiyat "əsas" elan olunur, trafik ona yönəlir.
4. Köhnə əsas geri qayıdanda ikinci "əsas" kimi işləməməlidir.

```mermaid
flowchart LR
App --> M[(Əsas baza)]
M -->|replication| R[(Ehtiyat baza)]
App -. əsas sınsa .-> R
```

## Real ssenari

Mağazanın bazası dayanır. Ehtiyat baza var, amma parolunu yalnız məzuniyyətdəki proqramçı bilir: 3 saat itki. İdarə olunan bazada (məsələn, high availability rejimi) keçid təxminən bir dəqiqəyə özü baş verir.

## Nə vaxt lazımdır

- **Lazımdır:** bir saatlıq dayanma sizə ehtiyat serverdən baha başa gəlir
- **Hələ lazım deyil:** yeni layihədə: yaxşı backup və sürətli bərpa daha vacibdir.

## AI burada nəyi səhv edir

- Ehtiyatı qurur, amma keçidi heç vaxt sınamır.
- Ehtiyata çatmamış son yazıların itə biləcəyini demir.
- Tətbiqin köhnə bağlantını saxladığını unudur: keçiddən sonra yenidən qoşulma lazımdır.

## Yoxlama siyahısı

- [ ] Keçid ildə ən azı iki dəfə məşq olunur
- [ ] Neçə saniyəlik məlumat itə biləcəyi yazılıb
- [ ] Girişlər bir nəfərdə deyil

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Failover" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list single points of failure (database, region, provider, DNS, one person's account) and who or what switches each one
2. PLAN (wait for my approval): choose manual or automatic failover, the trigger, the expected data loss and how to go back
3. TEST: fail over in staging, time it, and compare lost writes with the target

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Fail-over and High-Availability (Explained by Example)](https://www.youtube.com/watch?v=Zgy1miPsTNs) — Hussein Nasser, 19:21 (EN)

**Əlaqəli mövzular:** [Replikasiya](../05-databases-and-data/replication.md) · [Sağlamlıq yoxlaması](health-checks.md) · [Fəlakətdən bərpa](disaster-recovery.md) · [Şəbəkə bölünməsi](../09-networking-and-protocols/network-partitions.md)

---

← [Liveness və readiness yoxlamaları](liveness-and-readiness-probes.md) · [Etibarlılıq və dözümlülük](README.md) · [Fəlakətdən bərpa](disaster-recovery.md) →
