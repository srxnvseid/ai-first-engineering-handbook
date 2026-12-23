[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/api-versioning.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/api-versioning.md)

# API versioning

> Changing an API while older clients keep working.

## In plain words

A new bridge is built, and the old one stays open until everyone has moved. If you remove it overnight, in the morning cars fall into the river.

## How it works

1. Adding a field is safe.
2. Removing one, or changing its name or type, breaks clients, so you open `/v2`.
3. The end date of the old version is announced beforehand.
4. Logs show who uses which version.

## Real scenario

The backend renames `phone` to `phone_number` and updates the website. But 40% of users have not updated the mobile app, and their profile does not open. You cannot force updates, so both fields should have stayed for a few months.

## When you need it

- **You need it:** you have a mobile app, partners or a public API
- **Not yet:** the site and API are released together.

## What AI gets wrong here

- It renames a field and fixes only the website.
- It builds 3 versions on day one.
- It deletes the old version without checking how many people use it.

## Checklist

- [ ] CI catches breaking changes
- [ ] There is a minimum version rule for mobile
- [ ] The end date is announced

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "API versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list API consumers (web, mobile versions, partners, agents) and recent changes that could break them
2. PLAN (wait for my approval): choose a versioning style, what counts as breaking, how long old versions live and how users are warned
3. TEST: replay recorded requests of the oldest supported client against the new version and compare answers

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [API Versioning Explained - Stop Breaking Your Clients](https://www.youtube.com/watch?v=a4KIBU9UgZ4) — LearnThatStack, 6:44 (EN)

**Related topics:** [Semantic versioning](semantic-versioning.md) · [Schema versioning](../05-databases-and-data/schema-versioning.md) · [API gateways](../01-traffic-and-scalability/api-gateways.md)

---

← [Tail latency](tail-latency.md) · [Networking and protocols](README.md) · [Semantic versioning](semantic-versioning.md) →
