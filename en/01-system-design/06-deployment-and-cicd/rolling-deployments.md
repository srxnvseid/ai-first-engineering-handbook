[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/rolling-deployments.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/rolling-deployments.md)

# Rolling deployments

> Updating servers one by one while the rest keep working.

## In plain words

Aircraft engines are checked one at a time, not all at once. At any moment enough of them can keep the plane flying.

## How it works

1. One copy with the new version starts and you wait until it is ready.
2. One old copy is taken out of traffic, finishes its work and stops.
3. This repeats until all are updated.
4. During that time two versions run together.

### Code example

```ts
// Finish current work before the server stops
process.on("SIGTERM", async () => {
  isReady = false;                                   // /readyz now returns 503
  await new Promise((r) => setTimeout(r, 5_000));    // time for the balancer to notice
  server.close(async () => {                         // no new requests, finish old ones
    await pool.end();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 25_000).unref(); // last resort
});
```

## Real scenario

Each release shows errors to 20–30 users. The cause: on the stop signal (`SIGTERM`) the server cuts open requests. When it first says "not ready", then finishes current work and only then stops, errors fall to zero.

## When you need it

- **You need it:** you have at least 2 copies and both versions can live together
- **Not yet:** versions are incompatible: use blue-green.

## What AI gets wrong here

- It ignores `SIGTERM`.
- It sends traffic to a new copy at once, with no readiness check.
- It forgets that a new front end may call the old API.

## Checklist

- [ ] There are zero errors during a release
- [ ] Current requests are finished
- [ ] Two versions can run together for an hour

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Rolling deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the update settings and shutdown code, and find requests, jobs and sockets cut during a release
2. PLAN (wait for my approval): choose how many instances change at once, readiness rules and shutdown time
3. TEST: release under constant load and expect zero failed requests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Related topics:** [Liveness and readiness probes](../02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Blue-green deployments](blue-green-deployments.md) · [Load balancing](../01-traffic-and-scalability/load-balancing.md)

---

← [Canary releases](canary-releases.md) · [Deployment and CI/CD](README.md) · [Rollbacks](rollbacks.md) →
