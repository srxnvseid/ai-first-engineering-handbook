[Azərbaycanca](../../../az/01-system-design/08-security/encryption-in-transit.md) · **English** · [Русский](../../../ru/01-system-design/08-security/encryption-in-transit.md)

# Encryption in transit

> Data travels encrypted on every step of its way.

## In plain words

You take money to the bank in an armoured car, then carry it through the back door in a plain bag. A chain is as strong as its weakest link.

## How it works

1. The way has parts: browser → CDN → server → database → outside API.
2. Each part needs TLS.
3. For the database, `sslmode=verify-full` also checks who the server is.
4. Webhooks need both HTTPS and a signature.

## Real scenario

A site is on HTTPS, but its server connects to the database over the internet without encryption. A developer works on café Wi-Fi and the database password is visible in the traffic. One parameter in the connection string closes it.

## When you need it

- **You need it:** as soon as data leaves one machine
- **Not yet:** inside one server, over a socket closed to the outside.

## What AI gets wrong here

- It switches encryption off because "it is the internal network".
- It writes `sslmode=require` and does not say that the server's identity is not checked.
- It sends a token in the URL, where it stays in logs.

## Checklist

- [ ] Every part of the way is checked
- [ ] The database refuses plain connections
- [ ] No sensitive data goes in URLs

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Encryption in transit" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): draw every hop data takes (browser, CDN, app, database, queue, outside APIs, backups) and mark hops without encryption or certificate checks
2. PLAN (wait for my approval): propose TLS for each and the order to turn it on
3. TEST: refuse plain connections in staging and check that all parts still work

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — ByteByteGo, 5:54 (EN)

**Related topics:** [TLS](tls.md) · [Encryption at rest](encryption-at-rest.md) · [Secrets management](secrets-management.md)

---

← [Encryption at rest](encryption-at-rest.md) · [Security](README.md) · [WAF](waf.md) →
