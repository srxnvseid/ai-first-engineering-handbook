[Azərbaycanca](../../../az/01-system-design/08-security/tls.md) · **English** · [Русский](../../../ru/01-system-design/08-security/tls.md)

# TLS

> The protocol that encrypts the talk between browser and server and proves the site is real.

## In plain words

A postcard can be read by the postman too. A sealed envelope is opened only by the receiver, and the seal shows who sent it.

## How it works

1. The browser gets a certificate from the server.
2. It checks that a trusted authority issued it for this domain.
3. Both agree on a shared secret, and everything after is encrypted.
4. Let's Encrypt, Cloudflare and Vercel issue and renew certificates for free.

## Real scenario

A certificate expires on Sunday. Every user sees a red "Connection is not secure" screen and the mobile app does not open at all. Automatic renewal and an alert 14 days before expiry prevent this.

## When you need it

- **You need it:** on every site, even a simple business card page
- **Not yet:** local work that never leaves your machine.

## What AI gets wrong here

- It writes `rejectUnauthorized: false` to get past an error.
- It leaves Cloudflare in "Flexible" mode, so the link from Cloudflare to the server is open. You need "Full (strict)".
- It turns on HSTS for a long time without testing.

## Checklist

- [ ] The certificate renews itself and has an expiry alert
- [ ] HTTP always goes to HTTPS
- [ ] Verification is not switched off in code

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "TLS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check every domain and internal link for TLS version, certificate expiry and renewal, redirects, mixed content and disabled verification in code
2. PLAN (wait for my approval): propose automatic renewal, an expiry alert and HSTS in safe steps
3. TEST: test each domain with an outside scanner and try connecting with an old protocol, expecting refusal

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — ByteByteGo, 5:54 (EN)

**Related topics:** [Encryption in transit](encryption-in-transit.md) · [Reverse proxies](../01-traffic-and-scalability/reverse-proxies.md) · [DNS](../09-networking-and-protocols/dns.md)

---

← [JWT rotation](jwt-rotation.md) · [Security](README.md) · [Encryption at rest](encryption-at-rest.md) →
