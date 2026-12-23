[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/ci-cd.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/ci-cd.md)

# CI/CD

> Every code change is checked automatically and delivered automatically.

## In plain words

A factory line: each product passes the same checks. The checks do not get tired, do not forget and work the same on Friday evening.

## How it works

1. **CI:** when a pull request opens, lint, type check, tests and build run.
2. If one fails, it cannot be merged.
3. **CD:** code that lands in `main` is released automatically.
4. Vercel, Netlify and Cloudflare also give each pull request a preview address.

### Code example

```yaml
# .github/workflows/ci.yml
name: ci
on: [pull_request]
permissions: { contents: read }
jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test
```

## Real scenario

AI renames a function and misses one of 3 files. With manual releases the customer finds it. In CI the type check turns the pull request red in 40 seconds.

## When you need it

- **You need it:** the code goes to real users
- **Not yet:** a one-day experiment.

## What AI gets wrong here

- It deletes or skips a test to make it pass.
- It writes a key in the workflow file in plain text.
- It uses third-party actions without a fixed version, so other code runs in your CI when the author changes it.

## Checklist

- [ ] Nothing reaches `main` without checks
- [ ] Keys live in the CI secret store
- [ ] The whole run takes under 10 minutes

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "CI/CD" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the pipeline and list missing checks, slow steps, unpinned third-party actions, broad permissions and secrets visible to pull requests
2. PLAN (wait for my approval): propose the shortest pipeline that blocks broken code, with preview deploys and protected main
3. TEST: open a pull request with a type error and expect it to be blocked, then time a normal run

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker](https://www.youtube.com/watch?v=R8_veQiYBjI) — TechWorld with Nana, 32:31 (EN)

**Related topics:** [Rollbacks](rollbacks.md) · [Build caching](build-caching.md) · [Secrets management](../08-security/secrets-management.md) · [Feature flags](feature-flags.md)

---

[Deployment and CI/CD](README.md) · [Docker](docker.md) →
