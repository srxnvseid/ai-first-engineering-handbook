[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/feature-flags.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/feature-flags.md)

# Feature flags

> A switch that turns a feature on or off without releasing code again.

## In plain words

One button does not light the whole house; each room has its own switch. If something is wrong in the kitchen, you turn off only the kitchen.

## How it works

1. Code goes live switched off.
2. You open it first for the team, then for 5% of users, then for all.
3. If there is a problem, one click closes it.
4. PostHog, Cloudflare Flagship and LaunchDarkly are ready solutions; for simple cases one database table will do.

### Code example

```ts
// decided on the server; if the flag service is down, use the safe default
const useNewCheckout = await flags.isEnabled("new-checkout", {
  userId: user.id,
  default: false,
});
return useNewCheckout ? newCheckout(cart) : oldCheckout(cart);
```

## Real scenario

The new AI search starts giving bad answers on a Sunday. Without a flag you need 15 minutes and a laptop to revert and release. With one you turn it off from your phone in 10 seconds.

## When you need it

- **You need it:** the risk is high, you open a feature gradually or you try an AI model
- **Not yet:** a small text change.

## What AI gets wrong here

- It never removes old flags and the code fills with `if`s.
- It checks the flag only in the browser while the API is open to all.
- It does not say what happens when the flag service is down.

## Checklist

- [ ] Every flag has an owner and a removal date
- [ ] The default is the safe side
- [ ] The server checks the flag too

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Feature flags" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list current flags with owner, age and default, and risky features that have no switch
2. PLAN (wait for my approval): choose which features get a flag, the rollout steps, the metric to watch and the removal date
3. TEST: turn the flag service off and check the safe default, then toggle a flag and time how fast users see it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What are Feature Flags?](https://www.youtube.com/watch?v=AJa2B-twtG4) — IBM Technology, 6:40 (EN)

**Related topics:** [Canary releases](canary-releases.md) · [Rollbacks](rollbacks.md) · [CI/CD](ci-cd.md)

---

← [Service discovery](service-discovery.md) · [Deployment and CI/CD](README.md) · [Blue-green deployments](blue-green-deployments.md) →
