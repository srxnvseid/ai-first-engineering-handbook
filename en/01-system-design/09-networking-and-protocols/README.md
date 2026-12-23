[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/README.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/README.md)

# Networking and protocols

> How data travels, why it is late, and how systems understand each other.

When "the site is slow", the cause is often not the code but the road: DNS, a distant server, too many round trips.

Here you learn to think in numbers: p99 instead of the average, milliseconds instead of "fast".

```mermaid
flowchart LR
B[Browser] -->|DNS| I[IP address]
I -->|TCP / QUIC| T[TLS]
T -->|HTTP| S[Server]
S -->|gRPC / HTTP| X[Other services]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [DNS](dns.md) | The internet's phone book, which turns a domain name into a server address. |
| 2 | [TCP vs UDP](tcp-vs-udp.md) | Two ways to send data: one complete and in order, the other fast with no guarantee. |
| 3 | [HTTP/2 and HTTP/3](http2-and-http3.md) | Newer HTTP versions that let a browser fetch many files over one connection without queueing. |
| 4 | [gRPC](grpc.md) | A fast protocol with a strict contract for services that call each other's functions. |
| 5 | [Network partitions](network-partitions.md) | Servers are running but cannot see each other. |
| 6 | [Clock skew](clock-skew.md) | Computers' clocks differ, and this causes mistakes. |
| 7 | [Latency](latency.md) | The time from sending a request to getting the answer. |
| 8 | [Throughput](throughput.md) | How much work a system does in a period: requests per second, tokens per minute. |
| 9 | [p99 latency](p99-latency.md) | The number that shows how long the slowest 1% of requests take. |
| 10 | [Tail latency](tail-latency.md) | In a request made of many parts, the slowest part makes everyone wait. |
| 11 | [API versioning](api-versioning.md) | Changing an API while older clients keep working. |
| 12 | [Semantic versioning](semantic-versioning.md) | A version number that says how risky an update is. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### DNS froze the program

The domain name is looked up on every request, and when DNS slows down the whole server waits. **Fix:** keep connections open (keep-alive) and cache DNS answers briefly.

### The order from the future

Two servers' clocks differ by 4 seconds and a "last change wins" rule replaces new data with old. **Fix:** trust a version number, not the clock.

### A search in 64 parts

A search goes to 64 servers at once, one is always slow, and the user waits for it. **Fix:** send a spare request for the late part (hedged request).

---

[Home](../../../README.en.md)
