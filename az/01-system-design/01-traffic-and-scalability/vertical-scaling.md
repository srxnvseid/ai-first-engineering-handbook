**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/vertical-scaling.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/vertical-scaling.md)

# Şaquli miqyaslama (Vertical scaling)

> Serveri dəyişmədən ona daha çox CPU, yaddaş və ya disk vermək.

## Sadə izah

Kiçik maşınla yük daşıyırsınız və sığmır. İkinci sürücü tutmaq əvəzinə daha böyük maşın alırsınız. Sadədir, amma ən böyük maşının da həddi var və o xarab olsa, iş dayanır.

## Necə işləyir

1. Əvvəl hansı resursun bitdiyini ölçürsünüz: CPU, RAM, disk, bağlantı.
2. Paneldə bir pillə böyük ölçü seçirsiniz.
3. Server adətən bir neçə dəqiqəlik yenidən başlayır.
4. Kod dəyişmir: məhz buna görə ilk addım kimi yaxşıdır.

## Real ssenari

Supabase layihəniz Micro ölçüdədir (1 GB RAM, ayda 10 $) və axşamlar sorğular 2 saniyə çəkir. Small ölçüsü (2 GB, 15 $) cədvəllərin çoxunu yaddaşda saxlayır və vaxt 200 ms-ə düşür. Bu, iki həftəlik arxitektura işindən qat-qat ucuzdur.

## Nə vaxt lazımdır

- **Lazımdır:** baza yavaşlayır və hələ ən böyük ölçüdən uzaqsınız
- **Hələ lazım deyil:** problem indeksin olmamasıdır: böyük server onu yalnız gizlədəcək.

## AI burada nəyi səhv edir

- Dərhal mikroservis və Kubernetes təklif edir, halbuki serveri bir pillə böyütmək kifayət edərdi.
- Yenidən başlama vaxtını nəzərə almır və ölçünü günün ən sıx saatında dəyişir.
- RAM artırılanda Postgres və ya Node parametrlərinin köhnə qaldığını demir.

## Yoxlama siyahısı

- [ ] Hansı resursun bitdiyini rəqəmlə bilirsiniz
- [ ] Dəyişiklik sakit saatda edilir
- [ ] Növbəti ölçünün qiyməti məlumdur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Vertical scaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): collect CPU, memory, disk and connection use at peak and find the resource that runs out first
2. PLAN (wait for my approval): compare the next server size with fixing the slowest three queries, including price
3. TEST: repeat the same load before and after the change and compare p95 latency

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — ByteByteGo, 9:20 (EN)
- ▶ [1 000 000 пользователей: 8 шагов масштабирования](https://www.youtube.com/watch?v=bLzFRbeKqpI) — ArnurOps, 11:53 (RU)

**Əlaqəli mövzular:** [Üfüqi miqyaslama](horizontal-scaling.md) · [Sorğuların sürətləndirilməsi](../05-databases-and-data/query-optimization.md) · [Xərcin azaldılması](../10-cost-and-serverless/cost-optimization.md) · [Gücün hesablanması](../../02-architecture/capacity-planning.md)

---

← [Üfüqi miqyaslama](horizontal-scaling.md) · [Trafik və miqyaslama](README.md) · [Əks təzyiq](backpressure.md) →
