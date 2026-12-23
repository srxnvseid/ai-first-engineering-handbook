[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/README.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/README.md)

# Deployment and CI/CD

> Getting code to users safely and undoing a mistake within minutes.

With AI you write code faster, so you ship more often. Every release carries a small risk. A good process does not make the risk zero; it makes it small and reversible.

For a small team this is enough: automatic checks on each pull request, a preview address and one-click rollback.

```mermaid
flowchart LR
C[git push] --> T[Checks] --> B[Build] --> S[Staging] --> P[Live 5%] --> A[Live 100%]
P -. errors .-> R[Rollback]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [CI/CD](ci-cd.md) | Every code change is checked automatically and delivered automatically. |
| 2 | [Docker](docker.md) | Packing an app with everything it needs so it runs the same everywhere. |
| 3 | [Kubernetes](kubernetes.md) | A system that runs, repairs and spreads many containers automatically. |
| 4 | [Service discovery](service-discovery.md) | Services find each other's current address automatically. |
| 5 | [Feature flags](feature-flags.md) | A switch that turns a feature on or off without releasing code again. |
| 6 | [Blue-green deployments](blue-green-deployments.md) | Keeping two identical environments, preparing the new one and moving traffic at once. |
| 7 | [Canary releases](canary-releases.md) | Giving a new version to a small share of users first and widening it by the numbers. |
| 8 | [Rolling deployments](rolling-deployments.md) | Updating servers one by one while the rest keep working. |
| 9 | [Rollbacks](rollbacks.md) | Quickly returning from a bad release to the last working state. |
| 10 | [Infrastructure as code](infrastructure-as-code.md) | Creating servers, databases, domains and permissions from files in a repo, not by clicking in a dashboard. |
| 11 | [Terraform](terraform.md) | A tool that describes the cloud in files and builds it with `plan` and `apply`. |
| 12 | [Helm charts](helm-charts.md) | Packing Kubernetes files into a template with variables and installing it with one command. |
| 13 | [Build caching](build-caching.md) | Keeping the results of unchanged steps to make builds shorter. |
| 14 | [Dependency hell](dependency-hell.md) | Trouble from packages that clash, are outdated or are not needed. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The "latest" surprise

A server pulls `node:latest`, a new major version comes out overnight, and the app does not start although nobody changed the code. **Fix:** an exact version number.

### Payments cut in half

During a release the old server is switched off at once and unfinished payments are lost. **Fix:** stop taking new requests and finish the current ones.

### The build that broke overnight

There is no lockfile in the repo, an indirect package updates and the build fails. **Fix:** commit the lockfile and use `npm ci`.

---

[Home](../../../README.en.md)
