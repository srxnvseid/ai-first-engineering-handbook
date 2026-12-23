[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/dependency-hell.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/dependency-hell.md)

# Dependency hell

> Trouble from packages that clash, are outdated or are not needed.

## In plain words

You assemble furniture: cupboard A needs a 5 mm screw, shelf B a 6 mm one. They do not fit the same hole. In a set of 300 parts such a clash is certain.

## How it works

1. Your package brings others, and they bring more.
2. The lockfile records the exact version of each.
3. `npm ci` installs only that, while `npm install` may change it.
4. Update little and often (Renovate, Dependabot).

### Code example

```bash
npm ci                          # install exactly what the lockfile says
npm outdated                    # what is behind?
npm audit --omit=dev            # known holes in what you ship
npm view some-package time      # is it real, how old, who publishes it?
npm ls react                    # who brought a second copy?
```

## Real scenario

AI suggests the package `react-table-helper-pro`. It does not exist, but someone could publish harmful code under that name (slopsquatting). Before installing, open its npm page: weekly downloads, age, repo address. A 30-second check.

## When you need it

- **You need it:** in every project
- **Not yet:** in a small script with no dependencies.

## What AI gets wrong here

- It suggests packages that do not exist or were abandoned long ago.
- It hides an error with `--force` or `--legacy-peer-deps`.
- It adds a large library for one function.

## Checklist

- [ ] The lockfile is in the repo and CI uses `npm ci`
- [ ] New packages are checked first
- [ ] Updates happen weekly, not yearly

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Dependency hell" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list direct packages with version, last release, license, known holes and whether they are still used, and check that each name really exists and is the intended one
2. PLAN (wait for my approval): propose removals, updates in small groups and a weekly update bot
3. TEST: install from the lockfile on a clean machine and run the build and main flows

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [npm 7 - workspaces, peer dependencies, new package-lock file (demo) - GitHub Checkout](https://www.youtube.com/watch?v=c9dB86KNuDU) — GitHub, 10:18 (EN)

**Related topics:** [Docker](docker.md) · [CI/CD](ci-cd.md) · [Semantic versioning](../09-networking-and-protocols/semantic-versioning.md)

---

← [Build caching](build-caching.md) · [Deployment and CI/CD](README.md)
