[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/rate-limiting.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/rate-limiting.md)

# Rate limiting

> Capping how many requests one user can send in a given time.

## In plain words

Think of the guard at a club door: anyone may come in, but no more than 20 people a minute. The rest wait a little. Inside there is no crush, and one person cannot take the whole room.

## How it works

1. Each request is tied to an identity: account ID, API key or IP.
2. A counter goes up in shared storage, usually Redis.
3. Over the limit, the server returns `429 Too Many Requests` and says how long to wait in `Retry-After`.
4. Common methods: fixed window (simple), sliding window (fairer), token bucket (allows short bursts).

```mermaid
flowchart LR
U[User] --> L{ Over the limit? }
L -->|no| A[API]
L -->|yes| E[429 + Retry-After]
```

### Code example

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

## Real scenario

You run a listings site and send an SMS code at sign-up. Someone writes a script and requests 10,000 codes overnight. At about 0.05 AZN per SMS you wake up 500 AZN poorer. With a limit of 3 codes per hour per number and 10 per IP, the damage is a few cents.

## When you need it

- **You need it:** from day one for login, OTP, search, uploads and every LLM call that costs money
- **Not yet:** in an internal tool only you use.

## What AI gets wrong here

- It keeps the counter in server memory (a `Map`). When a second server starts or a serverless function restarts, the limit resets.
- It looks only at the IP. Hundreds of people behind one office or mobile operator share an IP.
- For LLMs it limits requests but not tokens. One huge request can cost more than a hundred small ones.

## Checklist

- [ ] Login, OTP and AI routes have limits
- [ ] The counter is shared by all servers
- [ ] The response is 429 with `Retry-After`
- [ ] Each user has a daily token budget

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Rate limiting" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every public endpoint, login, OTP and LLM call with no limit; find counters kept in process memory; check that limits are per user and not only per IP
2. PLAN (wait for my approval): choose limits per route, a shared store such as Redis, the 429 response with Retry-After, and a daily token budget per user
3. TEST: send limit + 1 requests and expect exactly one 429, repeat with two app instances, and check that the counter resets

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Rate Limiter System Design: Token Bucket, Leaky Bucket, Scaling](https://www.youtube.com/watch?v=YXkOdWBwqaA) — ByteByteGo, 7:46 (EN)

**Related topics:** [API gateways](api-gateways.md) · [Backpressure](backpressure.md) · [DDoS protection](../08-security/ddos-protection.md) · [Cost optimization](../10-cost-and-serverless/cost-optimization.md)

---

[Traffic and scalability](README.md) · [Caching](caching.md) →
