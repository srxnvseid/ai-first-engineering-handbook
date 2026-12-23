[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/cold-starts.md) · **English** · [Русский](../../../ru/01-system-design/10-cost-and-serverless/cold-starts.md)

# Cold starts

> A function that has not been used for a while starts slowly on the first request.

## In plain words

A cold engine: in winter a car does not go at once, it needs to warm up. After that everything is fast.

## How it works

1. The platform switches off idle copies.
2. A new request opens an environment, loads the code and connects to the database.
3. The time depends on package size and the work done at start.
4. Cloudflare Workers use light isolates instead of containers, so there it is very short.

```mermaid
sequenceDiagram
participant U as User
participant F as Function
U->>F: first request
Note over F: start box + load code + connect to DB
F-->>U: 1800 ms
U->>F: second request
F-->>U: 60 ms
```

## Real scenario

At night the payment page takes 5 seconds for the first customer. The reason: the function also loads a PDF library that payments do not need. Loading it only when needed cuts 5 seconds to 1.2 at no extra cost.

## When you need it

- **You need it:** a rarely called function that a user waits for
- **Not yet:** one with constant traffic, or a background one.

## What AI gets wrong here

- It imports the whole SDK at the top of the file.
- It writes a "wake up" cron every 5 minutes, which does not help in a traffic spike.
- It suggests always-on copies for everything, and the savings are gone.

## Checklist

- [ ] The cold time of critical routes is measured
- [ ] Heavy libraries load only when needed
- [ ] The function and database share a region

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Cold starts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure how often cold starts happen and what they consist of (package size, heavy imports, database connection, region)
2. PLAN (wait for my approval): propose lighter imports, lazy loading, a warm minimum copy only for critical routes, or another runtime
3. TEST: call the route after a long pause and in a sudden burst, and compare p99 and monthly cost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cold Starts Explained](https://www.youtube.com/watch?v=8redGjsBU9M) — The Coding Gopher, 11:06 (EN)

**Related topics:** [Serverless limits](serverless-limits.md) · [Edge caching](../01-traffic-and-scalability/edge-caching.md) · [Connection pooling](../05-databases-and-data/connection-pooling.md) · [p99 latency](../09-networking-and-protocols/p99-latency.md)

---

← [Cost optimization](cost-optimization.md) · [Cost and serverless](README.md) · [Serverless limits](serverless-limits.md) →
