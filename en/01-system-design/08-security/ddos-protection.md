[Azərbaycanca](../../../az/01-system-design/08-security/ddos-protection.md) · **English** · [Русский](../../../ru/01-system-design/08-security/ddos-protection.md)

# DDoS protection

> Surviving attempts to drown the site in fake requests.

## In plain words

500 people enter a café, buy nothing and take every table. Real customers stay outside. You need someone at the door and a very large hall.

## How it works

1. **Network level:** huge traffic fills the line; a big network such as Cloudflare absorbs it.
2. **Application level:** few but heavy requests tire the server; limits, caching and bot checks stop them.
3. In serverless the server does not fall, the bill grows. This is called "denial of wallet".
4. So a spending limit is also a defence.

## Real scenario

A rival sends 300 requests a second to a search page, each costing 800 ms of SQL. The traffic is small but the site is dead. An IP limit and a 30-second cache on search bring it back in 10 minutes.

## When you need it

- **You need it:** for every public site, at least free Cloudflare
- **Not yet:** a local project.

## What AI gets wrong here

- It writes the defence in the server's own code, when traffic has already filled the line.
- It leaves the server IP visible in DNS history.
- It does not mention a spending cap on paid APIs.

## Checklist

- [ ] DNS is behind Cloudflare or a similar service
- [ ] Heavy pages have their own limit
- [ ] Every paid service has a budget alert

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "DDoS protection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find what an attacker could make expensive (search, login, AI, image resizing, open origin address) and services billed per use with no cap
2. PLAN (wait for my approval): propose CDN in front, limits, caching, spending alerts and an "under attack" checklist
3. TEST: run an agreed load test on your own staging only and check that limits hold and costs stay below the cap

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [DDoS Attack Explained](https://www.youtube.com/watch?v=ilhGh9CEIwM) — PowerCert Animated Videos, 5:43 (EN)

**Related topics:** [WAF](waf.md) · [Rate limiting](../01-traffic-and-scalability/rate-limiting.md) · [CDN](../01-traffic-and-scalability/cdn.md) · [Cost optimization](../10-cost-and-serverless/cost-optimization.md)

---

← [WAF](waf.md) · [Security](README.md) · [CORS](cors.md) →
