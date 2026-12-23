[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/tail-latency.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/tail-latency.md)

# Tail latency

> In a request made of many parts, the slowest part makes everyone wait.

## In plain words

Ten friends meet at a restaurant and nobody orders until all arrive. Nine are on time, one is in traffic. The table moves at that person's speed.

## How it works

1. One request is split into many parts.
2. If each part is slow once in 100 times, about 63% of requests with 100 parts are slow.
3. **Deadline:** when time runs out, show the parts that are ready.
4. **Hedged request:** if the first is late, ask a second copy and take the faster answer.

```mermaid
flowchart LR
Q[Search] --> S1[1: 20 ms] & S2[2: 25 ms] & S3[64: 1800 ms]
S1 & S2 & S3 --> R[Answer: 1800 ms]
```

### Code example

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

## Real scenario

An AI agent searches 8 sources at once for an answer. One often takes 15 seconds. Answering after 4 seconds with 7 sources and a note "one source did not respond" saves the user 11 seconds.

## When you need it

- **You need it:** a request collects answers from many parts
- **Not yet:** it goes to one database: indexes and query fixes matter more.

## What AI gets wrong here

- It uses hedged requests for writes too and creates two payments.
- It sends a second copy of every request at once and doubles the load.
- It looks at the average and sees no problem.

## Checklist

- [ ] Every part has a deadline
- [ ] Users are told when an answer is partial
- [ ] Hedged requests are for reads only and capped

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Tail latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find requests that fan out to many services, shards or tools, and show how the slowest part decides the total
2. PLAN (wait for my approval): propose partial results after a deadline, a hedged read after p95 with a budget, or fewer parts
3. TEST: slow one part on purpose and compare p99 and extra load with and without the change

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Percentile Tail Latency Explained (95%, 99%) Monitor Backend performance with this metric](https://www.youtube.com/watch?v=3JdQOExKtUY) — Hussein Nasser, 6:15 (EN)

**Related topics:** [p99 latency](p99-latency.md) · [Timeouts](../02-reliability-and-resilience/timeouts.md) · [Circuit breakers](../02-reliability-and-resilience/circuit-breakers.md) · [Latency](latency.md)

---

← [p99 latency](p99-latency.md) · [Networking and protocols](README.md) · [API versioning](api-versioning.md) →
