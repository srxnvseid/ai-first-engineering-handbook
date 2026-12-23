**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/tail-latency.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/tail-latency.md)

# Quyruq gecikməsi (Tail latency)

> Çoxhissəli sorğuda ən yavaş hissənin hamını gözlətməsi.

## Sadə izah

On dost restorana yığılır, hamı gələnə qədər sifariş verilmir. Doqquzu vaxtında, biri tıxacdadır. Masa onun sürəti ilə hərəkət edir.

## Necə işləyir

1. Bir sorğu çoxlu hissəyə bölünür.
2. Hər hissə 100 dəfədən birində yavaş olsa, 100 hissəli sorğunun təxminən 63%-i yavaş olur.
3. **Hədd:** vaxt bitəndə hazır olan hissələri göstər.
4. **Ehtiyat sorğu (hedged):** birinci gecikirsə, ikinci nüsxədən soruş, tez cavab verəni götür.

```mermaid
flowchart LR
Q[Axtarış] --> S1[1: 20 ms] & S2[2: 25 ms] & S3[64: 1800 ms]
S1 & S2 & S3 --> R[Cavab: 1800 ms]
```

### Kod nümunəsi

```ts
// Hedged request: if the first copy is slow, ask a second one and take the winner.
// Use only for reads, and only for a few percent of requests.
async function hedged<T>(call: (s: AbortSignal) => Promise<T>, afterMs: number): Promise<T> {
  const stop = new AbortController();
  const first = call(stop.signal);
  const second = new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => call(stop.signal).then(resolve, reject), afterMs); // about p95
    first.then(() => clearTimeout(timer), () => {});
  });
  try {
    return await Promise.any([first, second]);
  } finally {
    stop.abort();
  }
}
```

## Real ssenari

AI agent cavab üçün 8 mənbəni eyni anda axtarır. Biri tez-tez 15 saniyə çəkir. 4 saniyədən sonra 7 mənbə ilə cavab verib "bir mənbə çatmadı" yazmaq istifadəçini 11 saniyə gözləmədən xilas edir.

## Nə vaxt lazımdır

- **Lazımdır:** sorğu çoxlu hissədən cavab yığır
- **Hələ lazım deyil:** sorğu bir bazaya gedir: indeks və sorğu düzəlişi daha vacibdir.

## AI burada nəyi səhv edir

- Ehtiyat sorğunu yazma əməliyyatına da tətbiq edir: iki ödəniş yaranır.
- Hər sorğuya dərhal ikinci nüsxə göndərir və yükü ikiqat artırır.
- Orta vaxta baxıb problem görmür.

## Yoxlama siyahısı

- [ ] Hər hissənin son vaxtı var
- [ ] Natamam cavab istifadəçiyə bildirilir
- [ ] Ehtiyat sorğular yalnız oxuma üçündür və faizi məhduddur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Tail latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find requests that fan out to many services, shards or tools, and show how the slowest part decides the total
2. PLAN (wait for my approval): propose partial results after a deadline, a hedged read after p95 with a budget, or fewer parts
3. TEST: slow one part on purpose and compare p99 and extra load with and without the change

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Percentile Tail Latency Explained (95%, 99%) Monitor Backend performance with this metric](https://www.youtube.com/watch?v=3JdQOExKtUY) — Hussein Nasser, 6:15 (EN)
- ▶ [Производительность в System Design: tail latency, throughput и масштабирование](https://www.youtube.com/watch?v=iyxd_wmWnVA) — Mikhail Savin | PHP Backend, 39:43 (RU)

**Əlaqəli mövzular:** [p99 gecikmə](p99-latency.md) · [Vaxt limiti](../02-reliability-and-resilience/timeouts.md) · [Dövrə açarı](../02-reliability-and-resilience/circuit-breakers.md) · [Gecikmə](latency.md)

---

← [p99 gecikmə](p99-latency.md) · [Şəbəkə və protokollar](README.md) · [API versiyaları](api-versioning.md) →
