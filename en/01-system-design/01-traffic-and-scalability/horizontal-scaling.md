[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/horizontal-scaling.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/horizontal-scaling.md)

# Horizontal scaling

> Running several servers that do the same job instead of one powerful server.

## In plain words

One builder renovates a flat in 10 days. You cannot make them ten times faster, but you can hire five. It works if the job can be split and everyone follows the same plan.

## How it works

1. No server keeps important data of its own (stateless); all read from shared storage.
2. A load balancer sits in front.
3. When you need power, you add one more copy.
4. If one breaks, the others go on.

```mermaid
flowchart TB
subgraph S[Stateless]
A1[App 1]
A2[App 2]
A3[App 3]
end
S --> R[(Redis: sessions)]
S --> D[(Postgres: data)]
S --> F[(R2 / S3: files)]
```

## Real scenario

A chat app holds 8,000 open connections on one server, and that is the limit. They add a second server, but a user on server A does not see messages from server B. Once messages pass through Redis Pub/Sub, the number of servers can grow freely.

## When you need it

- **You need it:** one server is running out of power, or its crash must not stop the site
- **Not yet:** the server uses 20% of its CPU: fix slow queries first.

## What AI gets wrong here

- It runs a cron job inside the app. With 3 servers the email goes out 3 times.
- It runs migrations when each server starts, and they collide.
- It multiplies the app when the bottleneck is the database.

## Checklist

- [ ] Login, upload and notifications work with two copies
- [ ] Scheduled jobs run in one place only
- [ ] You measured whether the app or the database is the bottleneck

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Horizontal scaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find anything that breaks with two instances: memory sessions, local files, in-process timers, WebSocket rooms, startup migrations
2. PLAN (wait for my approval): decide where each piece of state moves and in which order
3. TEST: run two instances locally behind a proxy and walk through login, upload and a scheduled job

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [System Design BASICS: Horizontal vs. Vertical Scaling](https://www.youtube.com/watch?v=xpDnVSmNFX0) — Gaurav Sen, 7:56 (EN)

**Related topics:** [Vertical scaling](vertical-scaling.md) · [Load balancing](load-balancing.md) · [Read replicas](../05-databases-and-data/read-replicas.md) · [Sharding](../05-databases-and-data/sharding.md)

---

← [Autoscaling](autoscaling.md) · [Traffic and scalability](README.md) · [Vertical scaling](vertical-scaling.md) →
