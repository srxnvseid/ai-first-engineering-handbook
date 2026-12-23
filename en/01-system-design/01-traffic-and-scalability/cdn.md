[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/cdn.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/cdn.md)

# CDN

> A network that keeps copies of your files around the world and serves the nearest one.

## In plain words

There is one bakery plant, but you buy bread at the corner shop, not at the plant. A CDN is that corner shop for images and scripts.

## How it works

1. DNS sends the user to the nearest CDN point.
2. If the file is there, it is served at once.
3. If not, the CDN fetches it once from your server and keeps it.
4. `Cache-Control` says for how long.
5. A CDN also absorbs part of an attack.

```mermaid
flowchart LR
B[Baku] --> E1[Nearest CDN point]
E1 -->|hit: 15 ms| B
E1 -. miss: once .-> O[Origin, Frankfurt]
```

## Real scenario

The server is in Frankfurt and users are in Baku and Ganja. The hero image is 2 MB and loads in 1.5 seconds. Converted to WebP (180 KB) and served by a CDN it takes 0.2 seconds. Server traffic also drops tenfold, because images never reach it.

## When you need it

- **You need it:** for any public site: Cloudflare's free plan is enough
- **Not yet:** an internal system on the office network.

## What AI gets wrong here

- It puts a `public` cache header on a personal page, so one user's account page can show up for another.
- It updates a file without changing its name, and users see old CSS for weeks.
- It puts a large video in the project folder instead of R2 or Stream.

## Checklist

- [ ] Images and scripts come from the CDN
- [ ] File names contain a version (hash)
- [ ] Personal pages send `Cache-Control: private, no-store`

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "CDN" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list images, fonts, scripts and video served by the app server, missing Cache-Control headers and private pages that could be cached
2. PLAN (wait for my approval): choose cache headers per file type, versioned file names and what must never be cached
3. TEST: request a file twice and expect a cache hit header, and check that a logged-in page returns private or no-store

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What Is A CDN? How Does It Work?](https://www.youtube.com/watch?v=RI9np1LWzqw) — ByteByteGo, 4:24 (EN)

**Related topics:** [Edge caching](edge-caching.md) · [Cache invalidation](cache-invalidation.md) · [Latency](../09-networking-and-protocols/latency.md) · [DNS](../09-networking-and-protocols/dns.md)

---

← [API gateways](api-gateways.md) · [Traffic and scalability](README.md) · [Edge caching](edge-caching.md) →
