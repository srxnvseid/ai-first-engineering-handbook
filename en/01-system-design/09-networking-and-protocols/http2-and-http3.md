[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/http2-and-http3.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/http2-and-http3.md)

# HTTP/2 and HTTP/3

> Newer HTTP versions that let a browser fetch many files over one connection without queueing.

## In plain words

HTTP/1.1 is one checkout: each buyer waits for the one before. HTTP/2 is a conveyor where everyone's goods move together, but if it stops, all stop. In HTTP/3 each item has its own conveyor.

## How it works

1. HTTP/2 opens many streams in one TCP connection.
2. When a TCP packet is lost, all streams wait.
3. HTTP/3 runs on QUIC: only the stream with the loss waits.
4. When you move from Wi-Fi to mobile data, HTTP/3 keeps the connection.

## Real scenario

A page loads 80 small images. HTTP/1.1 takes them 6 at a time and needs 3 seconds. HTTP/2 needs 0.9. No code is written for this: Cloudflare, Vercel and Netlify provide it.

## When you need it

- **You need it:** you run your own server with an old protocol
- **Not yet:** you are behind a CDN: it already works.

## What AI gets wrong here

- It suggests splitting files over several domains, an HTTP/1.1 trick that now slows things down.
- It recommends Server Push, which browsers have removed.
- It does not say that HTTP/3 needs UDP port 443.

## Checklist

- [ ] The browser's Network panel shows `h2` or `h3`
- [ ] UDP 443 is open
- [ ] It was measured on a mobile network

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "HTTP/2 and HTTP/3" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check which HTTP version users really get, how many requests a page makes, and old tricks such as domain splitting
2. PLAN (wait for my approval): propose turning on HTTP/3 at the CDN, removing old tricks and preloading what is critical
3. TEST: compare page load on a fast and on a weak mobile network before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [HTTP 1 Vs HTTP 2 Vs HTTP 3!](https://www.youtube.com/watch?v=UMwQjFzTQXw) — ByteByteGo, 7:37 (EN)

**Related topics:** [TCP vs UDP](tcp-vs-udp.md) · [CDN](../01-traffic-and-scalability/cdn.md) · [Latency](latency.md)

---

← [TCP vs UDP](tcp-vs-udp.md) · [Networking and protocols](README.md) · [gRPC](grpc.md) →
