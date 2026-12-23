[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/exponential-backoff.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/exponential-backoff.md)

# Exponential backoff

> Waiting longer after each failed attempt and adding a random part.

## In plain words

Pressing the lift button every second does not make it faster. You wait 1 second, then 2, then 4. So that 100 people in line do not rush the door together, each picks a slightly different moment: that is jitter.

## How it works

1. The pause doubles each time: 0.5 → 1 → 2 → 4 seconds.
2. There is a ceiling, for example 30 seconds.
3. The random part (jitter) spreads clients over time.
4. If the server sends `Retry-After`, that value wins.

### Code example

```ts
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function withBackoff<T>(fn: () => Promise<T>, tries = 4) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === tries - 1 || !isTemporary(err)) throw err;
      const ceiling = Math.min(30_000, 500 * 2 ** i); // 0.5s, 1s, 2s ... max 30s
      await sleep(Math.random() * ceiling);           // full jitter
    }
  }
}
```

## Real scenario

A mobile app's server is down for a minute. 20,000 phones retry every second, so when it comes back 20,000 requests arrive at once and it falls again. With jitter the same requests spread over 30 seconds and the server recovers calmly.

## When you need it

- **You need it:** many clients retry against the same service
- **Not yet:** a user pressed a button and is waiting: one quick retry is better.

## What AI gets wrong here

- It grows the pause but adds no jitter, so everyone still arrives together.
- It sets no ceiling and attempt 10 comes hours later.
- It retries silently for 2 minutes while the user waits.

## Checklist

- [ ] The pause has a random part
- [ ] There is a ceiling and a maximum number of attempts
- [ ] The whole project uses one helper

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Exponential backoff" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find retry loops with a fixed or zero delay, no random part or no ceiling
2. PLAN (wait for my approval): propose one shared helper with base, factor, ceiling, jitter and Retry-After support
3. TEST: simulate 1,000 clients failing at the same second and show that their retries spread out

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Every engineer should know this (retries with jitter)](https://www.youtube.com/watch?v=yGO4Igb45V0) — Software Developer Diaries, 9:20 (EN)

**Related topics:** [Retries](retries.md) · [Rate limiting](../01-traffic-and-scalability/rate-limiting.md) · [Circuit breakers](circuit-breakers.md)

---

← [Retries](retries.md) · [Reliability and resilience](README.md) · [Idempotency](idempotency.md) →
