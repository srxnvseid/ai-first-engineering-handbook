[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/service-discovery.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/service-discovery.md)

# Service discovery

> Services find each other's current address automatically.

## In plain words

A friend moves house often. Instead of remembering the address you look up the name in your phone, and the number is kept up to date for you.

## How it works

1. Containers come and go and their IP addresses change.
2. Each service has a stable name: `http://orders`.
3. The platform's DNS turns the name into the address of a healthy copy.
4. Kubernetes, Docker Compose, Railway and Fly.io do this internally out of the box.

## Real scenario

The code says `http://10.0.3.17:4000`. After a restart the address is 10.0.3.22 and the payment service reports "orders is down". Using `http://orders:4000` ends this kind of error for good.

## When you need it

- **You need it:** two or more internal services call each other
- **Not yet:** one app and a managed database.

## What AI gets wrong here

- It writes an IP or `localhost` into the code.
- It forgets that inside a container `localhost` is that container itself.
- It suggests Consul for 3 services.

## Checklist

- [ ] The code has names, not IPs
- [ ] Internal addresses are not reachable from outside
- [ ] Dead copies get no requests

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Service discovery" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find hard-coded addresses and ports, long DNS caching in clients and calls that keep using dead instances
2. PLAN (wait for my approval): choose platform DNS, a registry or fixed internal names, with cache times and health checks
3. TEST: replace an instance during load and check how long calls still go to the old address

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Service Discovery?](https://www.youtube.com/watch?v=v4u7m2Im7ng) — A Dev' Story, 8:40 (EN)

**Related topics:** [DNS](../09-networking-and-protocols/dns.md) · [Load balancing](../01-traffic-and-scalability/load-balancing.md) · [Kubernetes](kubernetes.md) · [Health checks](../02-reliability-and-resilience/health-checks.md)

---

← [Kubernetes](kubernetes.md) · [Deployment and CI/CD](README.md) · [Feature flags](feature-flags.md) →
