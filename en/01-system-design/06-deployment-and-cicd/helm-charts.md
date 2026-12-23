[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/helm-charts.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/helm-charts.md)

# Helm charts

> Packing Kubernetes files into a template with variables and installing it with one command.

## In plain words

Instead of building each cupboard yourself you buy a set and choose only colour and size. The chart is the set and `values.yaml` your choices.

## How it works

1. The template holds the common part, the `values` file what differs: number of copies, domain, limits.
2. Each environment has its own `values` file.
3. `helm upgrade` applies a change and numbers it.
4. `helm rollback` returns to an earlier number.

### Code example

```bash
helm lint ./chart
helm template myapp ./chart -f values.prod.yaml | less   # read what will be applied
helm upgrade --install myapp ./chart -f values.prod.yaml --atomic --timeout 5m
helm rollback myapp 3                                    # back to revision 3
```

## Real scenario

Test and production have two YAML folders with 14 files. Someone raises the memory limit in production, forgets test, and a bug appears only live. One chart with two small `values` files shows the difference in 5 lines.

## When you need it

- **You need it:** you have several Kubernetes environments or install ready software (Grafana, Redis)
- **Not yet:** you do not use Kubernetes.

## What AI gets wrong here

- It turns everything into variables and nobody can read the template.
- It writes a password in `values.yaml`.
- It gives no version for third-party charts.

## Checklist

- [ ] The `helm template` output is read before release
- [ ] `--atomic` undoes a failed release
- [ ] Keys are stored separately

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Helm charts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read chart templates and values for secrets, missing limits, latest tags and settings that differ between environments
2. PLAN (wait for my approval): simplify values to what really changes and pin chart versions
3. TEST: render every environment, compare with the cluster, then upgrade and roll back in staging

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Helm in Kubernetes? Helm and Helm Charts explained  – Kubernetes Tutorial 23](https://www.youtube.com/watch?v=-ykwb1d0DXU) — TechWorld with Nana, 14:16 (EN)

**Related topics:** [Kubernetes](kubernetes.md) · [Rollbacks](rollbacks.md) · [Infrastructure as code](infrastructure-as-code.md)

---

← [Terraform](terraform.md) · [Deployment and CI/CD](README.md) · [Build caching](build-caching.md) →
