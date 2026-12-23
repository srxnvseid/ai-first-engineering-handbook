**Azərbaycanca** · [English](../../../en/01-system-design/10-cost-and-serverless/cold-starts.md) · [Русский](../../../ru/01-system-design/10-cost-and-serverless/cold-starts.md)

# Soyuq başlanğıc (Cold starts)

> Uzun müddət istifadə olunmayan funksiyanın ilk sorğuda yavaş açılması.

## Sadə izah

Soyuq mühərrik: qışda maşın dərhal getmir, bir az isinməlidir. İsinəndən sonra hər şey sürətlidir.

## Necə işləyir

1. Platforma boş qalan nüsxəni söndürür.
2. Yeni sorğu gələndə mühit açılır, kod yüklənir, bazaya qoşulur.
3. Vaxt paketin ölçüsündən və başlanğıcda görülən işdən asılıdır.
4. Cloudflare Workers konteyner yox, yüngül izolat işlədir, ona görə orada bu vaxt çox kiçikdir.

```mermaid
sequenceDiagram
participant U as İstifadəçi
participant F as Function
U->>F: ilk sorğu
Note over F: mühiti aç + kodu yüklə + bazaya qoşul
F-->>U: 1800 ms
U->>F: ikinci sorğu
F-->>U: 60 ms
```

## Real ssenari

Gecə ödəniş səhifəsi ilk müştəridə 5 saniyə açılır. Baxılır: funksiya PDF kitabxanasını da yükləyir, halbuki ödənişə aid deyil. Onu yalnız lazım olanda yükləmək 5 saniyəni 1,2-yə endirir, heç bir əlavə xərc olmadan.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçi gözləyən, az çağırılan funksiya
- **Hələ lazım deyil:** daim trafik olan və ya arxa plan funksiyası.

## AI burada nəyi səhv edir

- Bütün SDK-nı faylın yuxarısında import edir.
- Hər 5 dəqiqədən bir "oyat" cron-u yazır: trafik sıçrayışında kömək etmir.
- Hamısı üçün daim açıq nüsxə təklif edir və serverless-in qənaəti itir.

## Yoxlama siyahısı

- [ ] Kritik marşrutun soyuq vaxtı ölçülüb
- [ ] Ağır kitabxanalar lazım olanda yüklənir
- [ ] Funksiya və baza eyni regiondadır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Cold starts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure how often cold starts happen and what they consist of (package size, heavy imports, database connection, region)
2. PLAN (wait for my approval): propose lighter imports, lazy loading, a warm minimum copy only for critical routes, or another runtime
3. TEST: call the route after a long pause and in a sudden burst, and compare p99 and monthly cost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cold Starts Explained](https://www.youtube.com/watch?v=8redGjsBU9M) — The Coding Gopher, 11:06 (EN)

**Əlaqəli mövzular:** [Serverless limitləri](serverless-limits.md) · [Edge keşləmə](../01-traffic-and-scalability/edge-caching.md) · [Bağlantı hovuzu](../05-databases-and-data/connection-pooling.md) · [p99 gecikmə](../09-networking-and-protocols/p99-latency.md)

---

← [Xərcin azaldılması](cost-optimization.md) · [Xərc və serverless](README.md) · [Serverless limitləri](serverless-limits.md) →
