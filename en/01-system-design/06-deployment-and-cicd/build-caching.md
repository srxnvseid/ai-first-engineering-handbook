[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/build-caching.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/build-caching.md)

# Build caching

> Keeping the results of unchanged steps to make builds shorter.

## In plain words

You cook soup every day but make the stock once a week and keep it in the fridge. If only the vegetables change, you do not start from zero.

## How it works

1. A build is split into steps.
2. Each step gets a key from its input, such as the hash of the lockfile.
3. If the key is unchanged, the ready result is used.
4. So what changes rarely (packages) comes first and what changes often (code) comes last.

### Code example

```yaml
- uses: docker/build-push-action@v7
  with:
    push: true
    tags: ghcr.io/acme/app:${{ github.sha }}   # exact version, never "latest"
    cache-from: type=gha                         # reuse layers from earlier runs
    cache-to: type=gha,mode=max
```

## Real scenario

CI takes 11 minutes, 8 of them downloading packages. Thirty pull requests a day mean 4 hours of waiting plus GitHub Actions minutes. A cache keyed on the lockfile cuts 11 minutes to 3.

## When you need it

- **You need it:** the build takes more than 3–4 minutes
- **Not yet:** it already takes 40 seconds.

## What AI gets wrong here

- It leaves the lockfile out of the key: a package is updated but the old one runs.
- It puts `COPY . .` before `npm ci` in the Dockerfile.
- It does not check for `.env` or tokens left in the cache.

## Checklist

- [ ] A code-only change does not download packages again
- [ ] The cache key includes the lockfile
- [ ] A clean build runs from time to time

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Build caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): time each build step and find what is redone without need: package install, unchanged layers, untouched packages
2. PLAN (wait for my approval): propose layer order, cache keys based on the lockfile and skipped steps
3. TEST: compare a clean build, a code-only change and a lockfile change, and check that a new dependency is never served from an old cache

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Docker Crash Course #8 - Layer Caching](https://www.youtube.com/watch?v=_nMpndIyaBU) — Net Ninja, 9:53 (EN)

**Related topics:** [Docker](docker.md) · [CI/CD](ci-cd.md) · [Cost optimization](../10-cost-and-serverless/cost-optimization.md)

---

← [Helm charts](helm-charts.md) · [Deployment and CI/CD](README.md) · [Dependency hell](dependency-hell.md) →
