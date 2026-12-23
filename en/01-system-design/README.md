[Azərbaycanca](../../az/01-system-design/README.md) · **English** · [Русский](../../ru/01-system-design/README.md)

# System design

> 10 areas, 110 lessons: what breaks when an app grows and how to protect it.

![The path of a request](../../assets/request-journey.en.svg)

| # | Area | Which question it answers | Lessons |
| --- | --- | --- | --- |
| 1 | [Traffic and scalability](01-traffic-and-scalability/README.md) | What keeps an app fast and alive when the number of users grows. | 12 |
| 2 | [Reliability and resilience](02-reliability-and-resilience/README.md) | The rules that keep the whole system up when one part breaks. | 12 |
| 3 | [Messaging and async](03-messaging-and-async/README.md) | Doing heavy work in the background without making the user wait, and passing news between services. | 11 |
| 4 | [Concurrency and memory](04-concurrency-and-memory/README.md) | Work that happens at the same time must not spoil other work, and memory must not fill up. | 9 |
| 5 | [Databases and data](05-databases-and-data/README.md) | Read data fast, never lose it, and change tables without stopping the site. | 11 |
| 6 | [Deployment and CI/CD](06-deployment-and-cicd/README.md) | Getting code to users safely and undoing a mistake within minutes. | 14 |
| 7 | [Observability and operations](07-observability-and-operations/README.md) | Seeing what happens in the live system and answering problems calmly and by rules. | 12 |
| 8 | [Security](08-security/README.md) | Habits that protect your users' data, your money and your name. | 14 |
| 9 | [Networking and protocols](09-networking-and-protocols/README.md) | How data travels, why it is late, and how systems understand each other. | 12 |
| 10 | [Cost and serverless](10-cost-and-serverless/README.md) | Knowing what you pay for in the cloud and where serverless stops being a good fit. | 3 |

## Where to start?

You do not have to read everything in order. First, the 12 lessons every app needs:

1. [Indexes](05-databases-and-data/database-indexing.md) · [Migrations](05-databases-and-data/database-migrations.md) · [Backups](02-reliability-and-resilience/backups.md)
2. [Secrets](08-security/secrets-management.md) · [SQL injection](08-security/sql-injection.md) · [Rate limiting](01-traffic-and-scalability/rate-limiting.md)
3. [Timeouts](02-reliability-and-resilience/timeouts.md) · [Retries](02-reliability-and-resilience/retries.md) · [Idempotency](02-reliability-and-resilience/idempotency.md)
4. [Logging](07-observability-and-operations/logging.md) · [Rollbacks](06-deployment-and-cicd/rollbacks.md) · [Race conditions](04-concurrency-and-memory/race-conditions.md)

## Audit prompt for a whole project

```text
Act as a senior engineer who joins this project today. Change nothing.
Read the code and answer for each area: traffic, reliability, messaging, concurrency, data, deployment,
observability, security, networking, cost.
Give a table: area, current state in one line, the biggest risk, proof (file:line), effort (S/M/L).
Then list the 5 fixes to do first, ordered by (damage x probability) / effort, and say what can wait until 10x more users.
Write "not found" where you have no proof. Reply in English.
```

- ▶ [System Design Concepts Course and Interview Prep](https://www.youtube.com/watch?v=F2FmTdLtb_4) — freeCodeCamp.org, 53:38 (EN)

---

[Home](../../README.en.md)
