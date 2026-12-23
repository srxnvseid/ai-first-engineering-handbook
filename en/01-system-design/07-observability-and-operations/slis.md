[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/slis.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/slis.md)

# SLIs

> An exact measurement that shows whether users got good service.

## In plain words

In a café you cannot just say "service is good". "What share of coffees was served within 5 minutes?" gives a number.

## How it works

1. The formula is simple: good events ÷ all events.
2. "Good" is defined exactly: no error and under 2 seconds.
3. It is measured close to the user, not inside the server.
4. In AI products quality is measured too: the share of correct answers.

### Code example

```sql
-- share of good checkout requests in the last 30 days
select round(100.0 * count(*) filter (where status < 500 and duration_ms < 2000)
             / count(*), 2) as good_percent
from http_requests
where route = '/checkout' and created_at > now() - interval '30 days';
```

## Real scenario

A server reports "99.99% working" while customers complain. The reason: it counts only requests that reach it, and CDN errors never do. Measured in the browser, the real number is 97.8%.

## When you need it

- **You need it:** you want to set an SLO
- **Not yet:** you do not even have a simple uptime check.

## What AI gets wrong here

- It calls CPU an SLI.
- It counts bots and health checks, which makes the number look good.
- It counts an API that returns `200` with an error text as a success.

## Checklist

- [ ] "Good" is defined in one sentence
- [ ] It is measured from the user's side
- [ ] It was compared with real complaints

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "SLIs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): choose the 2 or 3 most important user actions and check what is measured now, where, and which failures are invisible
2. PLAN (wait for my approval): define each SLI as good events divided by all valid events, with exact rules for what is excluded
3. TEST: compare the number with real complaints from the same period

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Getting started with SLOs](https://www.youtube.com/watch?v=U53wC2A75Is) — Google Cloud Tech, 8:13 (EN)

**Related topics:** [SLOs](slos.md) · [Metrics](metrics.md) · [p99 latency](../09-networking-and-protocols/p99-latency.md)

---

← [SLOs](slos.md) · [Observability and operations](README.md) · [Error budgets](error-budgets.md) →
