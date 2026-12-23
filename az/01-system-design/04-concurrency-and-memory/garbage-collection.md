**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/garbage-collection.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/garbage-collection.md)

# Zibil yığımı (GC) (Garbage collection)

> Proqramın istifadə olunmayan obyektləri avtomatik tapıb yaddaşı boşaltması.

## Sadə izah

Kafedə ofisiant boş stəkanları yığır. Az-az yığanda hiss etmirsiniz. Hamısını bir dəfəyə yığanda isə bir neçə dəqiqə xidmət dayanır.

## Necə işləyir

1. Proqram yeni obyektlər yaradır, çoxu tez lazımsız olur.
2. GC cavan obyektləri tez-tez və sürətli, köhnələri isə gec və daha uzun təmizləyir.
3. Uzun təmizləmə zamanı proqram qısa müddət dayana bilər.
4. JavaScript, Python, Java, Go-da var; Rust və C++-da yaddaş başqa cür idarə olunur.

## Real ssenari

Hesabat API-si 300 MB-lıq JSON-u bütövlükdə yaddaşa oxuyur. GC hər dəfə 400 ms dayandırır və eyni serverdəki bütün digər sorğular yavaşlayır. Faylı axınla (stream) sətir-sətir oxumaq yaddaşı 300 MB-dan 20 MB-a endirir.

## Nə vaxt lazımdır

- **Lazımdır:** cavab vaxtında izah olunmayan sıçrayışlar var
- **Hələ lazım deyil:** adi veb sayt: standart ayarlar yaxşıdır.

## AI burada nəyi səhv edir

- Dərhal GC parametrlərini dəyişməyi təklif edir, halbuki səbəb böyük faylın bütöv oxunmasıdır.
- Node-un yaddaş həddini konteynerin limitindən böyük qoyur və konteyner öldürülür.
- Böyük siyahını `map().filter().map()` ilə bir neçə dəfə kopyalayır.

## Yoxlama siyahısı

- [ ] Böyük fayllar axınla oxunur
- [ ] Prosesin yaddaş həddi konteynerdən azdır
- [ ] GC fasiləsi p99 ilə yanaşı izlənir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Garbage collection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): collect GC pauses, heap size and allocation rate next to p99 latency, and find code that creates many short-lived objects or loads whole files
2. PLAN (wait for my approval): propose streaming, reuse, batch sizes and a memory limit that matches the container
3. TEST: run the same load before and after and compare p99 and pause time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM) — ByteByteGo, 5:09 (EN)
- ▶ [ВСЁ О СБОРЩИКЕ МУСОРА В C#](https://www.youtube.com/watch?v=H7r7zMwnlfI) — Папочка Дотнета, 30:33 (RU)

**Əlaqəli mövzular:** [Yaddaş sızması](memory-leaks.md) · [p99 gecikmə](../09-networking-and-protocols/p99-latency.md) · [Paylanmış kilidlər](distributed-locks.md)

---

← [Yaddaş sızması](memory-leaks.md) · [Paralellik və yaddaş](README.md) · [Optimist kilidləmə](optimistic-locking.md) →
