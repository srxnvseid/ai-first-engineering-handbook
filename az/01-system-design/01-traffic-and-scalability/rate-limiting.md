**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/rate-limiting.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/rate-limiting.md)

# Sorğu limiti (Rate limiting)

> Bir istifadəçinin müəyyən vaxtda neçə sorğu göndərə biləcəyini məhdudlaşdırmaq.

## Sadə izah

Klubun girişindəki mühafizəçi kimi düşünün: içəri hamı girə bilər, amma dəqiqədə 20 nəfərdən çox yox. Qalanlar bir az gözləyir. Beləcə içəridə basabas olmur və bir nəfər bütün yeri tutmur.

## Necə işləyir

1. Hər sorğuda istifadəçinin kimliyi götürülür: hesab ID-si, API açarı və ya IP.
2. Ortaq yaddaşda (adətən Redis) sayğac artırılır.
3. Limit keçilibsə, server `429 Too Many Requests` qaytarır və `Retry-After` ilə nə qədər gözləmək lazım olduğunu deyir.
4. Populyar üsullar: sabit pəncərə (sadə), sürüşən pəncərə (daha ədalətli), token bucket (qısa sıçrayışlara icazə verir).

```mermaid
flowchart LR
U[İstifadəçi] --> L{ Limit dolub? }
L -->|yox| A[API]
L -->|hə| E[429 + Retry-After]
```

### Kod nümunəsi

```ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const limiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(20, "1 m"), // 20 requests per minute
});

export async function POST(req: Request) {
  const userId = await requireUser(req);        // limit by user, not only by IP
  const { success, reset } = await limiter.limit(`chat:${userId}`);
  if (!success) {
    const wait = Math.ceil((reset - Date.now()) / 1000);
    return new Response("Too many requests", { status: 429, headers: { "Retry-After": String(wait) } });
  }
  return answer(req);
}
```

## Real ssenari

Elan saytınız var və qeydiyyatda SMS kod göndərirsiniz. Bir nəfər skript yazıb gecə 10 000 SMS istəyir. 1 SMS təxminən 0,05 AZN olsa, səhər 500 AZN itirmisiniz. Nömrə başına saatda 3, IP başına saatda 10 kod limiti qoysanız, zərər bir neçə qəpiyə düşür.

## Nə vaxt lazımdır

- **Lazımdır:** giriş, OTP, axtarış, fayl yükləmə və pul xərcləyən hər LLM sorğusu üçün ilk gündən
- **Hələ lazım deyil:** yalnız sizin istifadə etdiyiniz daxili alətdə.

## AI burada nəyi səhv edir

- Sayğacı serverin yaddaşında (`Map`) saxlayır. İkinci server açılanda və ya serverless funksiya yenidən başlayanda limit sıfırlanır.
- Yalnız IP-yə baxır. Bir ofis və ya mobil operator arxasındakı yüzlərlə insan eyni IP ilə görünür.
- LLM üçün sorğu sayını məhdudlaşdırır, token sayını yox. Bir nəhəng sorğu yüz kiçik sorğudan baha ola bilər.

## Yoxlama siyahısı

- [ ] Giriş, OTP və AI marşrutlarında limit var
- [ ] Sayğac bütün serverlər üçün ortaqdır
- [ ] Cavab 429-dur və `Retry-After` göndərir
- [ ] İstifadəçi başına gündəlik token büdcəsi var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Rate limiting" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every public endpoint, login, OTP and LLM call with no limit; find counters kept in process memory; check that limits are per user and not only per IP
2. PLAN (wait for my approval): choose limits per route, a shared store such as Redis, the 429 response with Retry-After, and a daily token budget per user
3. TEST: send limit + 1 requests and expect exactly one 429, repeat with two app instances, and check that the counter resets

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Rate Limiter System Design: Token Bucket, Leaky Bucket, Scaling](https://www.youtube.com/watch?v=YXkOdWBwqaA) — ByteByteGo, 7:46 (EN)
- ▶ [Rate Limiting на Python: ограничение запросов и алгоритм Token Bucket](https://www.youtube.com/watch?v=-mm9ttnVu6M) — DreamTeam Development, 6:25 (RU)

**Əlaqəli mövzular:** [API şlüzü](api-gateways.md) · [Əks təzyiq](backpressure.md) · [DDoS qorunması](../08-security/ddos-protection.md) · [Xərcin azaldılması](../10-cost-and-serverless/cost-optimization.md)

---

[Trafik və miqyaslama](README.md) · [Keşləmə](caching.md) →
