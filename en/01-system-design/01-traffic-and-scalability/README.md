[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/README.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/README.md)

# Traffic and scalability

> What keeps an app fast and alive when the number of users grows.

Apps rarely fail because the logic is wrong. They fail because too many requests arrive at once. Code that works for 10 people can choke the database at 10,000.

This section goes in order: how to limit requests, avoid repeated work, split the load, and what to do when capacity runs out.

```mermaid
flowchart LR
U[User] --> CDN --> LB[Load balancer] --> A1[App 1] & A2[App 2]
A1 & A2 --> C[(Cache)]
C -.miss.-> DB[(Database)]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Rate limiting](rate-limiting.md) | Capping how many requests one user can send in a given time. |
| 2 | [Caching](caching.md) | Keeping a result close by so you do not compute it again every time. |
| 3 | [Load balancing](load-balancing.md) | Splitting incoming requests across several servers. |
| 4 | [Reverse proxies](reverse-proxies.md) | A middleman in front of your servers that receives every request first. |
| 5 | [API gateways](api-gateways.md) | One entrance for all API requests, with identity checks, limits and logs in one place. |
| 6 | [CDN](cdn.md) | A network that keeps copies of your files around the world and serves the nearest one. |
| 7 | [Edge caching](edge-caching.md) | Keeping not only files but also API answers and pages ready at a point near the user. |
| 8 | [Cache invalidation](cache-invalidation.md) | Removing or refreshing the old copy in the cache when the source changes. |
| 9 | [Autoscaling](autoscaling.md) | Adding servers automatically when load grows and removing them when it falls. |
| 10 | [Horizontal scaling](horizontal-scaling.md) | Running several servers that do the same job instead of one powerful server. |
| 11 | [Vertical scaling](vertical-scaling.md) | Giving the same server more CPU, memory or disk without changing the design. |
| 12 | [Backpressure](backpressure.md) | Slowing down or refusing new work when the system cannot keep up, instead of quietly crashing. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The midnight cache collapse

Every cache key expires in the same second, thousands of requests hit the database together, and the site is down for 45 minutes. **Fix:** add a random extra time to each key and let only one request per key reach the database.

### The bot that talked to itself

An AI bot replies to an email auto-responder, which replies to the bot. In 18 hours that makes 400,000 LLM calls and a bill in the tens of thousands of dollars. **Fix:** limit both requests and tokens per user.

### Workers that ran out of memory

On campaign day, video workers load hundreds of files at once and restart forever. **Fix:** give each worker at most 2 tasks at a time (backpressure).

---

[Home](../../../README.en.md)
