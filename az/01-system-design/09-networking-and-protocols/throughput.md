**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/throughput.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/throughput.md)

# Ötürmə qabiliyyəti (Throughput)

> Sistemin müəyyən vaxtda gördüyü işin miqdarı: saniyədə sorğu, dəqiqədə token.

## Sadə izah

Yolun uzunluğu gecikmədir, zolaqların sayı isə ötürmə qabiliyyəti. Zolaq əlavə etmək yolu qısaltmır, amma daha çox maşın keçir.

## Necə işləyir

1. Sadə düstur (Little qanunu): eyni anda gedən iş = saniyədəki sorğu × bir işin müddəti.
2. Ən dar yer bütün sistemin sürətini təyin edir.
3. Doluluq 70–80%-i keçəndə növbə və gecikmə kəskin artır.
4. Toplu iş (batching) ötürməni artırır, tək işi isə bir az gecikdirir.

## Real ssenari

AI xülasə 20 saniyə çəkir, dəqiqədə 60 sənəd gəlir. 1 × 20 = 20 işçi eyni anda lazımdır. Komanda 5 işçi ilə başlayır və növbə hər saat 2 700 sənəd artır. Hesablama bir dəqiqəlik işdir.

## Nə vaxt lazımdır

- **Lazımdır:** toplu emal, növbə, yük testi
- **Hələ lazım deyil:** az istifadəçili sayt.

## AI burada nəyi səhv edir

- "Saniyədə 10 000 sorğu" deyir, bazanın 60 bağlantısını hesablamır.
- Model təminatçısının dəqiqəlik token limitini unudur.
- Orta yükə görə hesablayır, pik saata görə yox.

## Yoxlama siyahısı

- [ ] Ən dar yer bilinir
- [ ] Pik saat üçün ən azı 2 qat ehtiyat var
- [ ] Xarici API limitləri yazılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Throughput" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the current maximum per part (app, database, queue workers, model limits, outside APIs) and the part that fills first
2. PLAN (wait for my approval): compute needed capacity as rate x duration with a margin and propose batching or parallel work at that part only
3. TEST: raise load in steps until errors or delay grow and record the real limit

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Latency Numbers Programmer Should Know: Crash Course System Design #1](https://www.youtube.com/watch?v=FqR5vESuKe0) — ByteByteGo, 6:22 (EN)
- ▶ [Что такое Throughput (пропускная способность) в Jmeter и подробный разбор Aggregate Report](https://www.youtube.com/watch?v=aao3pdGb8Lg) — Vitali Brunovski | Обучение Кибербезопасности, 20:05 (RU)

**Əlaqəli mövzular:** [Gecikmə](latency.md) · [Gücün hesablanması](../../02-architecture/capacity-planning.md) · [Əks təzyiq](../01-traffic-and-scalability/backpressure.md)

---

← [Gecikmə](latency.md) · [Şəbəkə və protokollar](README.md) · [p99 gecikmə](p99-latency.md) →
