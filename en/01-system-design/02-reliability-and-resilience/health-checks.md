[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/health-checks.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/health-checks.md)

# Health checks

> A small address that says the service works, and a system that calls it regularly.

## In plain words

A doctor checks your pulse: it takes seconds but tells something important. A full examination is another matter and is not done every minute.

## How it works

1. `/healthz` shows that the process answers.
2. `/readyz` shows that it reached the database and may take traffic.
3. A load balancer or monitor calls it every 10–60 seconds.
4. After several failures in a row the server is taken out or an alert is sent.

### Code example

```ts
// /healthz: is this process able to answer at all?
app.get("/healthz", (_req, res) => res.send("ok"));

// /readyz: may it receive traffic right now?
app.get("/readyz", async (_req, res) => {
  const db = await ping(pool, { timeoutMs: 1000 }).catch(() => false);
  res.status(db ? 200 : 503).json({ db });
});
```

## Real scenario

The site stops at 02:00 and you hear about it from a customer at 09:00: seven hours with no sales. The free plan of Better Stack or UptimeRobot checks the address every few minutes, and at 02:05 your phone gets a message.

## When you need it

- **You need it:** for every project on the internet, from day one
- **Not yet:** for a script that runs only on your computer.

## What AI gets wrong here

- It always returns `200` without checking anything.
- It calls payment and AI APIs inside the check, so when they slow down your own server counts as sick.
- It shows versions, addresses or keys in the answer.

## Checklist

- [ ] An outside uptime monitor watches the site
- [ ] The check answers in under 1 second
- [ ] The answer holds no internal details

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Health checks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find health endpoints that always return 200, call slow outside services, or leak versions and settings
2. PLAN (wait for my approval): propose one light check and one readiness check with short timeouts, plus an outside uptime monitor
3. TEST: stop the database and check which endpoint changes and how soon you are alerted

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Kubernetes Health Checks: Liveness vs. Readiness vs. Startup Probe](https://www.youtube.com/watch?v=fqfieWP1jY4) — Anton Putra, 2:35 (EN)

**Related topics:** [Liveness and readiness probes](liveness-and-readiness-probes.md) · [Load balancing](../01-traffic-and-scalability/load-balancing.md) · [Monitoring](../07-observability-and-operations/monitoring.md) · [Alerting](../07-observability-and-operations/alerting.md)

---

← [Idempotency](idempotency.md) · [Reliability and resilience](README.md) · [Liveness and readiness probes](liveness-and-readiness-probes.md) →
