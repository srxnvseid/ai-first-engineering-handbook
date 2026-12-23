[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/semantic-versioning.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/semantic-versioning.md)

# Semantic versioning

> A version number that says how risky an update is.

## In plain words

Editions of a book: a typo fixed (patch), a new chapter (minor), rewritten (major). The number tells you which readers should worry.

## How it works

1. `MAJOR.MINOR.PATCH`, for example 2.7.3.
2. Patch: a bug fix. Minor: something added, old code works. Major: old code may break.
3. `^` lets in minor and patch updates, `~` only patches.
4. In `0.x` versions even a minor can break things.

### Code example

```text
  2 . 7 . 3
  |   |   +-- PATCH: bug fixed, nothing else changed
  |   +------ MINOR: something added, old code still works
  +---------- MAJOR: old code may break, read the notes

"^2.7.3"  -> 2.7.3 up to, not including, 3.0.0   (npm default)
"~2.7.3"  -> 2.7.3 up to, not including, 2.8.0
"2.7.3"   -> exactly this
```

## Real scenario

A project has `"ai-sdk": "^0.8.0"`. AI libraries change fast. An install with no lockfile brings another version, a function was renamed and the build fails. Pin risky packages exactly and update them in a separate pull request.

## When you need it

- **You need it:** you share a package, an API or a skill
- **Not yet:** an internal site: a date and commit number are enough.

## What AI gets wrong here

- It writes the syntax of another major version from old training data.
- It ships a breaking change as a patch.
- It raises all packages to the latest at once.

## Checklist

- [ ] The AI is told the exact version you use
- [ ] Major updates are done one at a time
- [ ] There is a `CHANGELOG`

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Semantic versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compare recent releases with their version numbers and find breaking changes published as minor or patch, and loose ranges on risky packages
2. PLAN (wait for my approval): propose release rules, an automatic changelog and pinning for critical packages
3. TEST: install the newest allowed versions in a clean folder and run the build and tests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Version and Automate ⚡️ Releases like a Pro - Walkthrough and Demo](https://www.youtube.com/watch?v=q3qE2nJRuYM) — Julie Ng, 14:47 (EN)

**Related topics:** [Dependency hell](../06-deployment-and-cicd/dependency-hell.md) · [API versioning](api-versioning.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md)

---

← [API versioning](api-versioning.md) · [Networking and protocols](README.md)
