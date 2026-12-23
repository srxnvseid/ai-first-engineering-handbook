**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/backpressure.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/backpressure.md)

# Əks təzyiq (Backpressure)

> Sistem çatdırmayanda yeni işi yavaşlatmaq və ya qəbul etməmək, səssizcə çökmək əvəzinə.

## Sadə izah

Mətbəx dəqiqədə 5 sifariş hazırlayır, kassada isə 50 sifariş qəbul olunur. Qəbzlər yığılır, hamı bir saat gözləyir. Ağıllı kassir deyir: "Hazırda doluyuq, 20 dəqiqə sonra gəlin". Bu, əks təzyiqdir.

## Necə işləyir

1. Hər mərhələnin həddi olur: eyni anda neçə iş, növbədə neçə yer.
2. Hədd dolanda ötürən tərəf dayanır və ya `503` alır.
3. Az vacib iş atılır, vacib iş saxlanır (load shedding).
4. Nəticədə yaddaş dolmur, qəbul edilən iş isə vaxtında bitir.

```mermaid
flowchart LR
P[Yükləmələr: 100/s] --> Q[Növbə, ən çox 500]
Q --> W[İşçi: eyni anda 2]
Q -. dolub .-> X[503: bir az sonra]
```

### Kod nümunəsi

```ts
import pLimit from "p-limit";

const limit = pLimit(2);            // at most 2 heavy jobs at once
const MAX_WAITING = 500;

export async function enqueue(job: Job) {
  if (limit.pendingCount >= MAX_WAITING) {
    throw new HttpError(503, "Busy, please retry", { "Retry-After": "30" });
  }
  return limit(() => processVideo(job));
}
```

## Real ssenari

Tətbiq istifadəçinin yüklədiyi PDF-ləri AI ilə xülasə edir. Universitet 4 000 PDF-i birdən yükləyir. Kod `Promise.all` ilə hamısını açır, yaddaş 8 GB-ı keçir, server ölür və tapşırıqlar itir. Eyni anda 5 fayl və növbə ilə iş 40 dəqiqə çəkir, amma heç nə itmir və başqa istifadəçilər saytdan rahat istifadə edir.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçi böyük fayl, toplu idxal və ya çoxlu AI tapşırığı göndərə bilir
- **Hələ lazım deyil:** hər sorğu kiçik və sürətlidir, sorğu limiti kifayətdir.

## AI burada nəyi səhv edir

- `Promise.all(files.map(...))` yazır. 10 faylda işləyir, 4 000 faylda serveri öldürür.
- Növbənin ölçüsünə hədd qoymur və problem yaddaşdan növbəyə keçir.
- Dolu olanda istifadəçiyə heç nə demir, səhifə sadəcə fırlanır.

## Yoxlama siyahısı

- [ ] Hər növbənin maksimumu var
- [ ] Eyni anda işləyən ağır tapşırıqların sayı məhduddur
- [ ] Dolu olanda istifadəçi aydın mesaj görür

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Backpressure" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find unbounded queues, arrays and Promise.all over user input, and consumers with no prefetch or concurrency limit
2. PLAN (wait for my approval): set a limit for each stage, what happens when it is full (wait, reject, drop) and what the user sees
3. TEST: send ten times normal load and expect stable memory and clear 503 answers instead of a crash

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Backpressure in Software Development simply explained](https://www.youtube.com/watch?v=3DTSIlj72Qs) — Software Developer Diaries, 8:36 (EN)

**Əlaqəli mövzular:** [Mesaj növbələri](../03-messaging-and-async/message-queues.md) · [Sorğu limiti](rate-limiting.md) · [Yaddaş sızması](../04-concurrency-and-memory/memory-leaks.md) · [Avtomatik miqyaslama](autoscaling.md)

---

← [Şaquli miqyaslama](vertical-scaling.md) · [Trafik və miqyaslama](README.md)
