**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/timeouts.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/timeouts.md)

# Vaxt limiti (Timeouts)

> Cavabı nə qədər gözləyəcəyinizə əvvəlcədən hədd qoymaq.

## Sadə izah

Dostunuzu kafedə gözləyirsiniz. Gəlmirsə, 20 dəqiqədən sonra gedirsiniz. Hədd qoymasanız, bütün gününüz orada keçər.

## Necə işləyir

1. Hər şəbəkə sorğusuna, baza sorğusuna və AI çağırışına maksimum müddət yazılır.
2. Vaxt bitəndə sorğu ləğv olunur və bağlantı boşalır.
3. İçəridəki limit bayırdakından qısa olmalıdır: baza 5 s < API 10 s < brauzer 15 s.
4. Uzun AI cavabı üçün ümumi vaxta yox, "iki söz arasında neçə saniyə" fasiləsinə hədd qoyun.

### Kod nümunəsi

```ts
// Every outside call gets a deadline
const res = await fetch("https://api.example.com/rates", {
  signal: AbortSignal.timeout(3_000), // 3 seconds
});

// Postgres: stop a runaway query instead of blocking the pool
await sql`SET LOCAL statement_timeout = '5s'`;
```

## Real ssenari

Sayt valyuta məzənnəsini xarici API-dən alır. API donur, cavab gəlmir. Kodda timeout yoxdur, ona görə hər sorğu dəqiqələrlə asılı qalır, bazanın 20 bağlantısı da onlarla birlikdə tutulur. 3 saniyəlik limit və dünənki məzənnəni göstərmək problemi görünməz edir.

## Nə vaxt lazımdır

- **Lazımdır:** istisnasız hər xarici çağırışda
- **Hələ lazım deyil:** yaddaşda işləyən təmiz hesablamalarda.

## AI burada nəyi səhv edir

- `fetch` və SDK çağırışlarını vaxt limiti olmadan yazır.
- Hər yerə 30 saniyə qoyur, halbuki platformanın öz limiti 10 saniyədir.
- Timeout olanda əməliyyatın baş vermədiyini düşünür. Ödəniş isə keçmiş ola bilər.

## Yoxlama siyahısı

- [ ] Vaxt limitsiz xarici çağırış yoxdur
- [ ] İç limitlər bayır limitlərdən qısadır
- [ ] Timeout-dan sonra ödənişin statusu yoxlanılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Timeouts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every network call, database query and LLM call with no timeout, and note the platform's own limit
2. PLAN (wait for my approval): propose a timeout for each so inner limits are shorter than outer ones
3. TEST: point one call at a server that never answers and expect a clean error within the limit

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Top 5 Microservices Resilience Patterns](https://www.youtube.com/watch?v=RfPNuaj5Ax0) — ByteMonk, 6:48 (EN)
- ▶ [Микросервисы падают? Нужен Circuit Breaker](https://www.youtube.com/watch?v=r0bTFRZS6n8) — balun.courses, 28:48 (RU)

**Əlaqəli mövzular:** [Təkrar cəhdlər](retries.md) · [Dövrə açarı](circuit-breakers.md) · [Gecikmə](../09-networking-and-protocols/latency.md) · [Bağlantı hovuzu](../05-databases-and-data/connection-pooling.md)

---

← [Dövrə açarı](circuit-breakers.md) · [Etibarlılıq və dözümlülük](README.md) · [Təkrar cəhdlər](retries.md) →
