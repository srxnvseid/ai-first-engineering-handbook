[Azərbaycanca](../../../az/01-system-design/08-security/ssrf.md) · **English** · [Русский](../../../ru/01-system-design/08-security/ssrf.md)

# SSRF

> Making your server call an address chosen by the user, including your internal network.

## In plain words

Your assistant fetches envelopes from any address. Someone writes "the boss's safe" as the address. The assistant is inside the building, so the doors are open to them.

## How it works

1. A site lets users "load an image from a link".
2. The attacker gives an internal address: `localhost` or the cloud metadata address.
3. The server is inside, so it gets an answer and returns it.
4. Protection: an allow list, blocked internal IPs, checked redirects.

```mermaid
flowchart LR
A[Attacker] -->|url=http://169.254.169.254| S[Your server]
S --> M[Internal metadata, keys]
```

## Real scenario

An AI agent opens any link and summarises it. A user gives `http://localhost:5432` and an internal admin address. The agent reads the internal panel and shows it. So an agent's browser must run in a separate network with no keys.

## When you need it

- **You need it:** the server opens addresses given by users or agents
- **Not yet:** the server only calls addresses written in code.

## What AI gets wrong here

- It only looks for the word `localhost`, although a domain can point to an internal IP.
- It follows a redirect without checking the final address.
- It sets no limit on size or time.

## Checklist

- [ ] Internal IP ranges are blocked
- [ ] The check also runs after redirects
- [ ] Cloud metadata is in v2 mode

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "SSRF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every place where the server fetches an address given by a user, a webhook setting or an AI agent
2. PLAN (wait for my approval): propose allowed hosts, DNS and redirect checks, blocked private ranges, time and size limits, and a separate network for fetching
3. TEST: on your own test system request localhost, private IPs and a redirect to them, and expect refusal every time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Server-Side Request Forgery (SSRF) Explained And Demonstrated](https://www.youtube.com/watch?v=Zyt7lUO3mY8) — Loi Liang Yang, 6:13 (EN)

**Related topics:** [IAM](iam.md) · [Secrets management](secrets-management.md) · [AI agents](../../03-ai-systems/agents.md) · [Webhooks](../03-messaging-and-async/webhooks.md)

---

← [XSS](xss.md) · [Security](README.md) · [CSRF](csrf.md) →
