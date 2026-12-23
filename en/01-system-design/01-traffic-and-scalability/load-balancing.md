[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/load-balancing.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/load-balancing.md)

# Load balancing

> Splitting incoming requests across several servers.

## In plain words

A supermarket has five checkouts. Someone at the entrance sends each new customer to the shortest line and never to a closed one. That person is the load balancer.

## How it works

1. Users call one address, and it belongs to the balancer.
2. It hands the request to a server: in turn (round robin), to the least busy one (least connections), or by user identity (hash).
3. Every few seconds it checks each server and removes the ones that do not answer.
4. An L4 balancer sees only address and port; an L7 one also reads the URL and headers.

```mermaid
flowchart LR
U[Users] --> LB[Load balancer]
LB --> S1[Server 1 ✅]
LB --> S2[Server 2 ✅]
LB -. health check failed .-> S3[Server 3 ❌]
```

## Real scenario

A course platform has one server. At 20:00 a live lesson starts, 3,000 students join and it freezes. They add a second server and a balancer in front. Now, when one is updated or crashes, the other keeps serving and students notice nothing.

## When you need it

- **You need it:** you have more than one server or want updates with no downtime
- **Not yet:** you use Vercel, Cloudflare Workers or Cloud Run: they do this for you.

## What AI gets wrong here

- It keeps sessions in server memory, so a user who lands on the second server is logged out.
- It writes uploads to the server's disk and the other server cannot find them.
- It checks only that a port is open instead of doing a real health check.

## Checklist

- [ ] The site works with any single server switched off
- [ ] Sessions and files live in a shared place (database, Redis, R2/S3)
- [ ] The health check calls a real endpoint

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Load balancing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find state that lives on one server (sessions, uploads, in-memory queues), missing health checks and hard-coded server addresses
2. PLAN (wait for my approval): choose the balancing method, health check path, timeouts and where sessions move
3. TEST: stop one of two servers during load and expect no failed requests after the health check interval

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is a Load Balancer?](https://www.youtube.com/watch?v=sCR3SAVdyCc) — IBM Technology, 8:22 (EN)

**Related topics:** [Horizontal scaling](horizontal-scaling.md) · [Health checks](../02-reliability-and-resilience/health-checks.md) · [Reverse proxies](reverse-proxies.md) · [Autoscaling](autoscaling.md)

---

← [Caching](caching.md) · [Traffic and scalability](README.md) · [Reverse proxies](reverse-proxies.md) →
