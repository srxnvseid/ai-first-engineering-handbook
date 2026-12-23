[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/api-gateways.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/api-gateways.md)

# API gateways

> One entrance for all API requests, with identity checks, limits and logs in one place.

## In plain words

At an airport you pass security once and then walk to any gate. If every gate had its own check, it would take forever, and someone would surely forget one gate.

## How it works

1. The mobile app, website and partners call one address.
2. The gateway checks the token, counts the limit and writes a log.
3. It forwards by path to the right service and returns the answer.
4. AI apps have a special kind, the LLM gateway: it hides keys, counts cost and switches models when one is down.

```mermaid
flowchart LR
M[Mobile] & W[Web] & P[Partner] --> G[API gateway<br/>auth · limits · logs]
G --> U[Users]
G --> O[Orders]
G --> AI[LLM]
```

## Real scenario

A startup has four services, and token checks are written separately in each. In the new "reports" service they forget it, and customer data is open for three days. Once the check moves to the gateway, a new service is protected automatically.

## When you need it

- **You need it:** you have several services, a mobile + web + partner API, or several LLM providers
- **Not yet:** you have a single Next.js app: middleware is enough.

## What AI gets wrong here

- It pushes business logic into the gateway, which becomes a second monolith touched by every change.
- It trusts only the gateway, so services called directly ask nothing.
- It builds a gateway on day one, with one service.

## Checklist

- [ ] Services cannot be reached around the gateway
- [ ] "May this person see this document?" is checked in the service itself
- [ ] Every request has a trace ID

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "API gateways" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every service and where it checks auth, limits and logging, and mark the inconsistencies
2. PLAN (wait for my approval): decide which checks move to the gateway, which stay in the service, and how gateway failure is handled
3. TEST: call each service directly and expect a refusal, then call through the gateway with a missing, expired and valid token

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is API Gateway?](https://www.youtube.com/watch?v=6ULyxuHKxg8) — ByteByteGo, 3:26 (EN)

**Related topics:** [Rate limiting](rate-limiting.md) · [OAuth](../08-security/oauth.md) · [Model routing](../../03-ai-systems/model-routing.md) · [Reverse proxies](reverse-proxies.md)

---

← [Reverse proxies](reverse-proxies.md) · [Traffic and scalability](README.md) · [CDN](cdn.md) →
