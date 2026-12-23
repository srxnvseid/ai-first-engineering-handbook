[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/kubernetes.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/kubernetes.md)

# Kubernetes

> A system that runs, repairs and spreads many containers automatically.

## In plain words

Like the dispatcher of a large port: which container goes where, which one is broken, how many are needed. With two boats you do not need a dispatcher.

## How it works

1. You describe the state you want: "3 copies of this app".
2. Kubernetes makes reality match: if one dies, it starts another.
3. A **Pod** is a running copy, a **Service** is a stable address, an **Ingress** is the entrance from outside.
4. Google GKE, AWS EKS and Azure AKS offer it managed.

```mermaid
flowchart TB
D[Deployment: 3] --> P1[Pod] & P2[Pod] & P3[Pod]
S[Service] --> P1 & P2 & P3
I[Ingress] --> S
```

## Real scenario

A two-person startup sets up Kubernetes for 3 containers. It costs $150 a month and a day of care each week. The same containers run on Cloud Run or Railway for less and with no upkeep.

## When you need it

- **You need it:** you have dozens of services, several teams or special needs
- **Not yet:** fewer than 10 services: use Cloud Run, Railway or Fly.io.

## What AI gets wrong here

- It suggests Kubernetes for a small project.
- It sets no memory limit, and one pod chokes the whole server.
- It treats a `Secret` as encrypted, while by default it is only base64.

## Checklist

- [ ] A comparison with a simpler option is written down
- [ ] Every pod has resource limits and probes
- [ ] Important services have at least 2 copies

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Kubernetes" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check whether the project needs Kubernetes at all by comparing it with a managed container service
2. PLAN (wait for my approval): if it stays, review requests and limits, probes, replicas, disruption budgets and secrets
3. TEST: kill a pod and drain a node in staging and expect no failed user requests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Kubernetes Explained in 100 Seconds](https://www.youtube.com/watch?v=PziYflu8cB8) — Fireship, 2:07 (EN)

**Related topics:** [Docker](docker.md) · [Liveness and readiness probes](../02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Helm charts](helm-charts.md) · [Autoscaling](../01-traffic-and-scalability/autoscaling.md)

---

← [Docker](docker.md) · [Deployment and CI/CD](README.md) · [Service discovery](service-discovery.md) →
