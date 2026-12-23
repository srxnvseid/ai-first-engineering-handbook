[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md)

# Liveness and readiness probes

> Two questions from Kubernetes: "Is the process alive?" and "Can it work right now?"

## In plain words

The shop assistant is there and their heart beats (liveness), but the till is not open yet (readiness). So you send no customers, but you do not fire them either.

## How it works

1. **Startup:** gives the app time to start.
2. **Liveness:** no answer means the container is restarted.
3. **Readiness:** no answer only pauses traffic.
4. So readiness may check the database, liveness never.

### Code example

```yaml
startupProbe:            # gives a slow app up to 60 s to start
  httpGet: { path: /healthz, port: 3000 }
  periodSeconds: 5
  failureThreshold: 12
livenessProbe:           # failed: restart the container
  httpGet: { path: /healthz, port: 3000 }
  periodSeconds: 10
  failureThreshold: 3
readinessProbe:          # failed: stop sending traffic, do not restart
  httpGet: { path: /readyz, port: 3000 }
  periodSeconds: 5
  failureThreshold: 2
```

## Real scenario

A Java app needs 40 seconds to start, while liveness gives up after 3 failures in 30 seconds. The container never starts and restarts forever (CrashLoopBackOff). A `startupProbe` with 60 seconds makes the problem disappear.

## When you need it

- **You need it:** you run Kubernetes or a similar orchestrator
- **Not yet:** on Vercel, Railway or Cloud Run: one health address is enough.

## What AI gets wrong here

- It checks the database in liveness: when the database slows, all pods restart.
- It uses one address for both probes.
- It guesses the thresholds without measuring start-up time.

## Checklist

- [ ] Liveness touches no outside service
- [ ] Slow-starting apps have a startupProbe
- [ ] Thresholds come from a measured start-up time

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Liveness and readiness probes" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the probe settings and the code behind each path, and list dependencies touched by liveness
2. PLAN (wait for my approval): propose separate startup, readiness and liveness paths with thresholds
3. TEST: slow the database for 60 seconds in staging and expect no restarts, only paused traffic

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Kubernetes Health Checks: Liveness vs. Readiness vs. Startup Probe](https://www.youtube.com/watch?v=fqfieWP1jY4) — Anton Putra, 2:35 (EN)

**Related topics:** [Health checks](health-checks.md) · [Kubernetes](../06-deployment-and-cicd/kubernetes.md) · [Rolling deployments](../06-deployment-and-cicd/rolling-deployments.md)

---

← [Health checks](health-checks.md) · [Reliability and resilience](README.md) · [Failover](failover.md) →
